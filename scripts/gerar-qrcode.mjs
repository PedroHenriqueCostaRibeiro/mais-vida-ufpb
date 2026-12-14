// Gera o QR Code do site publicado (SVG + PNG) em qrcode/.
// Codificador QR próprio (modo byte, ISO/IEC 18004), sem dependências novas;
// o PNG sai do SVG via sharp, que já é devDependency do projeto.
// Uso: node scripts/gerar-qrcode.mjs [url]
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const URL_SITE = process.argv[2] ?? 'https://maisvida-ufpb.vercel.app/'
const COR = '#0f3d3a'

// ---------- tabelas (índice = versão; níveis L, M, Q, H) ----------
const ECC_POR_BLOCO = [
  [
    -1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30,
    30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30,
  ],
  [
    -1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28,
    28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28,
  ],
  [
    -1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30,
    30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30,
  ],
  [
    -1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30,
    30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30,
  ],
]
const NUM_BLOCOS = [
  [
    -1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19,
    19, 20, 21, 22, 24, 25,
  ],
  [
    -1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31,
    33, 35, 37, 38, 40, 43, 45, 47, 49,
  ],
  [
    -1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43,
    45, 48, 51, 53, 56, 59, 62, 65, 68,
  ],
  [
    -1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48,
    51, 54, 57, 60, 63, 66, 70, 74, 77, 81,
  ],
]
const BITS_FORMATO = [1, 0, 3, 2] // L, M, Q, H

const bit = (x, i) => ((x >>> i) & 1) !== 0

function modulosBrutos(ver) {
  let r = (16 * ver + 128) * ver + 64
  if (ver >= 2) {
    const n = Math.floor(ver / 7) + 2
    r -= (25 * n - 10) * n - 55
    if (ver >= 7) r -= 36
  }
  return r
}
const codewordsDados = (ver, ecl) => Math.floor(modulosBrutos(ver) / 8) - ECC_POR_BLOCO[ecl][ver] * NUM_BLOCOS[ecl][ver]

// ---------- Reed-Solomon em GF(2^8), polinômio 0x11D ----------
function mulGF(x, y) {
  let z = 0
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d)
    z ^= ((y >>> i) & 1) * x
  }
  return z
}
function divisorRS(grau) {
  const r = new Array(grau - 1).fill(0).concat([1])
  let raiz = 1
  for (let i = 0; i < grau; i++) {
    for (let j = 0; j < r.length; j++) {
      r[j] = mulGF(r[j], raiz)
      if (j + 1 < r.length) r[j] ^= r[j + 1]
    }
    raiz = mulGF(raiz, 0x02)
  }
  return r
}
function restoRS(dados, divisor) {
  const r = divisor.map(() => 0)
  for (const b of dados) {
    const fator = b ^ r.shift()
    r.push(0)
    divisor.forEach((coef, i) => (r[i] ^= mulGF(coef, fator)))
  }
  return r
}

// ---------- codificação ----------
function codificar(texto, eclMin = 1 /* M */) {
  const bytes = [...Buffer.from(texto, 'utf8')]
  let ver,
    ecl = eclMin
  for (ver = 1; ver <= 40; ver++) {
    const bitsContagem = ver <= 9 ? 8 : 16
    if (4 + bitsContagem + bytes.length * 8 <= codewordsDados(ver, ecl) * 8) break
  }
  if (ver > 40) throw new Error('texto longo demais')
  const bitsContagem = ver <= 9 ? 8 : 16
  // sobe o nível de correção se ainda couber na mesma versão
  for (const e of [2, 3]) if (e > ecl && 4 + bitsContagem + bytes.length * 8 <= codewordsDados(ver, e) * 8) ecl = e

  const bits = []
  const poe = (v, n) => {
    for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1)
  }
  poe(0x4, 4)
  poe(bytes.length, bitsContagem)
  bytes.forEach((b) => poe(b, 8))
  const cap = codewordsDados(ver, ecl) * 8
  poe(0, Math.min(4, cap - bits.length))
  poe(0, (8 - (bits.length % 8)) % 8)
  for (let p = 0xec; bits.length < cap; p ^= 0xec ^ 0x11) poe(p, 8)
  const dados = []
  for (let i = 0; i < bits.length; i += 8) dados.push(parseInt(bits.slice(i, i + 8).join(''), 2))

  // blocos + ECC intercalados
  const nBlocos = NUM_BLOCOS[ecl][ver]
  const eccLen = ECC_POR_BLOCO[ecl][ver]
  const brutos = Math.floor(modulosBrutos(ver) / 8)
  const nCurtos = nBlocos - (brutos % nBlocos)
  const lenCurto = Math.floor(brutos / nBlocos)
  const div = divisorRS(eccLen)
  const blocos = []
  for (let i = 0, k = 0; i < nBlocos; i++) {
    const d = dados.slice(k, k + lenCurto - eccLen + (i < nCurtos ? 0 : 1))
    k += d.length
    const ecc = restoRS(d, div)
    if (i < nCurtos) d.push(0)
    blocos.push(d.concat(ecc))
  }
  const final = []
  for (let i = 0; i < blocos[0].length; i++)
    blocos.forEach((b, j) => {
      if (i !== lenCurto - eccLen || j >= nCurtos) final.push(b[i])
    })

  // matriz
  const tam = ver * 4 + 17
  const mod = Array.from({ length: tam }, () => new Array(tam).fill(false))
  const fun = Array.from({ length: tam }, () => new Array(tam).fill(false))
  const pf = (x, y, escuro) => {
    mod[y][x] = escuro
    fun[y][x] = true
  }

  for (let i = 0; i < tam; i++) {
    pf(6, i, i % 2 === 0)
    pf(i, 6, i % 2 === 0)
  }
  for (const [cx, cy] of [
    [3, 3],
    [tam - 4, 3],
    [3, tam - 4],
  ])
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) {
        const d = Math.max(Math.abs(dx), Math.abs(dy)),
          x = cx + dx,
          y = cy + dy
        if (x >= 0 && x < tam && y >= 0 && y < tam) pf(x, y, d !== 2 && d !== 4)
      }
  const alin = []
  if (ver > 1) {
    const n = Math.floor(ver / 7) + 2
    const passo = Math.floor((ver * 8 + n * 3 + 5) / (n * 4 - 4)) * 2
    alin.push(6)
    for (let p = tam - 7; alin.length < n; p -= passo) alin.splice(1, 0, p)
  }
  alin.forEach((ax, i) =>
    alin.forEach((ay, j) => {
      const n = alin.length
      if ((i === 0 && j === 0) || (i === 0 && j === n - 1) || (i === n - 1 && j === 0)) return
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) pf(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1)
    }),
  )
  const desenhaFormato = (mascara) => {
    const d = (BITS_FORMATO[ecl] << 3) | mascara
    let r = d
    for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537)
    const b = ((d << 10) | r) ^ 0x5412
    for (let i = 0; i <= 5; i++) pf(8, i, bit(b, i))
    pf(8, 7, bit(b, 6))
    pf(8, 8, bit(b, 7))
    pf(7, 8, bit(b, 8))
    for (let i = 9; i < 15; i++) pf(14 - i, 8, bit(b, i))
    for (let i = 0; i < 8; i++) pf(tam - 1 - i, 8, bit(b, i))
    for (let i = 8; i < 15; i++) pf(8, tam - 15 + i, bit(b, i))
    pf(8, tam - 8, true)
  }
  desenhaFormato(0)
  if (ver >= 7) {
    let r = ver
    for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25)
    const b = (ver << 12) | r
    for (let i = 0; i < 18; i++) {
      const a = tam - 11 + (i % 3),
        c = Math.floor(i / 3)
      pf(a, c, bit(b, i))
      pf(c, a, bit(b, i))
    }
  }

  // dados em zigue-zague
  let i = 0
  for (let dir = tam - 1; dir >= 1; dir -= 2) {
    if (dir === 6) dir = 5
    for (let v = 0; v < tam; v++)
      for (let j = 0; j < 2; j++) {
        const x = dir - j
        const sobe = ((dir + 1) & 2) === 0
        const y = sobe ? tam - 1 - v : v
        if (!fun[y][x] && i < final.length * 8) {
          mod[y][x] = bit(final[i >>> 3], 7 - (i & 7))
          i++
        }
      }
  }

  const MASCARAS = [
    (x, y) => (x + y) % 2 === 0,
    (x, y) => y % 2 === 0,
    (x) => x % 3 === 0,
    (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
    (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
    (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
  ]
  const aplica = (m) => {
    for (let y = 0; y < tam; y++)
      for (let x = 0; x < tam; x++) if (!fun[y][x] && MASCARAS[m](x, y)) mod[y][x] = !mod[y][x]
  }
  const penalidade = () => {
    let p = 0
    const linhas = [...mod, ...mod[0].map((_, x) => mod.map((l) => l[x]))]
    for (const l of linhas) {
      for (let k = 0; k < tam;) {
        let n = 1
        while (k + n < tam && l[k + n] === l[k]) n++
        if (n >= 5) p += 3 + (n - 5)
        k += n
      }
      const s = l.map((c) => (c ? '1' : '0')).join('')
      const padded = '0000' + s + '0000'
      for (const pat of ['00001011101', '10111010000'])
        for (let k = padded.indexOf(pat); k !== -1; k = padded.indexOf(pat, k + 1)) p += 40
    }
    for (let y = 0; y < tam - 1; y++)
      for (let x = 0; x < tam - 1; x++) {
        const c = mod[y][x]
        if (c === mod[y][x + 1] && c === mod[y + 1][x] && c === mod[y + 1][x + 1]) p += 3
      }
    const escuros = mod.flat().filter(Boolean).length
    p += Math.floor(Math.abs(escuros * 20 - tam * tam * 10) / (tam * tam)) * 10
    return p
  }
  let melhor = 0,
    menor = Infinity
  for (let m = 0; m < 8; m++) {
    aplica(m)
    desenhaFormato(m)
    const p = penalidade()
    if (p < menor) {
      menor = p
      melhor = m
    }
    aplica(m) // desfaz (XOR)
  }
  aplica(melhor)
  desenhaFormato(melhor)
  return { ver, ecl: 'LMQH'[ecl], mascara: melhor, tam, mod }
}

// ---------- saída ----------
const qr = codificar(URL_SITE)
const BORDA = 4
const lado = qr.tam + BORDA * 2
let caminho = ''
qr.mod.forEach((l, y) =>
  l.forEach((c, x) => {
    if (c) caminho += `M${x + BORDA},${y + BORDA}h1v1h-1z`
  }),
)
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lado} ${lado}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path fill="${COR}" d="${caminho}"/></svg>\n`

mkdirSync('qrcode', { recursive: true })
writeFileSync('qrcode/qrcode-mais-vida.svg', svg)
await sharp(Buffer.from(svg), { density: 72 * Math.ceil(1200 / lado) })
  .resize(1200, 1200, { kernel: 'nearest' })
  .png()
  .toFile('qrcode/qrcode-mais-vida.png')
console.log(`OK: qrcode/ (versão ${qr.ver}-${qr.ecl}, máscara ${qr.mascara}, ${qr.tam}x${qr.tam}) → ${URL_SITE}`)

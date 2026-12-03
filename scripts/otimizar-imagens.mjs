// Otimiza as fotos aprovadas (assets-originais/, fora do git) para src/assets/img/*.webp.
// Cada foto é recortada na proporção do painel do hero (436,5 × 429,5u), centrada no
// ponto de interesse, limitada a 900px de largura e salva em WebP qualidade 72.
// Uso: node scripts/otimizar-imagens.mjs
import { mkdirSync, readdirSync, statSync } from 'node:fs'
import { extname, join } from 'node:path'
import sharp from 'sharp'

const ORIGEM = 'assets-originais'
const DESTINO = join('src', 'assets', 'img')
const LARGURA_MAX = 900
const QUALIDADE = 72
const ASPECTO_PAINEL = 436.5 / 429.5

/** Ajustes por foto (nome = parte do arquivo antes do primeiro "-"). focoX: 0 = esquerda, 1 = direita. */
const AJUSTES = {
  pessoa: { aspecto: ASPECTO_PAINEL, focoX: 0.575 },
  flor: { aspecto: ASPECTO_PAINEL, focoX: 0.5 },
  rim: { aspecto: ASPECTO_PAINEL, focoX: 0.56 },
}

mkdirSync(DESTINO, { recursive: true })

const arquivos = readdirSync(ORIGEM).filter((a) => /\.(jpe?g|png|webp)$/i.test(extname(a)))
if (arquivos.length === 0) {
  console.error(`ERRO: nenhuma foto em ${ORIGEM}/`)
  process.exit(1)
}

for (const arquivo of arquivos) {
  const nome = arquivo.split('-')[0].replace(extname(arquivo), '')
  const ajuste = AJUSTES[nome] ?? { aspecto: null, focoX: 0.5 }
  const entrada = sharp(join(ORIGEM, arquivo))
  const { width: w, height: h } = await entrada.metadata()

  let recorte = { left: 0, top: 0, width: w, height: h }
  if (ajuste.aspecto) {
    if (w / h > ajuste.aspecto) {
      const largura = Math.round(h * ajuste.aspecto)
      const esquerda = Math.round(Math.min(Math.max(w * ajuste.focoX - largura / 2, 0), w - largura))
      recorte = { left: esquerda, top: 0, width: largura, height: h }
    } else {
      const altura = Math.round(w / ajuste.aspecto)
      recorte = { left: 0, top: Math.round((h - altura) / 2), width: w, height: altura }
    }
  }

  const saida = join(DESTINO, `${nome}.webp`)
  await entrada
    .extract(recorte)
    .resize({ width: Math.min(LARGURA_MAX, recorte.width), withoutEnlargement: true })
    .webp({ quality: QUALIDADE })
    .toFile(saida)

  const final = await sharp(saida).metadata()
  console.log(`OK: ${saida} — ${final.width}×${final.height}, ${(statSync(saida).size / 1024).toFixed(1)} KB`)
}

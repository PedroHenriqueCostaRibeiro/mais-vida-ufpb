// Assets que uma publicação usa: os que o index.html referencia e, a partir deles, os que cada JS, CSS ou HTML
// cita pelo nome. Serve para a publicação nova manter os da anterior: uma aba aberta antes dela ainda carrega
// os chunks sob demanda (docx, confete), e um index.html antigo em cache no GitHub Pages ainda acha o JS dele.
const TEXTO = /\.(html|js|css)$/
const nomeDoArquivo = (caminho) => caminho.slice(caminho.lastIndexOf('/') + 1)

// nomes: caminhos dos assets da publicação (ex.: 'assets/index-A.js'); ler(caminho): conteúdo de um arquivo de texto
export function assetsVivos(nomes, ler) {
  const vivos = new Set()
  const fila = ['index.html']
  while (fila.length) {
    const conteudo = ler(fila.shift())
    if (conteudo === undefined) continue
    for (const nome of nomes) {
      if (vivos.has(nome) || !conteudo.includes(nomeDoArquivo(nome))) continue
      vivos.add(nome)
      if (TEXTO.test(nome)) fila.push(nome)
    }
  }
  return vivos
}

// os assets vivos da publicação anterior que o build novo não traz
export function assetsParaManter(nomesAnteriores, lerAnterior, nomesNovos) {
  const novos = new Set(nomesNovos)
  return [...assetsVivos(nomesAnteriores, lerAnterior)].filter((nome) => !novos.has(nome))
}

// VLibras (gov.br): carregado pelo bundle, sem handler inline no index.html,
// para que a CSP não precise de 'unsafe-inline' em scripts. Sem internet, falha em silêncio.

const SRC = 'https://vlibras.gov.br/app/vlibras-plugin.js'
const APP = 'https://vlibras.gov.br/app'

declare global {
  interface Window {
    VLibras?: { Widget: new (url: string) => unknown }
  }
}

export function carregarVLibras(doc: Document = document): void {
  if (doc.querySelector(`script[src="${SRC}"]`)) return
  const script = doc.createElement('script')
  script.async = true
  script.src = SRC
  script.addEventListener('load', () => {
    try {
      const VLibras = doc.defaultView?.VLibras
      if (VLibras) new VLibras.Widget(APP)
    } catch {
      // o tradutor é um extra: se falhar, o site segue sem ele
    }
  })
  doc.body.appendChild(script)
}

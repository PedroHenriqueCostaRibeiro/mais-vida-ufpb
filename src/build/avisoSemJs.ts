// O index.html traz o aviso para quando o JavaScript não roda, escrito para a entrega por WhatsApp (arquivo
// único): lá o HTML inteiro chega antes de a página aparecer, e o aviso só ganha se o visualizador não roda JS.
// No build web, o HTML e o CSS aparecem logo e o JS ainda está baixando: numa rede lenta o aviso apareceria
// mandando "abrir o arquivo no Chrome" a quem já está no Chrome. Aqui ele vira um aviso de carregamento, com
// mais espera.
import type { Plugin } from 'vite'

export const AVISO_CARREGANDO =
  'A página está carregando. Se ela não aparecer, confira a conexão com a internet e recarregue.'
export const ATRASO_WEB = '8s'

const INSTRUCAO = /(<p\b[^>]*\bid="sem-js-instrucao"[^>]*>)[\s\S]*?(<\/p>)/
const ATRASO = /(animation:\s*mv-aviso\s+0s\s+linear\s+)[\d.]+s/

export function avisoSemJsWeb(html: string): string {
  if (!INSTRUCAO.test(html) || !ATRASO.test(html)) {
    throw new Error('index.html: aviso #sem-js não encontrado (id sem-js-instrucao ou animation mv-aviso)')
  }
  return html.replace(INSTRUCAO, `$1${AVISO_CARREGANDO}$2`).replace(ATRASO, `$1${ATRASO_WEB}`)
}

export function avisoSemJsWebPlugin(): Plugin {
  return { name: 'mv-aviso-sem-js-web', transformIndexHtml: avisoSemJsWeb }
}

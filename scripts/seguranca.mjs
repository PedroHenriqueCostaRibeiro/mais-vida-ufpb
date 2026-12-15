// Cabeçalhos de segurança calculados sobre o build (dist/index.html).
// Scripts inline entram na CSP por hash sha256, nunca por 'unsafe-inline'.
// Usado por scripts/publicar.mjs (vercel.json na gh-pages) e scripts/servir.mjs (teste local).
import { createHash } from 'node:crypto'

export const HOST_VLIBRAS = 'https://vlibras.gov.br'
/** O gov.br redireciona os arquivos do VLibras (302) para este caminho no jsdelivr. Só o caminho, não o host inteiro. */
export const CDN_VLIBRAS = 'https://cdn.jsdelivr.net/gh/spbgovbr-vlibras/'

/** 'sha256-<base64>' do texto de cada <script> sem src, com as quebras de linha como o navegador as vê (CRLF e CR viram LF). */
export function hashesDeScriptsInline(html) {
  const hashes = []
  for (const [, atributos, texto] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\ssrc\s*=/i.test(` ${atributos}`)) continue
    const comoONavegadorVe = texto.replace(/\r\n?/g, '\n')
    hashes.push(`'sha256-${createHash('sha256').update(comoONavegadorVe, 'utf8').digest('base64')}'`)
  }
  return hashes
}

export function politicaCsp(html) {
  const scripts = ["'self'", ...hashesDeScriptsInline(html), HOST_VLIBRAS, CDN_VLIBRAS].join(' ')
  return [
    "default-src 'self'",
    `script-src ${scripts}`,
    `style-src 'self' 'unsafe-inline' ${HOST_VLIBRAS}`,
    `img-src 'self' data: blob: ${HOST_VLIBRAS} ${CDN_VLIBRAS}`,
    `font-src 'self' data: ${HOST_VLIBRAS} ${CDN_VLIBRAS}`,
    `connect-src 'self' ${HOST_VLIBRAS} https://*.vlibras.gov.br`,
    `media-src 'self' blob: ${HOST_VLIBRAS}`,
    "worker-src 'self' blob:",
    `frame-src ${HOST_VLIBRAS}`,
    "frame-ancestors 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "object-src 'none'",
  ].join('; ')
}

export function cabecalhosSeguranca(html, { relatorio = false } = {}) {
  return [
    { key: relatorio ? 'Content-Security-Policy-Report-Only' : 'Content-Security-Policy', value: politicaCsp(html) },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
    { key: 'X-Frame-Options', value: 'DENY' },
  ]
}

/** Os assets do build web têm hash no nome: podem ficar em cache por um ano. */
export const CACHE_ASSETS = { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }

export function vercelJson(html, opcoes) {
  return (
    JSON.stringify(
      {
        headers: [
          { source: '/(.*)', headers: cabecalhosSeguranca(html, opcoes) },
          { source: '/assets/(.*)', headers: [CACHE_ASSETS] },
        ],
      },
      null,
      2,
    ) + '\n'
  )
}

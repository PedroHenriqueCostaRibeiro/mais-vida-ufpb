// Caminho pedido numa URL do servidor local (scripts/servir.mjs), decodificado; null se a URL for malformada.
export function caminhoDoPedido(url) {
  try {
    return decodeURIComponent(new URL(url ?? '/', 'http://localhost').pathname)
  } catch {
    return null
  }
}

// Leitura do manifesto do Vite (dist/.vite/manifest.json), usada por scripts/check-build.mjs.

/**
 * Chaves do manifesto alcançáveis a partir da entrada só por `imports` (estáticos), incluindo a entrada.
 * É o JavaScript que o navegador baixa na primeira carga; o que vem por `dynamicImports` fica de fora.
 */
export function importsEstaticos(manifesto, entrada = 'index.html') {
  const vistos = new Set()
  const fila = [entrada]
  while (fila.length) {
    const chave = fila.pop()
    if (vistos.has(chave) || !manifesto[chave]) continue
    vistos.add(chave)
    fila.push(...(manifesto[chave].imports ?? []))
  }
  return [...vistos]
}

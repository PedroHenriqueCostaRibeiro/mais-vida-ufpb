const formatadores = new Map<number, Intl.NumberFormat>()

/** Formata um número no padrão brasileiro (73.877; 11,0). */
export function formatarNumero(n: number, casas = 0): string {
  let f = formatadores.get(casas)
  if (!f) {
    f = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })
    formatadores.set(casas, f)
  }
  return f.format(n)
}

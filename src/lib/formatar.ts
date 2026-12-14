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

const variacoes = new Map<number, Intl.NumberFormat>()

/** Formata uma variação relativa com sinal (0,059 → "+5,9%"; 0 → "0,0%"). */
export function formatarVariacao(razao: number, casas = 1): string {
  let f = variacoes.get(casas)
  if (!f) {
    f = new Intl.NumberFormat('pt-BR', {
      style: 'percent',
      signDisplay: 'exceptZero',
      minimumFractionDigits: casas,
      maximumFractionDigits: casas,
    })
    variacoes.set(casas, f)
  }
  return f.format(razao)
}

/** Formata uma razão como percentual (0,527 → "52,7%"). */
export function formatarPercentual(razao: number, casas = 1): string {
  return `${formatarNumero(razao * 100, casas)}%`
}

// Acesso seguro ao localStorage: nunca lança erro (modo privado, file://,
// armazenamento bloqueado ou cheio). Em caso de falha, o site segue em memória.

function armazenamento(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null
  } catch {
    return null
  }
}

export function lerLocal<T>(chave: string, padrao: T): T {
  try {
    const bruto = armazenamento()?.getItem(chave)
    if (bruto == null) return padrao
    return JSON.parse(bruto) as T
  } catch {
    return padrao
  }
}

export function gravarLocal<T>(chave: string, valor: T): void {
  try {
    armazenamento()?.setItem(chave, JSON.stringify(valor))
  } catch {
    // sem armazenamento: o valor continua só em memória
  }
}

export function apagarLocal(chave: string): void {
  try {
    armazenamento()?.removeItem(chave)
  } catch {
    // sem armazenamento: não há o que apagar
  }
}

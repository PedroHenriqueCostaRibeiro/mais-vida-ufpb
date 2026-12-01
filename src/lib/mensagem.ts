import { familia, type EscolhaMensagem } from '../content/familia'

export type Escolha = EscolhaMensagem

/** Monta a mensagem para a família a partir dos modelos em src/content/familia.ts. */
export function montarMensagem(p: { nome?: string; destinatario: string; escolha: Escolha }): string {
  const { saudacao, corpo, assinatura } = familia.modelosMensagem
  const nome = p.nome?.trim()
  const partes = [saudacao.replace('{destinatario}', p.destinatario.trim()), corpo[p.escolha]]
  if (nome) partes.push(assinatura.replace('{nome}', nome))
  return partes.join(' ')
}

/** Link do WhatsApp que abre a conversa com o texto já preenchido. */
export function linkWhatsApp(texto: string): string {
  return `https://wa.me/?text=${encodeURIComponent(texto)}`
}

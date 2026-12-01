import { describe, expect, it } from 'vitest'
import { linkWhatsApp, montarMensagem } from './mensagem'

describe('montarMensagem', () => {
  it('inclui nome, destinatário e a vontade de doar', () => {
    const m = montarMensagem({ nome: 'Ana', destinatario: 'mãe', escolha: 'quero-doar' })
    expect(m).toContain('Ana')
    expect(m).toContain('mãe')
    expect(m).toContain('doador')
  })

  it('escolha "nao-quero" diz que não quer ser doador', () => {
    expect(montarMensagem({ destinatario: 'pai', escolha: 'nao-quero' })).toContain('não quero ser doador')
  })

  it('escolha "pensando" diz que ainda está pensando', () => {
    expect(montarMensagem({ destinatario: 'pai', escolha: 'pensando' })).toContain('ainda estou pensando')
  })

  it('sem nome, começa com "Oi," e não deixa marcador nem assinatura vazia', () => {
    const m = montarMensagem({ destinatario: 'família', escolha: 'pensando' })
    expect(m.startsWith('Oi,')).toBe(true)
    expect(m).not.toMatch(/[{}]/)
    expect(m).not.toContain('Com carinho')
  })

  it('nome só com espaços conta como sem nome', () => {
    expect(montarMensagem({ nome: '   ', destinatario: 'mãe', escolha: 'quero-doar' })).not.toContain('Com carinho')
  })
})

describe('linkWhatsApp', () => {
  it('codifica o texto para a URL do wa.me', () => {
    expect(linkWhatsApp('a b&c')).toBe('https://wa.me/?text=a%20b%26c')
  })
})

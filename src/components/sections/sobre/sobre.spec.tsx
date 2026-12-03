import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { equipe } from '../../../content/equipe'
import { REFERENCES } from '../../../content/mv/references'
import { SITE } from '../../../content/mv/site'
import { VALIDATION_FORM } from '../../../content/mv/method'
import { sobreElio } from '../../../content/sobreElio'
import { BlocoSobre } from './BlocoSobre'

const original = { orientador: equipe.orientador, url: SITE.validationFormUrl }
afterEach(() => {
  equipe.orientador = original.orientador
  ;(SITE as { validationFormUrl: string }).validationFormUrl = original.url
})

describe('BlocoSobre', () => {
  it('é a seção #sobre com um h2', () => {
    const { container } = render(<BlocoSobre />)
    expect(container.querySelector('section#sobre')).not.toBeNull()
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
  })

  it('equipe com papéis de equipe.alunos', () => {
    render(<BlocoSobre />)
    expect(equipe.alunos).toHaveLength(6)
    for (const a of equipe.alunos) {
      expect(screen.getByText(a.nome)).toBeInTheDocument()
      expect(screen.getAllByText(a.papel).length).toBeGreaterThan(0)
    }
    expect(screen.getByText('Resolução CFM & Legislação SNT/SUS')).toBeInTheDocument()
    expect(screen.queryByText(/Orientador/i)).toBeNull()
  })

  it('orientador aparece quando preenchido', () => {
    equipe.orientador = 'Fulano'
    render(<BlocoSobre />)
    expect(screen.getByText('Fulano')).toBeInTheDocument()
  })

  it('sem URL de formulário, não há botão de avaliação', () => {
    render(<BlocoSobre />)
    expect(screen.getByText(VALIDATION_FORM.soon)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Participar da avaliação/ })).toBeNull()
  })

  it('com URL de formulário, o link de avaliação aparece', () => {
    ;(SITE as { validationFormUrl: string }).validationFormUrl = 'https://exemplo.test/form'
    render(<BlocoSobre />)
    expect(screen.getByRole('link', { name: /Participar da avaliação/ })).toHaveAttribute('rel', 'noopener noreferrer')
    expect(screen.queryByText(VALIDATION_FORM.soon)).toBeNull()
  })

  it('referências com id para o link do rodapé', () => {
    const { container } = render(<BlocoSobre />)
    const refs = container.querySelector('#referencias')
    expect(refs).not.toBeNull()
    expect(refs!.querySelectorAll('li')).toHaveLength(REFERENCES.length)
  })

  it('avaliação por estrelas, depoimentos piloto, contato e créditos', () => {
    render(<BlocoSobre />)
    expect(screen.getByRole('radiogroup')).toBeInTheDocument()
    expect(screen.getByText(sobreElio.depoimentosAviso)).toBeInTheDocument()
    for (const d of sobreElio.depoimentos) expect(screen.getByText(d.texto)).toBeInTheDocument()
    expect(screen.getByText(sobreElio.contato.texto)).toBeInTheDocument()
    expect(screen.getByText(sobreElio.creditosFotos)).toBeInTheDocument()
  })
})

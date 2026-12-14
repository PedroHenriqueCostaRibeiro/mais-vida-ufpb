import { DISCLAIMERS } from './geral'
import type { OrganId, RelationshipId, SectionCopy } from './types'

export const CONSENT_SECTION: SectionCopy = {
  title: 'Termo de Consentimento para Doação de Órgãos e Tecidos',
  intro:
    'Escolha entre gerar o modelo preenchido automaticamente com seus dados ou baixar o modelo em branco (baseado no padrão SNT/SUS, Lei nº 9.434/1997 e Resolução CFM nº 2.173/2017) para imprimir e assinar manualmente. É um modelo educativo para registrar e comunicar sua vontade à família.',
}

export const CONSENT = {
  header:
    'Universidade Federal da Paraíba • Disciplina de Nefrologia (CCM/UFPB) em associação com a Sociedade Paraibana de Nefrologia • Modelo educativo',
  title: 'Termo de Consentimento e Declaração de Vontade para Doação de Órgãos e Tecidos',
  notice: DISCLAIMERS.consentNotice,
  legalBasis:
    'No Brasil, a doação de órgãos e tecidos após o diagnóstico confirmado e irreversível de morte encefálica depende da autorização por escrito do cônjuge/companheiro(a) ou de parente maior de idade até o 2º grau. Este documento serve para registrar sua vontade em vida junto aos familiares.',
  organs: [
    { id: 'rins', label: 'Rins' },
    { id: 'coracao', label: 'Coração' },
    { id: 'pulmoes', label: 'Pulmões' },
    { id: 'figado', label: 'Fígado' },
    { id: 'pancreas', label: 'Pâncreas' },
    { id: 'corneas', label: 'Córneas' },
    { id: 'tecidos', label: 'Tecidos (pele, ossos e valvas cardíacas)' },
  ] as { id: OrganId; label: string }[],
  relationships: [
    { id: 'titular', label: 'Declaração de vontade em vida (próprio titular)' },
    { id: 'conjuge', label: 'Cônjuge ou companheiro(a)' },
    { id: 'pai-mae', label: 'Pai ou mãe' },
    { id: 'filho-filha', label: 'Filho(a)' },
    { id: 'irmao-irma', label: 'Irmão(ã)' },
    { id: 'avo-avo', label: 'Avô ou avó' },
    { id: 'neto-neta', label: 'Neto(a)' },
  ] as { id: RelationshipId; label: string }[],
  clauses: [
    {
      title: 'Cláusula 1ª (Diagnóstico Irreversível)',
      text: 'A retirada de órgãos e tecidos somente ocorrerá após a conclusão integral do protocolo de Morte Encefálica exigido pela Resolução CFM nº 2.173/2017 (dois exames clínicos por médicos distintos e independentes das equipes de transplante, teste de apneia e exame complementar).',
    },
    {
      title: 'Cláusula 2ª (Gratuidade e Fila Única SUS)',
      text: 'A doação é um ato voluntário, solidário e gratuito, destinado exclusivamente a receptores inscritos na Fila Única Informatizada do Sistema Nacional de Transplantes (SNT/SUS), resguardado o sigilo legal.',
    },
    {
      title: 'Cláusula 3ª (Integridade do Corpo)',
      text: 'Fica assegurada a recomposição estética e anatômica íntegra do corpo do doador após o procedimento cirúrgico de captação, permitindo a realização normal do velório.',
    },
  ],
  signatures: ['Assinatura do(a) Declarante / Responsável Legal', 'Familiar Ciente / Testemunha'] as [string, string],
}

export const CONSENT_LISTEN_LABEL = 'Ouvir termo'

/** Texto lido pelo "Ouvir termo": título, introdução, o aviso do modelo educativo e as cláusulas. */
export const CONSENT_SPEECH = [
  `${CONSENT_SECTION.title}.`,
  CONSENT_SECTION.intro,
  CONSENT.notice,
  ...CONSENT.clauses.map((clause) => `${clause.title}. ${clause.text}`),
].join(' ')

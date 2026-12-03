import type { SectionCopy } from './types'

export const PROTOCOL_SECTION: SectionCopy = {
  eyebrow: 'Segurança ética e legal',
  title: 'Resolução CFM nº 2.173/2017',
  intro:
    'No Brasil, o diagnóstico de morte encefálica segue 4 etapas obrigatórias definidas pelo Conselho Federal de Medicina (CFM), garantindo segurança antes de qualquer abordagem sobre doação.',
}

export const PROTOCOL_STEPS: { title: string; text: string }[] = [
  {
    title: 'Pré-requisitos na UTI',
    text: 'Confirmação de lesão cerebral conhecida e irreversível, afastando completamente o efeito de remédios sedativos, anestésicos e hipotermia (temperatura baixa).',
  },
  {
    title: 'Dois Exames Clínicos',
    text: 'Avaliações neurológicas realizadas por 2 médicos diferentes e capacitados, com intervalo mínimo entre elas. Nenhum dos dois pode pertencer às equipes de transplante.',
  },
  {
    title: 'Teste de Apneia',
    text: 'Exame realizado com oxigenação segura que comprova a ausência definitiva de qualquer estímulo cerebral para respirar espontaneamente (sem o respirador).',
  },
  {
    title: 'Exame Complementar',
    text: 'Exame gráfico ou de imagem obrigatório (Doppler transcraniano, eletroencefalograma ou arteriografia cerebral) provando ausência de fluxo sanguíneo ou atividade elétrica no cérebro.',
  },
]

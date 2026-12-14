import type { RouteItem } from './types'

export const ROUTES: RouteItem[] = [
  {
    path: '/',
    label: 'Início',
    description: 'Entenda por que uma decisão em vida pode transformar até 8 vidas e veja os números da doação no Brasil.',
  },
  {
    path: '/transplantes',
    label: 'Transplantes',
    // REVISAR (feedback 2026-12):
    description: 'Veja o que pode ser doado, a diferença entre doador vivo e falecido e, em destaque, como o transplante de rim muda a vida de quem faz hemodiálise.',
  },
  {
    path: '/quando-doar',
    label: 'Quando Doar?',
    title: 'Quando um órgão pode ser doado?',
    // REVISAR (feedback 2026-12):
    description: 'Entenda as garantias que existem antes de qualquer doação, o que é morte encefálica e como o protocolo do CFM confirma o diagnóstico com segurança.',
  },
  {
    path: '/como-ser-doador',
    label: 'Como Ser Doador',
    description: 'Conheça o sistema de transplantes no Brasil e prepare uma mensagem e um termo educativo para conversar com a sua família.',
  },
  {
    path: '/relatos',
    label: 'Relatos',
    description:
      'Leia relatos reais publicados na imprensa e em canais oficiais, histórias ilustrativas de quem saiu da fila de espera e cartas de gratidão às famílias doadoras.',
  },
  {
    path: '/duvidas',
    label: 'Dúvidas',
    description: 'Separe mitos de verdades e pesquise respostas para as dúvidas mais comuns sobre doação e transplante de rim.',
  },
  {
    path: '/quiz',
    label: 'Quiz',
    description: 'Teste o que você aprendeu com seis perguntas rápidas e receba uma explicação a cada resposta.',
  },
  {
    path: '/sobre',
    label: 'Sobre',
    description: 'Conheça a equipe, como este recurso educativo foi construído e as referências que embasam o conteúdo.',
  },
]

/** Atalhos no topo de Como Ser Doador para as duas partes mais procuradas (âncoras da própria página). */
export const DONOR_PAGE_SHORTCUTS = {
  label: 'Nesta página',
  links: [
    { label: 'Como funciona no Brasil', to: '#como-funciona' },
    { label: 'Termo de consentimento', to: '#termo' },
  ],
} as const

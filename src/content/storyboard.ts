import { KIDNEY_QUEUE_PHRASE, STATS } from './stats'
import type { StoryboardChapter } from './types'

export const STORYBOARD: StoryboardChapter[] = [
  // REVISAR (feedback 2026-12): capítulos 1 e 2.
  {
    id: 'transplante',
    label: 'Transplante',
    title: 'O que é um transplante',
    text: 'É a cirurgia que troca um órgão doente por um saudável. Um único doador falecido pode ajudar até 8 pessoas.',
    caption: 'Um único doador pode transformar até 8 vidas.',
    durationSec: 25,
  },
  {
    id: 'quando-doar',
    label: 'Quando doar',
    title: 'Quando um órgão pode ser doado',
    text: 'Só depois que a morte encefálica é confirmada — a parada definitiva de todas as funções do cérebro —, atestada por dois médicos que não fazem parte da equipe de transplante.',
    caption: 'A doação só acontece depois da morte confirmada pelo protocolo do CFM.',
    durationSec: 25,
  },
  {
    id: 'rim',
    label: 'Rim',
    title: 'Doença Renal Crônica e transplante',
    text: `Ao fim de ${STATS.waitingListKidney2025.year}, ${KIDNEY_QUEUE_PHRASE} aguardavam um rim. O transplante devolve autonomia a quem hoje depende da hemodiálise.`,
    caption: 'O transplante de rim liberta o paciente das sessões de hemodiálise.',
    durationSec: 25,
  },
  {
    id: 'familia',
    label: 'Família',
    title: 'Como funciona no Brasil',
    text: 'Pela Lei nº 10.211/2001, a doação só ocorre com a autorização da família. Por isso, conversar em vida sobre esse desejo é o passo decisivo.',
    caption: 'Quem autoriza a doação é a família. Converse hoje.',
    durationSec: 25,
  },
]

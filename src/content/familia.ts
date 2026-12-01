import { fontes } from './fontes'
import type { Bloco, Numero } from './types'

export type EscolhaMensagem = 'quero-doar' | 'pensando' | 'nao-quero'

export const familia = {
  eyebrow: 'O passo mais importante',
  titulo: 'A conversa com a família',
  intro:
    'No Brasil, a doação depois da morte só acontece se a família autorizar. Quando a família já sabe o que a pessoa queria, a decisão fica mais leve — seja ela qual for.',

  dicasTitulo: 'Como puxar o assunto',
  dicas: [
    {
      id: 'momento',
      titulo: 'Escolha um momento tranquilo',
      texto: 'Um almoço, uma viagem de carro, uma conversa sem pressa. Não precisa ser num momento difícil.',
    },
    {
      id: 'gancho',
      titulo: 'Use um gancho',
      texto: 'Uma notícia, uma novela ou este site podem abrir a conversa de forma natural.',
    },
    {
      id: 'diga-e-escute',
      titulo: 'Diga o que pensa — e escute',
      texto: 'Conte a sua vontade e pergunte a dos outros. Dúvidas e medos são normais.',
    },
    {
      id: 'respeito',
      titulo: 'Combine o respeito',
      texto: 'O mais importante é que cada um saiba a vontade do outro e se comprometa a respeitá-la.',
    },
  ] satisfies Bloco[],

  gerador: {
    titulo: 'Monte sua mensagem',
    intro: 'Escolha o que você quer dizer. Depois, copie ou envie pelo WhatsApp.',
    rotuloNome: 'Seu nome (opcional, para assinar)',
    placeholderNome: 'Ex.: Ana',
    rotuloDestinatario: 'Para quem?',
    destinatarios: ['mãe', 'pai', 'família', 'irmão', 'irmã', 'amor', 'filho', 'filha', 'amiga', 'amigo'],
    rotuloEscolha: 'O que você quer dizer?',
    escolhas: [
      { id: 'quero-doar', rotulo: 'Quero ser doador(a)' },
      { id: 'pensando', rotulo: 'Ainda estou pensando' },
      { id: 'nao-quero', rotulo: 'Não quero ser doador(a)' },
    ] satisfies { id: EscolhaMensagem; rotulo: string }[],
    rotuloPrevia: 'Prévia da mensagem',
    semEscolha: 'Escolha o que você quer dizer para ver a mensagem aqui.',
    copiar: 'Copiar',
    copiado: 'Copiado!',
    falhaCopiar: 'Selecione e copie o texto',
    whatsapp: 'Abrir no WhatsApp',
    whatsappAviso: '(abre em nova janela)',
  },

  // Textos usados por montarMensagem (src/lib/mensagem.ts).
  // {destinatario} e {nome} são trocados pelos valores escolhidos.
  modelosMensagem: {
    saudacao: 'Oi, {destinatario}!',
    corpo: {
      'quero-doar':
        'Queria te contar uma coisa importante pra mim: eu quero ser doador(a) de órgãos. Se um dia acontecer alguma coisa comigo, quero que vocês saibam e respeitem essa vontade. Podemos conversar sobre isso com calma?',
      pensando:
        'Andei lendo sobre doação de órgãos e ainda estou pensando no assunto. Queria saber o que você acha. Podemos conversar sobre isso com calma, sem pressa?',
      'nao-quero':
        'Pensei sobre doação de órgãos e decidi que não quero ser doador(a). É uma escolha minha, e peço que vocês respeitem. Podemos conversar sobre isso com calma?',
    } satisfies Record<EscolhaMensagem, string>,
    assinatura: 'Com carinho, {nome}.',
  },

  aedo: {
    titulo: 'AEDO: registre sua vontade',
    subtitulo: 'Autorização Eletrônica de Doação de Órgãos',
    itens: [
      'É gratuita.',
      'Feita em aedo.org.br ou no aplicativo e-Notariado, numa videochamada com um tabelião.',
      'Pode ser desfeita a qualquer momento.',
      'Não substitui a família: ela continua sendo ouvida. Por isso, a conversa ainda é essencial.',
    ],
    norma: 'Provimento CNJ nº 164/2024',
    link: { rotulo: 'Conhecer a AEDO', href: 'https://www.aedo.org.br' },
    linkAviso: '(site externo, abre em nova janela)',
  },

  legitimo: {
    titulo: 'Não doar também é uma escolha legítima',
    texto:
      'Doar é um gesto voluntário. Ninguém deve ser pressionado, e nenhuma família deve ser julgada pela decisão que tomou. Se você não quer ser doador(a), conte isso à sua família também: assim ela sabe o que você queria e decide em paz.',
  },

  funil: {
    titulo: 'Onde a doação se perde',
    intro: 'Em 2024, de cada 100 potenciais doadores, menos de 30 se tornaram doadores. A recusa da família foi um dos principais motivos.',
    etapas: [
      { id: 'potenciais', valor: 15090, rotulo: 'potenciais doadores notificados', fonte: fontes.rbt2024 },
      { id: 'entrevistas', valor: 8915, rotulo: 'entrevistas com famílias', fonte: fontes.rbt2024 },
      { id: 'recusas', valor: 4083, rotulo: 'famílias recusaram', fonte: fontes.rbt2024 },
      { id: 'efetivos', valor: 4088, rotulo: 'doadores efetivos', fonte: fontes.rbt2024 },
    ] satisfies Numero[],
    nota: 'Outras perdas vêm de contraindicações médicas e de paradas cardíacas antes da doação.',
  },
}

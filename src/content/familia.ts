import type { Bloco } from './types'

export const familia = {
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

  legitimo: {
    titulo: 'Não doar também é uma escolha legítima',
    texto:
      'Doar é um gesto voluntário. Ninguém deve ser pressionado, e nenhuma família deve ser julgada pela decisão que tomou. Se você não quer ser doador(a), conte isso à sua família também: assim ela sabe o que você queria e decide em paz.',
  },
}

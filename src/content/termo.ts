export type OrgaoTermo = 'rins' | 'coracao' | 'pulmoes' | 'figado' | 'pancreas' | 'corneas' | 'tecidos'
export type FamiliarTermo =
  | 'conjuge'
  | 'mae'
  | 'pai'
  | 'filhos'
  | 'irmaos'
  | 'avos'
  | 'netos'
  | 'toda-familia'

export const termo = {
  titulo: 'Termo de Consentimento e Declaração de Vontade (modelo educativo)',
  tituloDocumento: 'Termo de Consentimento e Declaração de Vontade para Doação de Órgãos e Tecidos',
  aviso:
    'Este é um modelo educativo para registrar e comunicar sua vontade à família. Ele não substitui a autorização que a família assina no hospital, que é o que a lei exige.',
  baseLegal:
    'No Brasil, a doação de órgãos e tecidos após o diagnóstico confirmado e irreversível de morte encefálica depende da autorização por escrito do cônjuge/companheiro(a) ou de parente maior de idade até o 2º grau. Este documento serve para registrar sua vontade em vida junto aos familiares.',
  intro: 'Preencha o que quiser. O CPF ou RG fica em branco, para você escrever à mão depois de imprimir.',
  rotuloNome: 'Seu nome completo (opcional)',
  rotuloOrgaos: 'O que você quer doar?',
  opcaoTodos: 'Todos os órgãos e tecidos',
  opcaoAlguns: 'Só os que eu marcar',
  rotuloFamiliares: 'Quem da sua família vai saber?',
  orgaos: [
    { id: 'rins', rotulo: 'Rins' },
    { id: 'coracao', rotulo: 'Coração' },
    { id: 'pulmoes', rotulo: 'Pulmões' },
    { id: 'figado', rotulo: 'Fígado' },
    { id: 'pancreas', rotulo: 'Pâncreas' },
    { id: 'corneas', rotulo: 'Córneas' },
    { id: 'tecidos', rotulo: 'Tecidos (pele, ossos e valvas cardíacas)' },
  ] satisfies { id: OrgaoTermo; rotulo: string }[],
  familiares: [
    { id: 'conjuge', rotulo: 'Cônjuge ou companheiro(a)', naFrase: 'meu cônjuge ou companheiro(a)' },
    { id: 'mae', rotulo: 'Mãe', naFrase: 'minha mãe' },
    { id: 'pai', rotulo: 'Pai', naFrase: 'meu pai' },
    { id: 'filhos', rotulo: 'Filhos', naFrase: 'meus filhos' },
    { id: 'irmaos', rotulo: 'Irmãos', naFrase: 'meus irmãos' },
    { id: 'avos', rotulo: 'Avós', naFrase: 'meus avós' },
    { id: 'netos', rotulo: 'Netos', naFrase: 'meus netos' },
    { id: 'toda-familia', rotulo: 'Toda a minha família', naFrase: 'toda a minha família' },
  ] satisfies { id: FamiliarTermo; rotulo: string; naFrase: string }[],
  modelos: {
    declaracao: 'Eu, {nome}, CPF ou RG nº {linha}, declaro que é minha vontade doar, após a minha morte: {orgaos}.',
    todos: 'todos os órgãos e tecidos',
    pedido: 'Peço que esta vontade seja conhecida e respeitada por: {familiares}.',
    familiaPadrao: 'minha família',
  },
  clausulas: [
    {
      titulo: 'Cláusula 1ª (Diagnóstico)',
      texto:
        'A retirada de órgãos e tecidos só acontece depois de concluído o diagnóstico de morte encefálica exigido pela Resolução CFM nº 2.173/2017: dois exames clínicos feitos por médicos diferentes, que não fazem parte das equipes de transplante, teste de apneia e exame complementar.',
    },
    {
      titulo: 'Cláusula 2ª (Gratuidade e fila única)',
      texto:
        'A doação é um ato voluntário, solidário e gratuito, destinado a pessoas inscritas na lista única do Sistema Nacional de Transplantes (SNT/SUS), com sigilo garantido por lei.',
    },
    {
      titulo: 'Cláusula 3ª (Cuidado com o corpo)',
      texto: 'O corpo é recomposto com cuidado depois da retirada e entregue à família, e o velório acontece normalmente.',
    },
  ],
  campos: ['Local e data'],
  assinaturas: ['Assinatura do(a) declarante', 'Familiar ciente / testemunha'],
  imprimir: 'Imprimir ou salvar em PDF',
  imprimirBranco: 'Imprimir modelo em branco',
  rotuloPrevia: 'Prévia do termo',
  privacidade: 'O que você digitar fica só nesta tela: não é salvo nem enviado.',
  celular:
    'No celular, escolha “Salvar como PDF” na tela de impressão. Se abriu pelo WhatsApp, abra no navegador antes.',
}

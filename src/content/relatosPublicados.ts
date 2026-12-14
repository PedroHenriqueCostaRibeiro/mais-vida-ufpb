// Relatos reais publicados em fonte pública identificável (spec de 14/12/2026).
// Regras: trecho literal com menos de 15 palavras, conferido na página de origem em 14/12/2026;
// nome como a fonte publicou; veículo, data e link para a matéria completa; nada de fotos copiadas.

export type RelatoPublicado = {
  id: string
  trecho: string
  autor: string
  contexto: string
  veiculo: string
  /** Mês e ano da publicação, no formato MM/AAAA. */
  data: string
  url: string
}

export const RELATOS_PUBLICADOS_SECAO = {
  eyebrow: 'Relatos publicados',
  titulo: 'Quem viveu conta',
  intro:
    'Trechos de entrevistas publicadas na imprensa e em canais oficiais. Toque no link para ler a história completa na fonte.',
}

export const RELATOS_PUBLICADOS: RelatoPublicado[] = [
  {
    id: 'augusto-rim',
    trecho: 'Hoje posso estar celebrando um novo recomeço da minha vida',
    autor: 'Augusto Cezar Zapello, 34 anos',
    contexto: 'transplantado de rim em Toledo (PR)',
    veiculo: 'Agência Estadual de Notícias do Paraná',
    data: '06/2026',
    url: 'https://www.parana.pr.gov.br/aen/Noticia/Acao-integrada-do-Estado-poe-fim-longa-busca-de-paciente-por-rim-compativel-para',
  },
  {
    id: 'antonio-familia',
    trecho: 'É saber que tem uma pessoa que tá levando a vida da nossa filha.',
    autor: 'Antônio Marcelo Gomes, 54 anos',
    contexto: 'pai de uma doadora de órgãos, em Caucaia (CE)',
    veiculo: 'Diário do Nordeste',
    data: '09/2026',
    url: 'https://diariodonordeste.verdesmares.com.br/ceara/familias-que-disseram-sim-a-doacao-de-orgaos-se-reencontram-em-fortaleza-1.3794115',
  },
  {
    id: 'jose-coracao',
    trecho: 'Cada dia que passa, vou ficando melhor',
    autor: 'José Alves da Silva',
    contexto: 'transplantado de coração, de Cubati (PB)',
    veiculo: 'A União',
    data: '09/2025',
    url: 'https://auniao.pb.gov.br/noticias/caderno_paraiba/transplantes-transformam-vidas',
  },
]

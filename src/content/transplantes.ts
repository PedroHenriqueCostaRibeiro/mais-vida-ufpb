import type { Bloco, Link } from "./types";
import { numeros } from "./numeros";

export type ItemDoavel = {
  id:
    | "rins"
    | "figado"
    | "coracao"
    | "pulmoes"
    | "pancreas"
    | "intestino"
    | "corneas"
    | "pele"
    | "ossos"
    | "valvas";
  nome: string;
  descricao: string;
};

export const transplantes = {
  eyebrow: "Comece por aqui",
  titulo: "O que é um transplante",
  intro:
    "Transplante é a cirurgia que troca um órgão ou tecido doente por um saudável, vindo de um doador. Para muitas doenças graves, é o tratamento que devolve saúde e tempo de vida.",

  podeTitulo: "O que pode ser transplantado",

  orgaosTitulo: "Órgãos",
  orgaos: [
    { id: "rins", nome: "Rins", descricao: "Tiram a pessoa da diálise." },
    {
      id: "figado",
      nome: "Fígado",
      descricao: "Pode ser dividido entre duas pessoas.",
    },
    {
      id: "coracao",
      nome: "Coração",
      descricao: "Para quem tem insuficiência grave.",
    },
    {
      id: "pulmoes",
      nome: "Pulmões",
      descricao: "Para doenças pulmonares graves.",
    },
    {
      id: "pancreas",
      nome: "Pâncreas",
      descricao: "Em geral, junto com o rim.",
    },
    {
      id: "intestino",
      nome: "Intestino",
      descricao: "Mais raro, em casos específicos.",
    },
  ] satisfies ItemDoavel[],

  tecidosTitulo: "Tecidos",
  tecidos: [
    { id: "corneas", nome: "Córneas", descricao: "Devolvem a visão." },
    {
      id: "pele",
      nome: "Pele",
      descricao: "Ajuda no tratamento de grandes queimaduras.",
    },
    {
      id: "ossos",
      nome: "Ossos",
      descricao: "Usados em cirurgias de reconstrução.",
    },
    {
      id: "valvas",
      nome: "Valvas cardíacas",
      descricao: "Substituem valvas do coração doentes.",
    },
  ] satisfies ItemDoavel[],

  vidas: {
    titulo: "Vidas transformadas",
    intro: "Um transplante muda a rotina de quem recebe e de toda a família.",
    cartoes: [
      {
        id: "sair-dialise",
        titulo: "Sair da diálise",
        texto:
          "Com um rim novo, muitas pessoas deixam as sessões de diálise e ganham tempo livre.",
      },
      {
        id: "voltar-enxergar",
        titulo: "Voltar a enxergar",
        texto: "Uma córnea doada pode devolver a visão a quem a perdeu.",
      },
      {
        id: "voltar-rotina",
        titulo: "Voltar à rotina",
        texto:
          "Trabalhar, estudar, viajar e cuidar da família voltam a fazer parte do dia a dia.",
      },
    ] satisfies Bloco[],
    destaque: numeros.hero.ateOitoVidas,
    historias: {
      rotulo: "Conheça histórias de quem passou por isso",
      href: "#relatos",
    } satisfies Link,
    equilibrio: {
      texto:
        "O transplante também exige remédios e acompanhamento por toda a vida.",
      link: { rotulo: "Compare com a diálise", href: "#rim" } satisfies Link,
    },
  },
};

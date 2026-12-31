export const site = {
  nome: "CAMUSAG",
  nomeCompleto: "Centro Acadêmico de Medicina da Universidade Santo Amaro – Campus Guarulhos",
  lema: "Representar. Construir. Transformar.",
  descricao:
    "Portal institucional do CAMUSAG, o Centro Acadêmico de Medicina da UNISA, campus Guarulhos: projetos, transparência, ligas acadêmicas e participação estudantil.",
  // Contatos a confirmar com a diretoria.
  email: null as string | null,
  instagram: "camusag_" as string | null,
  endereco: "Avenida Anton Philips, 446, Vila Hermínia, Guarulhos – SP, CEP 07030-010",
};

export interface ItemMenu {
  titulo: string;
  href: string;
  filhos?: { titulo: string; href: string; descricao?: string }[];
}

export const menu: ItemMenu[] = [
  {
    titulo: "A UNISA",
    href: "/unisa",
    filhos: [
      { titulo: "Conheça a UNISA", href: "/unisa", descricao: "História e informações gerais" },
      { titulo: "Campus Guarulhos", href: "/unisa/guarulhos", descricao: "Onde atua o CAMUSAG" },
      { titulo: "Campus Interlagos", href: "/unisa/interlagos", descricao: "Unidade em São Paulo" },
    ],
  },
  {
    titulo: "O CAMUSAG",
    href: "/camusag",
    filhos: [
      { titulo: "Conheça o CAMUSAG", href: "/camusag", descricao: "Finalidade, princípios e estrutura" },
      { titulo: "Diretoria", href: "/camusag#diretoria", descricao: "Quem compõe a gestão atual" },
      { titulo: "Nossa História", href: "/nossa-historia", descricao: "Memória de cada gestão" },
    ],
  },
  { titulo: "Projetos e Ações", href: "/projetos" },
  {
    titulo: "Transparência",
    href: "/transparencia",
    filhos: [
      { titulo: "Atas de reuniões", href: "/transparencia/atas" },
      { titulo: "Documentos oficiais", href: "/transparencia/documentos" },
      { titulo: "Prestação de contas", href: "/transparencia/prestacao-de-contas" },
      { titulo: "Acompanhamento de demandas", href: "/transparencia/demandas" },
    ],
  },
  { titulo: "Ligas Acadêmicas", href: "/ligas" },
  { titulo: "Vida Acadêmica", href: "/vida-academica" },
];

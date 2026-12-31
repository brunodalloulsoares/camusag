import type { Comunicado, Diretoria, Evento, Gestao, Liga, Oportunidade } from "@/types";

// A diretoria abaixo é real (ver fonte no bloco). Comunicados, ligas, eventos,
// oportunidades e a gestão anterior ainda são conteúdo demonstrativo.

export const comunicados: Comunicado[] = [
  { id: "com-1", titulo: "Comunicado de exemplo do CAMUSAG", resumo: "Texto demonstrativo de um comunicado publicado pelo Centro Acadêmico.", data: "2026-08-20", origem: "camusag", importante: true, demo: true },
  { id: "com-2", titulo: "Informe oficial de exemplo da universidade", resumo: "Texto demonstrativo de um informe oficial repassado pela universidade.", data: "2026-08-12", origem: "unisa", demo: true },
  { id: "com-3", titulo: "Segundo comunicado de exemplo do CAMUSAG", resumo: "Texto demonstrativo de um comunicado publicado pelo Centro Acadêmico.", data: "2026-08-03", origem: "camusag", demo: true },
];

// Diretoria 2026.2. Nomes, cargos, atribuições, textos e fotografias vêm do
// post oficial de apresentação da diretoria no Instagram do CAMUSAG
// (@camusag_, 30/07/2026): https://www.instagram.com/p/Dbb51NVDtME/
export const gestaoAtual = "2026.2";
const foto = (arquivo: string) => `/fotos/diretoria/${arquivo}.jpg`;

export const diretoria: Diretoria[] = [
  {
    id: "presidencia",
    nome: "Presidência",
    lema: "Liderar · Representar · Transformar",
    atribuicoes: [
      "Representa o CA institucionalmente",
      "Coordena e organiza pautas de reuniões e decisões importantes",
      "Conecta alunos, gestão e diretoria",
      "Acompanha e certifica o andamento de novos projetos",
    ],
    apresentacao:
      "Essa é a Duda, nossa presidente. Está por dentro de tudo, participa de todas as diretorias e ajuda a conectar cada ideia para fazer o Centro Acadêmico acontecer.",
    integrantes: [{ nome: "Eduarda Gurgel", foto: foto("eduarda-gurgel"), instagram: "eduardagurgell_" }],
    demo: false,
  },
  {
    id: "vice-presidencia",
    nome: "Vice-presidência",
    atribuicoes: [],
    apresentacao:
      "Essa é Rafa, nossa vice. Está lado a lado em todas as decisões, ajudando a transformar planos em ação e garantindo que nenhum detalhe passe despercebido.",
    integrantes: [{ nome: "Rafaella Azevedo", foto: foto("rafaella-azevedo"), instagram: "rafahh_azevedo" }],
    demo: false,
  },
  {
    id: "secretaria",
    nome: "Secretaria",
    lema: "Organizar · Registrar · Apoiar",
    atribuicoes: [
      "Gerencia documentos importantes e atas",
      "Apoia a comunicação interna do CA",
      "Organiza arquivos e registros",
      "Dá suporte no agendamento de reuniões e às diretorias",
    ],
    apresentacao:
      "Essa é a Adelle, quem mantém a organização nos bastidores. Cuida dos registros, alinhamentos e faz com que tudo esteja no lugar certo.",
    integrantes: [{ nome: "Adelle Lemos", foto: foto("adelle-lemos"), instagram: "adelle_lemos" }],
    demo: false,
  },
  {
    id: "financeiro",
    nome: "Financeiro",
    atribuicoes: [
      "Gerencia o orçamento do CA",
      "Controla e presta contas com transparência",
      "Planeja investimentos e novas ações",
    ],
    apresentacao:
      "Cuidar do financeiro é cuidar do futuro do CA. É transformar responsabilidade em confiança e planejamento em realização.",
    integrantes: [
      { nome: "Laís Gomez", foto: foto("lais-gomez") },
      { nome: "Rafaella dos Santos", foto: foto("rafaella-dos-santos") },
    ],
    demo: false,
  },
  {
    id: "relacoes-publicas",
    nome: "Relações Públicas",
    atribuicoes: [
      "Representa o CA externamente",
      "Aproxima alunos e a instituição",
      "Fortalece contatos e parcerias",
    ],
    apresentacao: "Construir pontes que fortalecem o CA por dentro e por fora.",
    integrantes: [
      { nome: "Isabel Tonin", foto: foto("isabel-tonin") },
      { nome: "Pietro Rampazo", foto: foto("pietro-rampazo") },
    ],
    demo: false,
  },
  {
    id: "relacoes-humanas",
    nome: "Relações Humanas",
    lema: "Aproximar · Organizar · Acolher",
    atribuicoes: [
      "Ajuda na comunicação e resolução de demandas internas",
      "Fortalece o vínculo entre a diretoria",
      "Auxilia na comunicação geral dentro do CA",
    ],
    apresentacao:
      "Esse é o Leo, responsável por fortalecer os laços dentro do CA, tornando o ambiente mais acolhedor para todos.",
    integrantes: [{ nome: "Leonardo Celani", foto: foto("leonardo-celani"), instagram: "leonardocelani_" }],
    demo: false,
  },
  {
    id: "midias",
    nome: "Mídias",
    lema: "Comunicar · Conectar · Criar",
    atribuicoes: [
      "Mantém a estética e a personalidade do CA sempre reconhecíveis",
      "Transmite informações de forma clara e atrativa pelas redes sociais",
      "Pensa em ideias e conteúdos que conectem com os alunos",
    ],
    apresentacao:
      "Essa é Bia, responsável por dar voz ao CA. Cuida da comunicação, da identidade visual e de aproximar a diretoria dos alunos através da mídia digital.",
    integrantes: [{ nome: "Beatriz Fukushigue", foto: foto("beatriz-fukushigue") }],
    demo: false,
  },
  {
    id: "produtos",
    nome: "Diretoria de Produtos",
    atribuicoes: [],
    apresentacao:
      "Esse é o time de produtos, quem pensa em ideias, cria e ajuda a fortalecer a identidade do CA. É quem transforma criatividade em algo que aproxima os alunos e movimenta a diretoria.",
    integrantes: [
      { nome: "Letícia Tiemi", foto: foto("leticia-tiemi") },
      { nome: "Sarah Toledo", foto: foto("sarah-toledo") },
      { nome: "Marcela Pontes", foto: foto("marcela-pontes") },
    ],
    demo: false,
  },
  {
    id: "eventos",
    nome: "Eventos",
    atribuicoes: [
      "Estrutura cada detalhe para que tudo aconteça da melhor forma",
      "Pensa em eventos e experiências que gerem conexão e engajamento",
    ],
    apresentacao: "Eventos ajuda a transformar ideias em encontros, experiências e integração.",
    integrantes: [
      { nome: "Isabella Pontes", foto: foto("isabella-pontes") },
      { nome: "Isabella Montans", foto: foto("isabella-montans") },
    ],
    demo: false,
  },
];

export const ligas: Liga[] = ["A", "B", "C", "D", "E", "F"].map((letra) => ({
  slug: `liga-exemplo-${letra.toLowerCase()}`,
  nome: `Liga Acadêmica de exemplo ${letra}`,
  sigla: `L${letra}`,
  area: "Área de atuação a informar",
  descricao:
    "Descrição demonstrativa. Aqui a liga apresenta sua área de atuação, seus objetivos e como os estudantes podem participar.",
  diretoria: [
    { nome: "Nome do integrante", cargo: "Presidência" },
    { nome: "Nome do integrante", cargo: "Vice-presidência" },
    { nome: "Nome do integrante", cargo: "Diretoria científica" },
  ],
  projetos: ["Projeto de exemplo"],
  eventos: ["Evento de exemplo"],
  fotos: [{ legenda: "Fotografia a adicionar" }, { legenda: "Fotografia a adicionar" }, { legenda: "Fotografia a adicionar" }],
  contato: {},
  demo: true,
}));

export const eventos: Evento[] = [
  { id: "ev-1", titulo: "Data de exemplo do calendário acadêmico", tipo: "Calendário acadêmico", data: "2026-09-01", local: "Campus Guarulhos", origem: "unisa", demo: true },
  { id: "ev-2", titulo: "Workshop de exemplo", tipo: "Workshop", data: "2026-09-12", local: "Local a definir", origem: "camusag", demo: true },
  { id: "ev-3", titulo: "Congresso de exemplo", tipo: "Congresso", data: "2026-10-03", local: "Local a definir", origem: "camusag", demo: true },
  { id: "ev-4", titulo: "Evento de exemplo", tipo: "Evento", data: "2026-10-21", local: "Local a definir", origem: "camusag", demo: true },
  { id: "ev-5", titulo: "Segunda data de exemplo do calendário", tipo: "Calendário acadêmico", data: "2026-11-16", local: "Campus Guarulhos", origem: "unisa", demo: true },
];

export const oportunidades: Oportunidade[] = [
  { id: "op-1", titulo: "Monitoria de exemplo", tipo: "Monitoria", descricao: "Descrição demonstrativa de uma vaga de monitoria.", origem: "unisa", demo: true },
  { id: "op-2", titulo: "Iniciação científica de exemplo", tipo: "Iniciação científica", descricao: "Descrição demonstrativa de uma oportunidade de pesquisa.", origem: "unisa", demo: true },
  { id: "op-3", titulo: "Informação de exemplo sobre estágios", tipo: "Estágio", descricao: "Descrição demonstrativa de orientações sobre estágio.", origem: "unisa", demo: true },
  { id: "op-4", titulo: "Oportunidade de exemplo divulgada pelo CA", tipo: "Oportunidade acadêmica", descricao: "Descrição demonstrativa de uma oportunidade divulgada pelo CAMUSAG.", origem: "camusag", demo: true },
];

export const gestoes: Gestao[] = [
  {
    id: "gestao-atual",
    ano: gestaoAtual,
    nome: `Diretoria ${gestaoAtual}`,
    presidencia: "Eduarda Gurgel",
    diretoria: diretoria.flatMap((d) => d.integrantes.map((i) => `${i.nome} – ${d.nome}`)),
    realizacoes: ["Principais realizações a registrar"],
    projetos: ["Projetos realizados a registrar"],
    eventos: ["Eventos a registrar"],
    fotos: [{ legenda: "Fotografia a adicionar" }, { legenda: "Fotografia a adicionar" }],
    demo: false,
  },
  {
    id: "gestao-anterior",
    ano: "Ano a informar",
    nome: "Gestão anterior (nome a informar)",
    presidencia: "Nome a informar",
    diretoria: ["Integrantes a informar"],
    realizacoes: ["Principais realizações a registrar"],
    projetos: ["Projetos realizados a registrar"],
    eventos: ["Eventos a registrar"],
    fotos: [{ legenda: "Fotografia a adicionar" }, { legenda: "Fotografia a adicionar" }],
    demo: true,
  },
];

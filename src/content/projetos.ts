import type { CategoriaProjeto, Projeto } from "@/types";

export const categorias: Record<CategoriaProjeto, string> = {
  "acoes-sociais": "Ações sociais",
  "campanhas-de-saude": "Campanhas de saúde",
  "eventos-academicos": "Eventos acadêmicos",
  "extensao-universitaria": "Extensão universitária",
};

// Os nomes das iniciativas são reais. Datas, locais, parceiros, resultados
// e descrições ainda não foram fornecidos: ficam como conteúdo demonstrativo.
const textoPadrao = [
  "Texto demonstrativo. A descrição completa desta iniciativa será redigida pela gestão do CAMUSAG, contando como a ação foi organizada, quem participou e qual foi o seu impacto para os estudantes e para a comunidade.",
  "Este segundo parágrafo existe apenas para representar o volume de texto esperado na página de um projeto, permitindo avaliar a leitura, o espaçamento e a hierarquia tipográfica antes da publicação do conteúdo definitivo.",
];

const galeriaPadrao = [
  { legenda: "Fotografia a adicionar" },
  { legenda: "Fotografia a adicionar" },
  { legenda: "Fotografia a adicionar" },
  { legenda: "Fotografia a adicionar" },
];

function projeto(
  slug: string,
  nome: string,
  categoria: CategoriaProjeto,
  resumo: string,
  destaque = false,
): Projeto {
  return {
    slug,
    nome,
    categoria,
    resumo,
    data: null,
    local: null,
    objetivo: "Objetivo a ser informado pela gestão do CAMUSAG.",
    descricao: textoPadrao,
    parceiros: ["Instituições parceiras a informar"],
    resultados: ["Resultados a informar após validação da gestão"],
    galeria: galeriaPadrao,
    destaque,
    demo: true,
  };
}

export const projetos: Projeto[] = [
  projeto("cada-gota-conta", "Cada Gota Conta", "campanhas-de-saude", "Campanha promovida pelo CAMUSAG. Descrição a ser informada pela gestão.", true),
  projeto("fios-de-luz", "Fios de Luz – Doação de Cabelos", "acoes-sociais", "Campanha de doação de cabelos promovida pelo CAMUSAG.", true),
  projeto("outubro-rosa", "Outubro Rosa", "campanhas-de-saude", "Ação do CAMUSAG no mês de conscientização sobre o câncer de mama.", true),
  projeto("campanhas-de-vacinacao", "Campanhas de vacinação", "campanhas-de-saude", "Participação dos estudantes em campanhas de vacinação."),
  projeto("workshops-de-sutura", "Workshops de sutura", "eventos-academicos", "Oficinas práticas de sutura para estudantes de Medicina."),
  projeto("tour-pelo-campus", "Tour pelo Campus", "eventos-academicos", "Recepção e apresentação do campus Guarulhos aos estudantes."),
  projeto("acoes-filantropicas", "Ações filantrópicas", "acoes-sociais", "Iniciativas solidárias organizadas pelo Centro Acadêmico."),
  projeto("extensao-universitaria", "Projetos de extensão universitária", "extensao-universitaria", "Projetos que levam a formação médica para além da sala de aula."),
  projeto("eventos-com-ligas", "Eventos em parceria com ligas acadêmicas", "eventos-academicos", "Eventos realizados em conjunto com as ligas acadêmicas."),
];

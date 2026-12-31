import type { LinkUtil } from "@/types";

// Dados da UNISA levantados em fontes oficiais (unisa.br, medicina.unisa.br e
// editais da universidade) em 31/12/2026. Cada bloco indica a fonte.
// O que não pôde ser confirmado está em `pendencias` e aparece como "a validar".

export const fontes = {
  sobre: "https://www.unisa.br/sobre/",
  medicina: "https://medicina.unisa.br/",
  unidades: "https://www.unisa.br/unidades/",
};

export const marcos: { ano: string; texto: string }[] = [
  { ano: "1968", texto: "Fundação das Faculdades de Santo Amaro e assinatura dos estatutos da Organização Santamarense de Educação e Cultura (OSEC), com a pedra fundamental do campus no Jardim das Imbuias." },
  { ano: "1969", texto: "Parecer favorável para a oferta do curso de Medicina." },
  { ano: "1970", texto: "Primeiros vestibulares: Filosofia, Ciências, Letras e Medicina." },
  { ano: "1976", texto: "Abertura dos cursos de Serviço Social e Odontologia." },
  { ano: "1978", texto: "Inauguração do Hospital-Escola Wladimir Arruda." },
  { ano: "1994", texto: "Reconhecimento da instituição como Universidade pelo MEC." },
  { ano: "2005", texto: "Primeira aula de educação a distância transmitida via satélite." },
  { ano: "2016", texto: "Inauguração do Unisa Research Center." },
  { ano: "2019", texto: "Recredenciamento pelo MEC com conceito 5." },
  { ano: "2023", texto: "Abertura do curso de Medicina no Campus Guarulhos – Unidade Dutra." },
];

// Números divulgados pela própria UNISA na página "Sobre".
export const numeros = [
  { valor: "+55", rotulo: "anos de história" },
  { valor: "+40 mil", rotulo: "alunos" },
  { valor: "+200", rotulo: "cursos" },
  { valor: "+450", rotulo: "polos de apoio" },
];

export const areas = [
  "Saúde",
  "Educação",
  "Gestão e Negócios",
  "Arquitetura e Engenharia",
  "Direito e Cidadania",
  "Tecnologia da Informação",
  "Comunicação e Artes",
  "Hospitalidade e Gastronomia",
];

export const modalidades = ["Presencial", "Semipresencial", "EAD", "Híbrido"];

export const unidades = [
  { nome: "Campus Interlagos", endereco: "Rua Prof. Enéas de Siqueira Neto, 340, Jardim das Imbuias, São Paulo – SP, CEP 04829-300", href: "/unisa/interlagos" },
  { nome: "Campus Guarulhos – Unidade Dutra", endereco: "Av. Anton Philips, 446, Vila Hermínia, Guarulhos – SP, CEP 07030-010", href: "/unisa/guarulhos" },
  { nome: "Campus Guarulhos – Unidade Centro", endereco: "Rua Barão de Mauá, 95A, Centro, Guarulhos – SP, CEP 07012-040" },
  { nome: "Campus Metrô Adolfo Pinheiro", endereco: "Rua Isabel Schmidt, 349, Santo Amaro, São Paulo – SP, CEP 04743-030" },
  { nome: "Campus Metrô Marechal Deodoro", endereco: "Rua Dr. Gabriel dos Santos, 30, Santa Cecília, São Paulo – SP, CEP 01231-010" },
  { nome: "Unidade Liberdade", endereco: "Rua Fagundes, 97, Liberdade, São Paulo – SP, CEP 01508-030" },
];

export interface Campus {
  slug: "guarulhos" | "interlagos";
  nome: string;
  cidade: string;
  endereco: string;
  cep: string;
  // Coordenadas aproximadas (pino do Google Maps indicado pela Biblioteca da UNISA).
  coordenadas: [number, number];
  resumo: string;
  caracteristicas: string[];
  medicina: { rotulo: string; valor: string }[];
  hospitais: string[];
  pendencias: string[];
  fonte: string;
}

export const campi: Record<Campus["slug"], Campus> = {
  guarulhos: {
    slug: "guarulhos",
    nome: "Campus Guarulhos – Unidade Dutra",
    cidade: "Guarulhos – SP",
    endereco: "Avenida Anton Philips, 446, Vila Hermínia, Guarulhos – SP",
    cep: "07030-010",
    coordenadas: [-23.49409, -46.55076],
    resumo: "A unidade onde atua o CAMUSAG. O curso de Medicina de Guarulhos começou em 2023.",
    caracteristicas: [
      "Fica às margens da Rodovia Presidente Dutra, ao lado do Internacional Shopping Guarulhos.",
      "A referência visual é a caixa-d'água com o nome da Universidade.",
      "Há uma entrada pela Av. João Cavalari, 133, Vila Hermínia.",
      "Além da Medicina, a unidade oferta cursos presenciais de saúde, engenharias, gestão, direito e outras áreas.",
    ],
    medicina: [
      { rotulo: "Início do curso", valor: "2023" },
      { rotulo: "Autorização", valor: "Portaria SERES/MEC nº 175, de 30/06/2023" },
      { rotulo: "Duração", valor: "6 anos (12 semestres)" },
      { rotulo: "Turno", valor: "Integral, presencial" },
      { rotulo: "Avaliação", valor: "Conceito 5 do MEC na autorização" },
    ],
    hospitais: [
      "Hospital e Maternidade Jesus, José e Maria (JJM)",
      "Hospital Municipal da Criança e do Adolescente",
      "Complexo Hospitalar Padre Bento de Guarulhos",
      "ADID – Associação para Desenvolvimento Integral de Down",
      "Casa de David",
      "Casas André Luiz",
    ],
    pendencias: [
      "Data de abertura do campus",
      "Estrutura própria da unidade (laboratórios, clínicas, área construída)",
      "Número de vagas anuais autorizadas para Medicina",
      "Grafia oficial do logradouro: a UNISA usa tanto “Rua” quanto “Av.” Anton Philips",
    ],
    fonte: "https://medicina.unisa.br/",
  },
  interlagos: {
    slug: "interlagos",
    nome: "Campus Interlagos",
    cidade: "São Paulo – SP",
    endereco: "Rua Prof. Enéas de Siqueira Neto, 340, Jardim das Imbuias, São Paulo – SP",
    cep: "04829-300",
    coordenadas: [-23.73031, -46.71195],
    resumo: "O campus de origem da universidade, na Zona Sul de São Paulo, onde o curso de Medicina existe desde 1970.",
    caracteristicas: [
      "Fica no Jardim das Imbuias, Zona Sul de São Paulo, onde a instituição começou em 1968.",
      "Tem ampla área verde, campo de futebol, piscina e academia.",
      "O acesso é pela Marginal Pinheiros, Av. Senador Teotônio Vilela e Av. Atlântica.",
      "Abriga o Hospital-Escola Wladimir Arruda, inaugurado em 1978.",
    ],
    medicina: [
      { rotulo: "Início do curso", valor: "1970 (Decreto Federal nº 66.321, de 16/03/1970)" },
      { rotulo: "Duração", valor: "6 anos (12 semestres)" },
      { rotulo: "Turno", valor: "Integral, presencial" },
      { rotulo: "Acreditação", valor: "SAEME/CFM" },
    ],
    hospitais: [
      "Hospital-Escola Wladimir Arruda (no próprio campus)",
      "Hospital Geral do Grajaú",
      "Hospital Geral de Pedreira",
      "Hospital Municipal de Parelheiros",
      "Hospital Estadual de Vila Alpina",
      "Hospital Municipal do Campo Limpo",
      "Hospital e Maternidade Interlagos",
      "AME Interlagos",
      "Instituto de Infectologia Emílio Ribas",
      "Instituto Dante Pazzanese de Cardiologia",
      "Instituto do Câncer Arnaldo Vieira de Carvalho",
    ],
    pendencias: [
      "Número de vagas anuais autorizadas para Medicina",
      "Dados do Hospital-Escola Wladimir Arruda (leitos e atendimentos)",
    ],
    fonte: "https://medicina.unisa.br/",
  },
};

export const pendenciasGerais = [
  "Mantenedora atual da universidade",
  "Ato e data exata do reconhecimento como Universidade em 1994",
];

export const linksUteis: LinkUtil[] = [
  { titulo: "Portal do aluno", descricao: "Notas, faltas, financeiro e serviços acadêmicos.", href: "https://portalaluno.unisa.br/login" },
  { titulo: "Calendário acadêmico", descricao: "Datas oficiais do período letivo.", href: "https://www.unisa.br/calendario-academico/" },
  { titulo: "Biblioteca", descricao: "Acervo, bases de dados e horários.", href: "https://www.unisa.br/biblioteca/" },
  { titulo: "Curso de Medicina", descricao: "Página oficial do curso na UNISA.", href: "https://medicina.unisa.br/" },
  { titulo: "Normas e documentos", descricao: "Regulamentos e normas acadêmicas.", href: "https://www.unisa.br/normas-academicas/" },
  { titulo: "Atendimento ao aluno", descricao: "Canais e horários de atendimento.", href: "https://www.unisa.br/atendimento-a-alunos-e-ex-alunos/" },
  { titulo: "Apoio ao aluno", descricao: "Serviços de apoio oferecidos pela universidade.", href: "https://www.unisa.br/apoio-ao-aluno/" },
  { titulo: "Ouvidoria da UNISA", descricao: "Canal oficial de ouvidoria da universidade.", href: "https://atendimento.unisa.br/unisa-form-ouvidoria-alunos" },
  { titulo: "Perguntas frequentes", descricao: "Dúvidas comuns respondidas pela UNISA.", href: "https://www.unisa.br/faq/" },
];

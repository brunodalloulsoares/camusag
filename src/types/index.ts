// Os tipos espelham as futuras tabelas do banco (Fase 2).
// `demo: true` marca conteúdo demonstrativo, exibido com selo na interface.

export type CategoriaProjeto =
  | "acoes-sociais"
  | "campanhas-de-saude"
  | "eventos-academicos"
  | "extensao-universitaria";

export interface Foto {
  src?: string; // ausente = espaço reservado
  legenda: string;
}

export interface Projeto {
  slug: string;
  nome: string;
  categoria: CategoriaProjeto;
  resumo: string;
  data: string | null; // ISO; null = a definir
  local: string | null;
  objetivo: string;
  descricao: string[];
  parceiros: string[];
  resultados: string[];
  capa?: string;
  galeria: Foto[];
  destaque?: boolean;
  demo: boolean;
}

export type OrigemInfo = "camusag" | "unisa";

export interface Comunicado {
  id: string;
  titulo: string;
  resumo: string;
  data: string;
  origem: OrigemInfo;
  importante?: boolean;
  demo: boolean;
}

export type TipoReuniao =
  | "Coordenação"
  | "Reitoria"
  | "Representantes institucionais"
  | "Professores"
  | "Outros setores";

export interface Ata {
  id: string;
  titulo: string;
  assunto: string;
  tipo: TipoReuniao;
  data: string;
  arquivo?: string; // PDF
  demo: boolean;
}

export type TipoDocumento =
  | "Estatuto"
  | "Edital"
  | "Comunicado"
  | "Regulamento"
  | "Documento institucional"
  | "Relatório de gestão";

export interface Documento {
  id: string;
  titulo: string;
  tipo: TipoDocumento;
  data: string;
  arquivo?: string;
  demo: boolean;
}

export interface RelatorioFinanceiro {
  id: string;
  periodo: string;
  arrecadacao: number | null;
  despesas: number | null;
  investimentos: number | null;
  arquivo?: string;
  demo: boolean;
}

export type StatusDemanda =
  | "Em análise"
  | "Em discussão"
  | "Aguardando retorno"
  | "Em andamento"
  | "Concluída";

export interface Demanda {
  id: string;
  titulo: string;
  descricao: string;
  status: StatusDemanda;
  abertaEm: string;
  atualizadaEm: string;
  setor: string;
  demo: boolean;
}

export interface Integrante {
  nome: string;
  foto?: string;
  instagram?: string;
}

/** Uma diretoria (cargo) da gestão, com seus integrantes. */
export interface Diretoria {
  id: string;
  nome: string;
  lema?: string;
  atribuicoes: string[];
  apresentacao: string;
  integrantes: Integrante[];
  demo: boolean;
}

export interface Liga {
  slug: string;
  nome: string;
  sigla: string;
  area: string;
  descricao: string;
  logo?: string;
  diretoria: { nome: string; cargo: string }[];
  projetos: string[];
  eventos: string[];
  fotos: Foto[];
  contato: { email?: string; instagram?: string };
  demo: boolean;
}

export type TipoEvento =
  | "Calendário acadêmico"
  | "Congresso"
  | "Workshop"
  | "Evento";

export interface Evento {
  id: string;
  titulo: string;
  tipo: TipoEvento;
  data: string;
  local: string;
  origem: OrigemInfo;
  demo: boolean;
}

export interface Oportunidade {
  id: string;
  titulo: string;
  tipo: "Monitoria" | "Iniciação científica" | "Estágio" | "Oportunidade acadêmica";
  descricao: string;
  origem: OrigemInfo;
  demo: boolean;
}

export interface Gestao {
  id: string;
  ano: string;
  nome: string;
  presidencia: string;
  diretoria: string[];
  realizacoes: string[];
  projetos: string[];
  eventos: string[];
  fotos: Foto[];
  relatorio?: string;
  demo: boolean;
}

export interface LinkUtil {
  titulo: string;
  descricao: string;
  href: string;
  validar?: boolean;
}

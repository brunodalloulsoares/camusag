import type { Ata, Demanda, Documento, RelatorioFinanceiro } from "@/types";

// Tudo abaixo é demonstrativo: serve para validar o layout.
// Nenhuma ata, documento, valor ou demanda aqui é real.

export const atas: Ata[] = [
  { id: "ata-1", titulo: "Ata de exemplo – reunião com a Coordenação", assunto: "Assunto a informar", tipo: "Coordenação", data: "2026-03-10", demo: true },
  { id: "ata-2", titulo: "Ata de exemplo – reunião com a Reitoria", assunto: "Assunto a informar", tipo: "Reitoria", data: "2026-04-02", demo: true },
  { id: "ata-3", titulo: "Ata de exemplo – representantes de turma", assunto: "Assunto a informar", tipo: "Representantes institucionais", data: "2026-04-22", demo: true },
  { id: "ata-4", titulo: "Ata de exemplo – reunião com professores", assunto: "Assunto a informar", tipo: "Professores", data: "2026-05-14", demo: true },
  { id: "ata-5", titulo: "Ata de exemplo – reunião com outro setor", assunto: "Assunto a informar", tipo: "Outros setores", data: "2026-06-03", demo: true },
  { id: "ata-6", titulo: "Ata de exemplo – reunião com a Coordenação", assunto: "Assunto a informar", tipo: "Coordenação", data: "2026-08-18", demo: true },
];

export const documentos: Documento[] = [
  { id: "doc-1", titulo: "Estatuto do Centro Acadêmico (a publicar)", tipo: "Estatuto", data: "2026-01-01", demo: true },
  { id: "doc-2", titulo: "Edital de exemplo", tipo: "Edital", data: "2026-02-15", demo: true },
  { id: "doc-3", titulo: "Comunicado de exemplo", tipo: "Comunicado", data: "2026-03-20", demo: true },
  { id: "doc-4", titulo: "Regulamento de exemplo", tipo: "Regulamento", data: "2026-04-05", demo: true },
  { id: "doc-5", titulo: "Documento institucional de exemplo", tipo: "Documento institucional", data: "2026-05-11", demo: true },
  { id: "doc-6", titulo: "Relatório de gestão de exemplo", tipo: "Relatório de gestão", data: "2026-07-01", demo: true },
];

export const relatoriosFinanceiros: RelatorioFinanceiro[] = [
  { id: "fin-1", periodo: "1º semestre (exemplo)", arrecadacao: null, despesas: null, investimentos: null, demo: true },
  { id: "fin-2", periodo: "2º semestre (exemplo)", arrecadacao: null, despesas: null, investimentos: null, demo: true },
];

export const demandas: Demanda[] = [
  { id: "dem-1", titulo: "Demanda de exemplo 1", descricao: "Descrição demonstrativa de uma demanda encaminhada pelos estudantes.", status: "Em análise", abertaEm: "2026-08-04", atualizadaEm: "2026-08-10", setor: "Setor a informar", demo: true },
  { id: "dem-2", titulo: "Demanda de exemplo 2", descricao: "Descrição demonstrativa de uma demanda encaminhada pelos estudantes.", status: "Em discussão", abertaEm: "2026-06-12", atualizadaEm: "2026-08-01", setor: "Setor a informar", demo: true },
  { id: "dem-3", titulo: "Demanda de exemplo 3", descricao: "Descrição demonstrativa de uma demanda encaminhada pelos estudantes.", status: "Aguardando retorno", abertaEm: "2026-05-20", atualizadaEm: "2026-07-15", setor: "Setor a informar", demo: true },
  { id: "dem-4", titulo: "Demanda de exemplo 4", descricao: "Descrição demonstrativa de uma demanda encaminhada pelos estudantes.", status: "Em andamento", abertaEm: "2026-04-08", atualizadaEm: "2026-07-30", setor: "Setor a informar", demo: true },
  { id: "dem-5", titulo: "Demanda de exemplo 5", descricao: "Descrição demonstrativa de uma demanda encaminhada pelos estudantes.", status: "Concluída", abertaEm: "2026-03-02", atualizadaEm: "2026-05-19", setor: "Setor a informar", demo: true },
  { id: "dem-6", titulo: "Demanda de exemplo 6", descricao: "Descrição demonstrativa de uma demanda encaminhada pelos estudantes.", status: "Em andamento", abertaEm: "2026-05-05", atualizadaEm: "2026-08-12", setor: "Setor a informar", demo: true },
];

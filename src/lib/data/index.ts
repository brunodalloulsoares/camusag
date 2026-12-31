// Camada de acesso a dados.
// Na Fase 1 lê de src/content. Na Fase 2, apenas o corpo destas funções
// muda para consultas ao Supabase; as páginas não precisam ser alteradas.

import { projetos } from "@/content/projetos";
import { atas, demandas, documentos, relatoriosFinanceiros } from "@/content/transparencia";
import { comunicados, diretoria, eventos, gestoes, ligas, oportunidades } from "@/content/institucional";

const porDataDesc = <T extends { data: string }>(a: T, b: T) => b.data.localeCompare(a.data);
const porDataAsc = <T extends { data: string }>(a: T, b: T) => a.data.localeCompare(b.data);

export async function getProjetos() {
  return projetos;
}
export async function getProjetosDestaque() {
  return projetos.filter((p) => p.destaque);
}
export async function getProjeto(slug: string) {
  return projetos.find((p) => p.slug === slug) ?? null;
}

export async function getComunicados() {
  return [...comunicados].sort(porDataDesc);
}

export async function getAtas() {
  return [...atas].sort(porDataDesc);
}
export async function getDocumentos() {
  return [...documentos].sort(porDataDesc);
}
export async function getRelatoriosFinanceiros() {
  return relatoriosFinanceiros;
}
export async function getDemandas() {
  return demandas;
}

export async function getDiretoria() {
  return diretoria;
}

export async function getLigas() {
  return ligas;
}
export async function getLiga(slug: string) {
  return ligas.find((l) => l.slug === slug) ?? null;
}

export async function getEventos() {
  return [...eventos].sort(porDataAsc);
}
export async function getOportunidades() {
  return oportunidades;
}

export async function getGestoes() {
  return gestoes;
}

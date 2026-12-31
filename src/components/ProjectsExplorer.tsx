"use client";

import { useState } from "react";
import type { CategoriaProjeto, Projeto } from "@/types";
import { categorias } from "@/content/projetos";
import { ProjectCard } from "@/components/blocks";

type Filtro = CategoriaProjeto | "todos";

export function ProjectsExplorer({ projetos }: { projetos: Projeto[] }) {
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const opcoes: [Filtro, string][] = [["todos", "Todos"], ...(Object.entries(categorias) as [CategoriaProjeto, string][])];
  const visiveis = filtro === "todos" ? projetos : projetos.filter((p) => p.categoria === filtro);

  return (
    <>
      <div role="group" aria-label="Filtrar por categoria" className="rail -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:mb-10 sm:flex-wrap sm:px-0">
        {opcoes.map(([valor, rotulo]) => (
          <button
            key={valor}
            type="button"
            aria-pressed={filtro === valor}
            onClick={() => setFiltro(valor)}
            className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors sm:min-h-0 ${
              filtro === valor ? "bg-brand-800 text-white" : "border border-line bg-white text-ink hover:border-brand-300 hover:bg-brand-50"
            }`}
          >
            {rotulo}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {visiveis.length} {visiveis.length === 1 ? "projeto exibido" : "projetos exibidos"}
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visiveis.map((p) => (
          <ProjectCard key={p.slug} projeto={p} />
        ))}
      </div>
    </>
  );
}

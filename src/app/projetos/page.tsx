import type { Metadata } from "next";
import { getProjetos } from "@/lib/data";
import { DemoNotice, PageHero, Section } from "@/components/ui";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projetos e Ações",
  description: "Campanhas, eventos acadêmicos, ações sociais e projetos de extensão realizados pelo CAMUSAG.",
};

export default async function ProjetosPage() {
  const projetos = await getProjetos();
  return (
    <>
      <PageHero
        titulo="Nossos projetos e ações"
        texto="Campanhas de saúde, ações sociais, eventos acadêmicos e projetos de extensão realizados pelo CAMUSAG."
        trilha={[{ titulo: "Projetos e Ações" }]}
      />
      <Section>
        <DemoNotice>
          Os nomes das iniciativas são reais. Datas, fotografias, parceiros e resultados ainda serão fornecidos pela gestão e
          aparecem como conteúdo demonstrativo.
        </DemoNotice>
        <ProjectsExplorer projetos={projetos} />
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { getLigas } from "@/lib/data";
import { DemoNotice, PageHero, Section } from "@/components/ui";
import { LigaCard } from "@/components/blocks";

export const metadata: Metadata = { title: "Ligas Acadêmicas", description: "Ligas acadêmicas da Faculdade de Medicina da UNISA Guarulhos." };

export default async function LigasPage() {
  const ligas = await getLigas();
  return (
    <>
      <PageHero
        titulo="Ligas acadêmicas"
        texto="As ligas reúnem estudantes de Medicina em torno de uma área, com aulas, projetos, eventos e atividades práticas."
        trilha={[{ titulo: "Ligas Acadêmicas" }]}
      />
      <Section>
        <DemoNotice>As ligas abaixo são fictícias e servem apenas para mostrar o formato. As ligas reais do campus serão cadastradas pela gestão.</DemoNotice>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ligas.map((l) => (
            <LigaCard key={l.slug} liga={l} />
          ))}
        </div>
      </Section>
    </>
  );
}

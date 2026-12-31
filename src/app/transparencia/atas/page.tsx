import type { Metadata } from "next";
import { getAtas } from "@/lib/data";
import { DemoNotice, PageHero, Section } from "@/components/ui";
import { DocumentRow } from "@/components/blocks";

export const metadata: Metadata = { title: "Atas de reuniões", description: "Atas das reuniões do CAMUSAG com a coordenação, a reitoria, professores e outros setores." };

export default async function AtasPage() {
  const atas = await getAtas();
  const anos = [...new Set(atas.map((a) => a.data.slice(0, 4)))];
  return (
    <>
      <PageHero
        titulo="Atas de reuniões"
        texto="Registros das reuniões com a coordenação, a reitoria, representantes institucionais, professores e outros setores da universidade."
        trilha={[{ titulo: "Transparência", href: "/transparencia" }, { titulo: "Atas" }]}
      />
      <Section tom="branco">
        <DemoNotice />
        {anos.map((ano) => (
          <div key={ano} className="mb-10">
            <h2 className="border-b border-brand-200 pb-3 text-2xl font-medium text-brand-900">{ano}</h2>
            <ul className="divide-y divide-line">
              {atas
                .filter((a) => a.data.startsWith(ano))
                .map((a) => (
                  <DocumentRow key={a.id} titulo={a.titulo} meta={[a.tipo, a.assunto]} data={a.data} arquivo={a.arquivo} demo={a.demo} />
                ))}
            </ul>
          </div>
        ))}
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { getDocumentos } from "@/lib/data";
import { DemoNotice, PageHero, Section } from "@/components/ui";
import { DocumentRow } from "@/components/blocks";

export const metadata: Metadata = { title: "Documentos oficiais", description: "Estatuto, editais, comunicados, regulamentos e relatórios de gestão do CAMUSAG." };

export default async function DocumentosPage() {
  const documentos = await getDocumentos();
  return (
    <>
      <PageHero
        titulo="Documentos oficiais"
        texto="Estatuto, editais, comunicados, regulamentos, documentos institucionais e relatórios de gestão."
        trilha={[{ titulo: "Transparência", href: "/transparencia" }, { titulo: "Documentos" }]}
      />
      <Section tom="branco">
        <DemoNotice />
        <ul className="divide-y divide-line">
          {documentos.map((d) => (
            <DocumentRow key={d.id} titulo={d.titulo} meta={[d.tipo]} data={d.data} arquivo={d.arquivo} demo={d.demo} />
          ))}
        </ul>
      </Section>
    </>
  );
}

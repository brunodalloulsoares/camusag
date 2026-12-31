import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, ListChecks, PiggyBank, Scale } from "lucide-react";
import { PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Transparência e Documentos",
  description: "Atas de reuniões, documentos oficiais, prestação de contas e acompanhamento de demandas do CAMUSAG.",
};

const areas = [
  { icone: FileText, titulo: "Atas de reuniões", texto: "Reuniões com coordenação, reitoria, representantes, professores e outros setores, organizadas por data, assunto e tipo.", href: "/transparencia/atas" },
  { icone: Scale, titulo: "Documentos oficiais", texto: "Estatuto, editais, comunicados, regulamentos, documentos institucionais e relatórios de gestão.", href: "/transparencia/documentos" },
  { icone: PiggyBank, titulo: "Prestação de contas", texto: "Relatórios financeiros com arrecadações, despesas e investimentos do Centro Acadêmico.", href: "/transparencia/prestacao-de-contas" },
  { icone: ListChecks, titulo: "Acompanhamento de demandas", texto: "Painel com as demandas dos estudantes e o andamento de cada uma.", href: "/transparencia/demandas" },
];

export default function TransparenciaPage() {
  return (
    <>
      <PageHero
        titulo="Transparência e documentos"
        texto="O que o CAMUSAG discute, decide, arrecada e encaminha fica registrado aqui, aberto a todos os estudantes."
        trilha={[{ titulo: "Transparência" }]}
      />
      <Section>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {areas.map(({ icone: Icone, titulo, texto, href }) => (
            <li key={href}>
              <Link href={href} className="group flex h-full gap-5 rounded-2xl border border-line bg-white p-7 transition-shadow hover:shadow-lg hover:shadow-brand-950/10">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-800 text-white">
                  <Icone className="size-6" aria-hidden />
                </span>
                <div>
                  <h2 className="text-2xl font-medium text-brand-900 group-hover:text-brand-700">{titulo}</h2>
                  <p className="mt-2 leading-relaxed text-muted">{texto}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                    Acessar <ArrowRight className="size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

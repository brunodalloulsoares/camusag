import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { getComunicados, getEventos, getOportunidades } from "@/lib/data";
import { linksUteis } from "@/content/unisa";
import { Badge, Card, DemoNotice, DemoTag, OrigemTag, PageHero, Section, SectionHeading } from "@/components/ui";
import { ComunicadoItem, EventoItem } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Vida Acadêmica",
  description: "Calendário, eventos, oportunidades, monitorias, iniciação científica, estágios e links úteis para estudantes de Medicina da UNISA Guarulhos.",
};

export default async function VidaAcademicaPage() {
  const [eventos, oportunidades, comunicados] = await Promise.all([getEventos(), getOportunidades(), getComunicados()]);
  return (
    <>
      <PageHero
        titulo="Vida acadêmica"
        texto="Calendário, eventos, oportunidades e links úteis reunidos em um só lugar."
        trilha={[{ titulo: "Vida Acadêmica" }]}
      />

      <Section tom="branco">
        <div className="mb-10 flex flex-col gap-3 rounded-xl border border-line bg-paper p-5 text-sm sm:flex-row sm:items-center sm:gap-8">
          <span className="font-semibold text-brand-900">Como ler esta página:</span>
          <span className="flex items-center gap-2"><OrigemTag origem="unisa" /> informação oficial da universidade</span>
          <span className="flex items-center gap-2"><OrigemTag origem="camusag" /> divulgação do Centro Acadêmico</span>
        </div>
        <DemoNotice />
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading sobretitulo="Agenda" titulo="Calendário e eventos" />
            <ul className="-mt-6 divide-y divide-line">
              {eventos.map((e) => (
                <EventoItem key={e.id} evento={e} />
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading sobretitulo="Avisos" titulo="Comunicados importantes" />
            <div className="-mt-9">
              {comunicados.map((c) => (
                <ComunicadoItem key={c.id} comunicado={c} />
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading sobretitulo="Oportunidades" titulo="Monitorias, pesquisa e estágios" texto="Vagas e orientações para quem quer ir além da grade curricular." />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {oportunidades.map((o) => (
            <Card key={o.id} className="flex flex-col">
              <div className="mb-3 flex flex-wrap gap-2">
                <OrigemTag origem={o.origem} />
                {o.demo && <DemoTag />}
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{o.tipo}</p>
              <h3 className="mt-1 text-lg font-medium text-brand-900">{o.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{o.descricao}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tom="lavanda">
        <SectionHeading sobretitulo="Links úteis" titulo="Canais oficiais da universidade" texto="Estes links levam a páginas mantidas pela UNISA, fora deste site." />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {linksUteis.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="group flex h-full items-start justify-between gap-4 rounded-xl bg-white p-5 hover:ring-1 hover:ring-brand-300">
                <span>
                  <span className="block font-medium text-brand-900 group-hover:text-brand-700">{l.titulo}</span>
                  <span className="mt-1 block text-sm text-muted">{l.descricao}</span>
                  {l.validar && <Badge className="mt-2 bg-amber-50 text-amber-900">Link a validar</Badge>}
                </span>
                <ExternalLink className="mt-1 size-4 shrink-0 text-brand-500" aria-hidden />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

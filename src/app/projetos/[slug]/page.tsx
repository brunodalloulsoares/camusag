import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, Handshake, MapPin, Target } from "lucide-react";
import { getProjeto, getProjetos } from "@/lib/data";
import { categorias } from "@/content/projetos";
import { formatarData } from "@/lib/format";
import { Badge, DemoTag, PageHero, Photo, Prose, Section, TextLink } from "@/components/ui";
import { ProjectCard } from "@/components/blocks";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjetos()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projeto = await getProjeto((await params).slug);
  return projeto ? { title: projeto.nome, description: projeto.resumo } : {};
}

export default async function ProjetoPage({ params }: Props) {
  const projeto = await getProjeto((await params).slug);
  if (!projeto) notFound();
  const outros = (await getProjetos()).filter((p) => p.slug !== projeto.slug).slice(0, 3);

  const ficha = [
    { icone: CalendarDays, rotulo: "Data", valor: formatarData(projeto.data) },
    { icone: MapPin, rotulo: "Local", valor: projeto.local ?? "Local a definir" },
    { icone: Target, rotulo: "Objetivo", valor: projeto.objetivo },
    { icone: Handshake, rotulo: "Participantes e parceiros", valor: projeto.parceiros.join(", ") },
  ];

  return (
    <>
      <PageHero titulo={projeto.nome} texto={projeto.resumo} trilha={[{ titulo: "Projetos e Ações", href: "/projetos" }, { titulo: projeto.nome }]}>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge className="bg-white/15 text-white">{categorias[projeto.categoria]}</Badge>
          {projeto.demo && <DemoTag className="border-white/50 text-white" />}
        </div>
      </PageHero>

      <Section tom="branco">
        <Photo src={projeto.capa} legenda={`Fotografia de capa – ${projeto.nome}`} proporcao="aspect-[16/10] sm:aspect-[21/9]" className="rounded-2xl shadow-xl sm:-mt-32" prioridade />
        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div>
            <h2 className="mb-5 text-2xl font-medium text-brand-900">Sobre a iniciativa</h2>
            <Prose>
              {projeto.descricao.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Prose>
            <h2 className="mb-4 mt-12 text-2xl font-medium text-brand-900">Resultados alcançados</h2>
            <ul className="space-y-2">
              {projeto.resultados.map((r) => (
                <li key={r} className="flex gap-3 text-ink/85">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-2xl bg-brand-50 p-7">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Ficha da ação</h2>
            <dl className="mt-5 space-y-5">
              {ficha.map(({ icone: Icone, rotulo, valor }) => (
                <div key={rotulo} className="flex gap-3">
                  <Icone className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden />
                  <div>
                    <dt className="text-xs font-semibold text-muted">{rotulo}</dt>
                    <dd className="text-sm text-brand-900">{valor}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Section>

      <Section>
        <h2 className="mb-8 text-3xl font-medium text-brand-900">Galeria de fotografias</h2>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {projeto.galeria.map((f, i) => (
            <li key={i}>
              <Photo src={f.src} legenda={f.legenda} proporcao="aspect-square" className="rounded-xl" />
            </li>
          ))}
        </ul>
      </Section>

      <Section tom="branco">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-medium text-brand-900">Outras iniciativas</h2>
          <TextLink href="/projetos">Ver todas</TextLink>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {outros.map((p) => (
            <ProjectCard key={p.slug} projeto={p} />
          ))}
        </div>
      </Section>
    </>
  );
}

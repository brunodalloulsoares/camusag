import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AtSign, Mail } from "lucide-react";
import { getLiga, getLigas } from "@/lib/data";
import { Card, DemoTag, PageHero, Photo, Prose, Section } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getLigas()).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const liga = await getLiga((await params).slug);
  return liga ? { title: liga.nome, description: liga.descricao } : {};
}

export default async function LigaPage({ params }: Props) {
  const liga = await getLiga((await params).slug);
  if (!liga) notFound();

  return (
    <>
      <PageHero titulo={liga.nome} texto={liga.area} trilha={[{ titulo: "Ligas Acadêmicas", href: "/ligas" }, { titulo: liga.nome }]}>
        {liga.demo && <DemoTag className="mt-6 border-white/50 text-white" />}
      </PageHero>

      <Section tom="branco">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="mb-5 text-2xl font-medium text-brand-900">Sobre a liga</h2>
            <Prose>
              <p>{liga.descricao}</p>
            </Prose>

            <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h2 className="mb-4 text-2xl font-medium text-brand-900">Projetos realizados</h2>
                <ul className="space-y-2 text-ink/85">
                  {liga.projetos.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="mb-4 text-2xl font-medium text-brand-900">Eventos</h2>
                <ul className="space-y-2 text-ink/85">
                  {liga.eventos.map((e) => (
                    <li key={e} className="flex gap-3">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="space-y-5">
            <Card>
              <div className="flex items-center gap-4">
                <span className="flex size-16 items-center justify-center rounded-full border border-dashed border-brand-300 bg-brand-50 text-center text-[10px] text-brand-600">
                  logotipo
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Área de atuação</p>
                  <p className="text-sm text-brand-900">{liga.area}</p>
                </div>
              </div>
            </Card>
            <Card>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Diretoria</h2>
              <ul className="mt-4 space-y-3">
                {liga.diretoria.map((d, i) => (
                  <li key={i}>
                    <p className="text-sm font-medium text-brand-900">{d.nome}</p>
                    <p className="text-xs text-muted">{d.cargo}</p>
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Contato</h2>
              <ul className="mt-4 space-y-2 text-sm text-ink/85">
                <li className="flex items-center gap-2">
                  <Mail className="size-4 text-brand-600" aria-hidden /> {liga.contato.email ?? "E-mail a informar"}
                </li>
                <li className="flex items-center gap-2">
                  <AtSign className="size-4 text-brand-600" aria-hidden /> {liga.contato.instagram ?? "Instagram a informar"}
                </li>
              </ul>
            </Card>
          </aside>
        </div>
      </Section>

      <Section>
        <h2 className="mb-8 text-3xl font-medium text-brand-900">Fotografias</h2>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {liga.fotos.map((f, i) => (
            <li key={i}>
              <Photo src={f.src} legenda={f.legenda} className="rounded-xl" />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

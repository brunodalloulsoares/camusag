import type { Metadata } from "next";
import { getGestoes } from "@/lib/data";
import { DemoNotice, DemoTag, PageHero, Photo, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Nossa História",
  description: "Memória institucional do CAMUSAG: diretorias, projetos, eventos e conquistas de cada gestão.",
};

function Lista({ titulo, itens }: { titulo: string; itens: string[] }) {
  return (
    <div>
      <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">{titulo}</h3>
      <ul className="mt-3 space-y-1.5 text-sm text-ink/85">
        {itens.map((i) => (
          <li key={i} className="flex gap-2.5">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function NossaHistoriaPage() {
  const gestoes = await getGestoes();
  return (
    <>
      <PageHero
        titulo="Nossa história"
        texto="O arquivo permanente do CAMUSAG: o que cada gestão construiu, registrado para as próximas."
        trilha={[{ titulo: "O CAMUSAG", href: "/camusag" }, { titulo: "Nossa História" }]}
      />
      <Section tom="branco">
        <DemoNotice>A linha do tempo abaixo mostra o formato do registro. As gestões reais, com nomes e realizações, serão cadastradas pela diretoria.</DemoNotice>
        <ol className="relative space-y-12 border-l-2 border-brand-200 pl-8 sm:pl-12">
          {gestoes.map((g) => (
            <li key={g.id} className="relative">
              <span className="absolute -left-[41px] top-1.5 size-4 rounded-full border-4 border-white bg-brand-600 ring-2 ring-brand-200 sm:-left-[57px]" aria-hidden />
              <p className="text-sm font-semibold text-brand-600">{g.ano}</p>
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <h2 className="text-3xl font-medium text-brand-900">{g.nome}</h2>
                {g.demo && <DemoTag />}
              </div>
              <p className="mt-2 text-muted">Presidência: {g.presidencia}</p>
              <div className="mt-6 grid grid-cols-1 gap-8 rounded-2xl border border-line bg-paper p-6 sm:grid-cols-2 lg:grid-cols-4">
                <Lista titulo="Diretoria" itens={g.diretoria} />
                <Lista titulo="Principais realizações" itens={g.realizacoes} />
                <Lista titulo="Projetos" itens={g.projetos} />
                <Lista titulo="Eventos" itens={g.eventos} />
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {g.fotos.map((f, i) => (
                  <li key={i}>
                    <Photo src={f.src} legenda={f.legenda} className="rounded-xl" />
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">{g.relatorio ? <a href={g.relatorio} className="font-semibold text-brand-700 hover:underline">Baixar relatório de gestão (PDF)</a> : "Relatório de gestão a publicar."}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}

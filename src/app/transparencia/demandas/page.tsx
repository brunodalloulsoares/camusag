import type { Metadata } from "next";
import type { StatusDemanda } from "@/types";
import { getDemandas } from "@/lib/data";
import { formatarData } from "@/lib/format";
import { ButtonLink, DemoNotice, DemoTag, PageHero, Section, StatusPill } from "@/components/ui";

export const metadata: Metadata = { title: "Acompanhamento de demandas", description: "Painel com as demandas dos estudantes de Medicina e o andamento de cada uma." };

const ordem: StatusDemanda[] = ["Em análise", "Em discussão", "Aguardando retorno", "Em andamento", "Concluída"];

export default async function DemandasPage() {
  const demandas = await getDemandas();
  return (
    <>
      <PageHero
        titulo="Acompanhamento de demandas"
        texto="Cada demanda encaminhada pelos estudantes é registrada e acompanhada até a sua conclusão."
        trilha={[{ titulo: "Transparência", href: "/transparencia" }, { titulo: "Demandas" }]}
      />
      <Section tom="branco">
        <DemoNotice />
        <dl className="mb-12 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {ordem.map((s) => (
            <div key={s} className="rounded-xl border border-line bg-paper p-4">
              <dd className="font-serif text-3xl text-brand-900">{demandas.filter((d) => d.status === s).length}</dd>
              <dt className="mt-1 text-xs font-medium text-muted">{s}</dt>
            </div>
          ))}
        </dl>
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {demandas.map((d) => (
            <li key={d.id} className="rounded-xl border border-line bg-white p-6">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <StatusPill status={d.status} />
                {d.demo && <DemoTag />}
              </div>
              <h2 className="text-xl font-medium text-brand-900">{d.titulo}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d.descricao}</p>
              <ol className="mt-5 flex gap-1" aria-label={`Etapa atual: ${d.status}`}>
                {ordem.map((s, i) => (
                  <li key={s} className={`h-1.5 flex-1 rounded-full ${i <= ordem.indexOf(d.status) ? "bg-brand-600" : "bg-brand-100"}`} />
                ))}
              </ol>
              <dl className="mt-4 grid grid-cols-3 gap-3 text-xs">
                <div>
                  <dt className="text-muted">Aberta em</dt>
                  <dd className="font-medium text-ink">{formatarData(d.abertaEm)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Atualizada em</dt>
                  <dd className="font-medium text-ink">{formatarData(d.atualizadaEm)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Encaminhada a</dt>
                  <dd className="font-medium text-ink">{d.setor}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl bg-brand-50 p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg text-brand-900">Tem uma demanda que ainda não está aqui?</p>
          <ButtonLink href="/ouvidoria">Enviar pela ouvidoria</ButtonLink>
        </div>
      </Section>
    </>
  );
}

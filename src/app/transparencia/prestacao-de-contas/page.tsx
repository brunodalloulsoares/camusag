import type { Metadata } from "next";
import { getRelatoriosFinanceiros } from "@/lib/data";
import { formatarMoeda } from "@/lib/format";
import { DemoNotice, DemoTag, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = { title: "Prestação de contas", description: "Relatórios financeiros, arrecadações, despesas e investimentos do CAMUSAG." };

export default async function PrestacaoPage() {
  const relatorios = await getRelatoriosFinanceiros();
  return (
    <>
      <PageHero
        titulo="Prestação de contas"
        texto="Relatórios financeiros do Centro Acadêmico: quanto foi arrecadado, onde foi gasto e o que foi investido."
        trilha={[{ titulo: "Transparência", href: "/transparencia" }, { titulo: "Prestação de contas" }]}
      />
      <Section tom="branco">
        <DemoNotice>Nenhum valor foi publicado ainda. A tabela abaixo mostra apenas o formato em que os relatórios serão apresentados.</DemoNotice>
        {/* Celular: um cartão por período, sem rolagem lateral */}
        <ul className="space-y-4 md:hidden">
          {relatorios.map((r) => (
            <li key={r.id} className="rounded-xl border border-line p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-sans text-base font-semibold text-brand-900">{r.periodo}</h2>
                {r.demo && <DemoTag />}
              </div>
              <dl className="mt-4 divide-y divide-line text-sm">
                {[
                  ["Arrecadação", r.arrecadacao],
                  ["Despesas", r.despesas],
                  ["Investimentos", r.investimentos],
                ].map(([rotulo, valor]) => (
                  <div key={rotulo as string} className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-muted">{rotulo}</dt>
                    <dd className="font-medium tabular-nums text-brand-900">{formatarMoeda(valor as number | null)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-muted">
                {r.arquivo ? <a href={r.arquivo} className="font-semibold text-brand-700 hover:underline">Baixar PDF</a> : "PDF a publicar"}
              </p>
            </li>
          ))}
        </ul>
        <div className="hidden overflow-x-auto rounded-xl border border-line md:block">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-brand-50 text-xs uppercase tracking-wider text-brand-800">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Período</th>
                <th scope="col" className="px-5 py-4 text-right font-semibold">Arrecadação</th>
                <th scope="col" className="px-5 py-4 text-right font-semibold">Despesas</th>
                <th scope="col" className="px-5 py-4 text-right font-semibold">Investimentos</th>
                <th scope="col" className="px-5 py-4 font-semibold">Relatório</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {relatorios.map((r) => (
                <tr key={r.id}>
                  <th scope="row" className="px-5 py-4 font-medium text-brand-900">
                    {r.periodo} {r.demo && <DemoTag className="ml-2" />}
                  </th>
                  <td className="px-5 py-4 text-right tabular-nums text-muted">{formatarMoeda(r.arrecadacao)}</td>
                  <td className="px-5 py-4 text-right tabular-nums text-muted">{formatarMoeda(r.despesas)}</td>
                  <td className="px-5 py-4 text-right tabular-nums text-muted">{formatarMoeda(r.investimentos)}</td>
                  <td className="px-5 py-4 text-muted">{r.arquivo ? <a href={r.arquivo} className="font-semibold text-brand-700 hover:underline">Baixar PDF</a> : "PDF a publicar"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}

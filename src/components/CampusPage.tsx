import { ExternalLink, MapPin } from "lucide-react";
import type { Campus } from "@/content/unisa";
import { AValidar, ButtonLink, PageHero, Photo, Section, SectionHeading } from "@/components/ui";
import { CampusMap } from "@/components/CampusMap";

export function CampusPage({ campus, outro }: { campus: Campus; outro: Campus }) {
  const ponto = [{ nome: campus.nome, endereco: campus.endereco, coordenadas: campus.coordenadas, destaque: true }];
  return (
    <>
      <PageHero titulo={campus.nome} texto={campus.resumo} trilha={[{ titulo: "A UNISA", href: "/unisa" }, { titulo: campus.nome }]}>
        <p className="mt-6 flex items-start gap-2 text-brand-100">
          <MapPin className="mt-1 size-4 shrink-0" aria-hidden />
          {campus.endereco} · CEP {campus.cep}
        </p>
      </PageHero>

      <Section tom="branco">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="mb-6 text-3xl font-medium text-brand-900">Sobre o campus</h2>
            <ul className="space-y-4">
              {campus.caracteristicas.map((c) => (
                <li key={c} className="flex gap-3 text-[17px] leading-relaxed text-ink/85">
                  <span className="mt-3 size-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <Photo legenda={`Fotografia do ${campus.nome} a adicionar`} className="rounded-2xl" />
        </div>
      </Section>

      <Section>
        <SectionHeading sobretitulo="Faculdade de Medicina" titulo={`Medicina em ${campus.slug === "guarulhos" ? "Guarulhos" : "Interlagos"}`} />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <dl className="divide-y divide-line rounded-2xl border border-line bg-white px-6">
            {campus.medicina.map((m) => (
              <div key={m.rotulo} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-sm font-semibold text-muted">{m.rotulo}</dt>
                <dd className="text-brand-900">{m.valor}</dd>
              </div>
            ))}
          </dl>
          <div>
            <h3 className="text-xl font-medium text-brand-900">Hospitais e instituições conveniadas</h3>
            <p className="mt-2 text-sm text-muted">Conforme a lista divulgada pela UNISA para esta cidade.</p>
            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {campus.hospitais.map((h) => (
                <li key={h} className="rounded-lg bg-white px-4 py-3 text-sm text-ink/85 ring-1 ring-line">{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tom="branco">
        <SectionHeading sobretitulo="Localização" titulo="Como chegar" texto={`${campus.endereco} · CEP ${campus.cep}`} />
        <CampusMap pontos={ponto} />
        <p className="mt-3 text-xs text-muted">A posição do marcador é aproximada.</p>
      </Section>

      <Section tom="lavanda">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium text-brand-900">Informações a validar</h2>
            <p className="mt-2 text-sm text-muted">Itens que não foram confirmados em fonte oficial e precisam de conferência antes da publicação.</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {campus.pendencias.map((p) => (
                <li key={p}>
                  <AValidar>{p}</AValidar>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-4">
            <h2 className="text-2xl font-medium text-brand-900">Fonte</h2>
            <p className="text-sm leading-relaxed text-muted">
              As informações desta página foram consultadas no site oficial da UNISA em dezembro de 2026. Para dados
              atualizados, consulte a universidade.
            </p>
            <a href={campus.fonte} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
              Site oficial da Medicina UNISA <ExternalLink className="size-4" aria-hidden />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
            <ButtonLink href={`/unisa/${outro.slug}`} variante="contorno">Ver o {outro.nome}</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}

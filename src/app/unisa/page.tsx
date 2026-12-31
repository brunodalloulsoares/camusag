import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { areas, campi, fontes, marcos, modalidades, numeros, pendenciasGerais, unidades } from "@/content/unisa";
import { AValidar, Badge, PageHero, Prose, Section, SectionHeading } from "@/components/ui";
import { CampusMap } from "@/components/CampusMap";

export const metadata: Metadata = {
  title: "Conheça a UNISA",
  description: "História, informações gerais, unidades e a Faculdade de Medicina da Universidade Santo Amaro, nos campi Guarulhos e Interlagos.",
};

const pontos = [
  { nome: campi.guarulhos.nome, endereco: campi.guarulhos.endereco, coordenadas: campi.guarulhos.coordenadas, destaque: true },
  { nome: campi.interlagos.nome, endereco: campi.interlagos.endereco, coordenadas: campi.interlagos.coordenadas },
];

export default function UnisaPage() {
  return (
    <>
      <PageHero
        titulo="Conheça a UNISA"
        texto="A Universidade Santo Amaro, instituição em que o CAMUSAG representa os estudantes de Medicina do campus Guarulhos."
        trilha={[{ titulo: "A UNISA" }]}
      />

      <Section tom="branco">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="mb-6 text-3xl font-medium text-brand-900">A universidade</h2>
            <Prose>
              <p>
                A história da UNISA começa em 1968, com a fundação das Faculdades de Santo Amaro, na Zona Sul de São
                Paulo. Os primeiros vestibulares aconteceram em 1970, já com o curso de Medicina, e em 1994 a
                instituição foi reconhecida como Universidade pelo MEC.
              </p>
              <p>
                Hoje a UNISA informa ter unidades presenciais no Estado de São Paulo e polos de apoio para cursos a
                distância e semipresenciais, com graduação, pós-graduação, mestrado, doutorado e residência.
              </p>
            </Prose>
            <div className="mt-6 flex flex-wrap gap-2">
              {modalidades.map((m) => (
                <Badge key={m}>{m}</Badge>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4 self-start">
            {numeros.map((n) => (
              <div key={n.rotulo} className="rounded-xl bg-brand-50 p-5">
                <dd className="font-serif text-4xl text-brand-800">{n.valor}</dd>
                <dt className="mt-1 text-sm text-muted">{n.rotulo}</dt>
              </div>
            ))}
            <p className="col-span-2 text-xs text-muted">Números divulgados pela UNISA em sua página institucional.</p>
          </dl>
        </div>
      </Section>

      <Section>
        <SectionHeading sobretitulo="Trajetória" titulo="Marcos da história institucional" />
        <ol className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
          {marcos.map((m) => (
            <li key={m.ano} className="flex gap-5 border-t border-line pt-5">
              <span className="w-16 shrink-0 font-serif text-2xl text-brand-600">{m.ano}</span>
              <p className="leading-relaxed text-ink/85">{m.texto}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tom="lavanda">
        <SectionHeading
          sobretitulo="Faculdade de Medicina"
          titulo="Dois campi, dois cursos"
          texto="A Medicina da UNISA é oferecida em Guarulhos e em Interlagos. Cada campus tem endereço, histórico e rede de hospitais próprios."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[campi.guarulhos, campi.interlagos].map((c) => (
            <Link key={c.slug} href={`/unisa/${c.slug}`} className="group flex flex-col rounded-2xl bg-white p-8 transition-shadow hover:shadow-lg hover:shadow-brand-950/10">
              {c.slug === "guarulhos" && <Badge className="mb-4 self-start bg-brand-800 text-white">Onde atua o CAMUSAG</Badge>}
              <h3 className="text-2xl font-medium text-brand-900 group-hover:text-brand-700">{c.nome}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{c.resumo}</p>
              <p className="mt-5 flex items-start gap-2 text-sm text-ink/80">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                {c.endereco}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                Conhecer o campus <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tom="branco">
        <SectionHeading sobretitulo="Localização" titulo="Mapa dos campi de Medicina" texto="Clique nos marcadores para ver o endereço de cada campus." />
        <CampusMap pontos={pontos} />
        <p className="mt-3 text-xs text-muted">A posição dos marcadores é aproximada.</p>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading sobretitulo="Unidades" titulo="Onde a UNISA está" />
            <ul className="-mt-4 divide-y divide-line">
              {unidades.map((u) => (
                <li key={u.nome} className="py-4">
                  <p className="font-medium text-brand-900">
                    {u.href ? <Link href={u.href} className="hover:text-brand-700 hover:underline">{u.nome}</Link> : u.nome}
                  </p>
                  <p className="text-sm text-muted">{u.endereco}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading sobretitulo="Cursos" titulo="Áreas de ensino" />
            <ul className="-mt-4 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink/85">{a}</li>
              ))}
            </ul>
            <h3 className="mt-10 text-xl font-medium text-brand-900">Informações a validar</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {pendenciasGerais.map((p) => (
                <li key={p}>
                  <AValidar>{p}</AValidar>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-muted">
              Informações consultadas no site oficial da UNISA em dezembro de 2026.
            </p>
            <a href={fontes.sobre} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900">
              Página institucional da UNISA <ExternalLink className="size-4" aria-hidden />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}

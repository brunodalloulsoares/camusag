import Link from "next/link";
import { FileText, HandHeart, Landmark, ListChecks, MessageSquareText, Scale, Users } from "lucide-react";
import { getAtas, getComunicados, getLigas, getProjetosDestaque } from "@/lib/data";
import { site } from "@/lib/site";
import { formatarData } from "@/lib/format";
import { ButtonLink, Container, DemoTag, Section, SectionHeading, TextLink } from "@/components/ui";
import { ComunicadoItem, LigaCard, ProjectCard } from "@/components/blocks";
import { Logo } from "@/components/layout/Logo";

const pilares = [
  { icone: Users, titulo: "Representar", texto: "Levar a voz dos estudantes de Medicina à coordenação e à universidade." },
  { icone: Landmark, titulo: "Construir", texto: "Organizar projetos, eventos e espaços que fortalecem a formação médica." },
  { icone: HandHeart, titulo: "Transformar", texto: "Aproximar a faculdade da comunidade por meio de ações sociais e de saúde." },
];

const atalhos = [
  { icone: FileText, titulo: "Atas de reuniões", texto: "Registros das reuniões com coordenação, reitoria e professores.", href: "/transparencia/atas" },
  { icone: Scale, titulo: "Documentos oficiais", texto: "Estatuto, editais, regulamentos e relatórios de gestão.", href: "/transparencia/documentos" },
  { icone: ListChecks, titulo: "Demandas", texto: "Acompanhe o andamento das demandas dos estudantes.", href: "/transparencia/demandas" },
  { icone: MessageSquareText, titulo: "Ouvidoria", texto: "Envie sugestões, dúvidas e relatos, com ou sem identificação.", href: "/ouvidoria" },
];

export default async function Home() {
  const [projetos, comunicados, atas, ligas] = await Promise.all([getProjetosDestaque(), getComunicados(), getAtas(), getLigas()]);

  return (
    <>
      {/* Apresentação */}
      <div className="bg-crest text-white">
        <Container className="grid items-center gap-12 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-28">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-brand-300">
              Centro Acadêmico de Medicina · UNISA Guarulhos
            </p>
            <h1 className="text-5xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl">
              Representar.
              <br />
              Construir.
              <br />
              <em className="text-brand-300">Transformar.</em>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-brand-100">
              O CAMUSAG é a entidade que representa os estudantes de Medicina da Universidade Santo Amaro no campus
              Guarulhos. Aqui você acompanha nossos projetos, documentos e canais de participação.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/camusag" variante="claro">Conheça o CAMUSAG</ButtonLink>
              <ButtonLink href="/projetos" variante="contorno-claro">Projetos e ações</ButtonLink>
            </div>
          </div>
          <div className="mx-auto flex aspect-square w-full max-w-md items-center justify-center rounded-[2rem] bg-white p-6 shadow-2xl shadow-brand-950/40 lg:max-w-none">
            <Logo tamanho={440} prioridade />
          </div>
        </Container>
      </div>

      {/* Propósito */}
      <Section tom="branco">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Nosso propósito</p>
            <h2 className="text-3xl font-medium leading-tight text-brand-900 sm:text-4xl">
              Um centro acadêmico feito por estudantes, para estudantes.
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              Trabalhamos para que cada estudante seja ouvido, para que as decisões sejam transparentes e para que a
              formação médica caminhe junto com o compromisso social.
            </p>
            <div className="mt-6">
              <TextLink href="/camusag">Saiba como atuamos</TextLink>
            </div>
          </div>
          <ul className="grid gap-5 sm:grid-cols-3">
            {pilares.map(({ icone: Icone, titulo, texto }) => (
              <li key={titulo} className="rounded-xl border border-line bg-paper p-6">
                <Icone className="size-6 text-brand-600" aria-hidden />
                <h3 className="mt-5 text-xl font-medium text-brand-900">{titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Projetos */}
      <Section>
        <SectionHeading
          sobretitulo="Projetos e ações"
          titulo="O que estamos fazendo"
          texto="Campanhas, eventos e projetos de extensão realizados pelo CAMUSAG."
          acao={{ rotulo: "Ver todos os projetos", href: "/projetos" }}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {projetos.map((p) => (
            <ProjectCard key={p.slug} projeto={p} />
          ))}
        </div>
      </Section>

      {/* Comunicados + atas */}
      <Section tom="branco">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading sobretitulo="Comunicados" titulo="Fique por dentro" acao={{ rotulo: "Vida acadêmica", href: "/vida-academica" }} />
            <div className="-mt-5">
              {comunicados.map((c) => (
                <ComunicadoItem key={c.id} comunicado={c} />
              ))}
            </div>
          </div>
          <aside className="rounded-2xl bg-brand-50 p-7">
            <h2 className="text-2xl font-medium text-brand-900">Últimas atas</h2>
            <p className="mt-2 text-sm text-muted">Registros das reuniões mais recentes.</p>
            <ul className="mt-5 divide-y divide-brand-200">
              {atas.slice(0, 4).map((a) => (
                <li key={a.id} className="py-3.5">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <time dateTime={a.data}>{formatarData(a.data)}</time>
                    {a.demo && <DemoTag />}
                  </div>
                  <p className="mt-1 text-sm font-medium text-brand-900">{a.titulo}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <TextLink href="/transparencia/atas">Todas as atas</TextLink>
            </div>
          </aside>
        </div>
      </Section>

      {/* Acesso rápido */}
      <Section tom="lavanda">
        <SectionHeading sobretitulo="Transparência" titulo="Acesso rápido" texto="Tudo o que o Centro Acadêmico decide e encaminha fica registrado e disponível." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {atalhos.map(({ icone: Icone, titulo, texto, href }) => (
            <li key={href}>
              <Link href={href} className="group flex h-full flex-col rounded-xl border border-brand-200 bg-white p-6 transition-colors hover:border-brand-400">
                <span className="flex size-11 items-center justify-center rounded-lg bg-brand-800 text-white">
                  <Icone className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-medium text-brand-900 group-hover:text-brand-700">{titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{texto}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Ligas */}
      <Section>
        <SectionHeading
          sobretitulo="Ligas acadêmicas"
          titulo="Aprofunde-se em uma área"
          texto="As ligas reúnem estudantes em torno de especialidades, com aulas, projetos e eventos."
          acao={{ rotulo: "Ver todas as ligas", href: "/ligas" }}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ligas.slice(0, 3).map((l) => (
            <LigaCard key={l.slug} liga={l} />
          ))}
        </div>
      </Section>

      {/* Chamada final */}
      <div className="bg-brand-800 text-white">
        <Container className="flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-medium">Tem algo a dizer ao CAMUSAG?</h2>
            <p className="mt-2 text-brand-200">Sugestões, reclamações, dúvidas e relatos são bem-vindos, com identificação ou de forma anônima.</p>
          </div>
          <ButtonLink href="/ouvidoria" variante="claro">Abrir a ouvidoria</ButtonLink>
        </Container>
      </div>
      <p className="sr-only">{site.nomeCompleto}</p>
    </>
  );
}

import Link from "next/link";
import { CalendarDays, Download, FileText, MapPin } from "lucide-react";
import type { Comunicado, Diretoria, Evento, Liga, Projeto } from "@/types";
import { categorias } from "@/content/projetos";
import { diaEMes, formatarData } from "@/lib/format";
import { Badge, DemoTag, OrigemTag, Photo } from "@/components/ui";

export function ProjectCard({ projeto, grande = false }: { projeto: Projeto; grande?: boolean }) {
  return (
    <Link
      href={`/projetos/${projeto.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-brand-950/10"
    >
      <Photo src={projeto.capa} legenda={`Fotografia de capa – ${projeto.nome}`} proporcao={grande ? "aspect-[16/10]" : "aspect-[16/10] sm:aspect-[4/3]"} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge>{categorias[projeto.categoria]}</Badge>
          {projeto.demo && <DemoTag />}
        </div>
        <h3 className={`font-medium text-brand-900 group-hover:text-brand-700 ${grande ? "text-2xl" : "text-xl"}`}>{projeto.nome}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{projeto.resumo}</p>
        <p className="mt-4 flex items-center gap-1.5 text-xs text-muted">
          <CalendarDays className="size-3.5" aria-hidden />
          {formatarData(projeto.data)}
        </p>
      </div>
    </Link>
  );
}

export function ComunicadoItem({ comunicado }: { comunicado: Comunicado }) {
  return (
    <article className="flex flex-col gap-2 border-b border-line py-5 last:border-0">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <OrigemTag origem={comunicado.origem} />
        {comunicado.importante && <Badge className="bg-amber-100 text-amber-900">Importante</Badge>}
        {comunicado.demo && <DemoTag />}
        <time dateTime={comunicado.data}>{formatarData(comunicado.data)}</time>
      </div>
      <h3 className="text-lg font-medium text-brand-900">{comunicado.titulo}</h3>
      <p className="text-sm leading-relaxed text-muted">{comunicado.resumo}</p>
    </article>
  );
}

export function DocumentRow({
  titulo,
  meta,
  data,
  arquivo,
  demo,
}: {
  titulo: string;
  meta: string[];
  data: string;
  arquivo?: string;
  demo: boolean;
}) {
  return (
    <li className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-5">
      <span className="hidden size-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 sm:flex">
        <FileText className="size-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          {meta.map((m) => (
            <Badge key={m}>{m}</Badge>
          ))}
          {demo && <DemoTag />}
        </div>
        <p className="font-medium text-brand-900">{titulo}</p>
        <time dateTime={data} className="text-xs text-muted">{formatarData(data)}</time>
      </div>
      {arquivo ? (
        <a href={arquivo} className="inline-flex items-center gap-2 rounded-full border border-brand-300 px-4 py-2 text-sm font-semibold text-brand-800 hover:bg-brand-50">
          <Download className="size-4" aria-hidden /> Baixar PDF
        </a>
      ) : (
        <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2 text-sm text-muted">PDF a publicar</span>
      )}
    </li>
  );
}

export function DiretoriaBlock({ diretoria }: { diretoria: Diretoria }) {
  const colunas = diretoria.integrantes.length >= 3 ? "grid-cols-3" : diretoria.integrantes.length === 2 ? "grid-cols-2" : "grid-cols-1";
  return (
    <article id={diretoria.id} className="grid scroll-mt-28 grid-cols-1 gap-6 rounded-2xl border border-line bg-white p-5 sm:gap-8 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
      <div className="order-2 min-w-0 lg:order-1">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-medium text-brand-900 sm:text-3xl">{diretoria.nome}</h3>
          {diretoria.demo && <DemoTag />}
        </div>
        {diretoria.lema && <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">{diretoria.lema}</p>}
        <blockquote className="mt-4 border-l-2 border-brand-300 pl-4 font-serif text-base italic sm:mt-5 sm:text-lg leading-relaxed text-brand-800">
          “{diretoria.apresentacao}”
        </blockquote>
        {diretoria.atribuicoes.length > 0 && (
          <ul className="mt-6 space-y-2 text-sm text-ink/85">
            {diretoria.atribuicoes.map((a) => (
              <li key={a} className="flex gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden />
                {a}
              </li>
            ))}
          </ul>
        )}
      </div>
      <ul className={`order-1 grid w-full gap-3 sm:gap-4 lg:order-2 ${colunas} ${diretoria.integrantes.length === 1 ? "max-w-[11rem] sm:max-w-[15rem] lg:justify-self-end" : diretoria.integrantes.length === 2 ? "max-w-[31rem] lg:justify-self-end" : ""}`}>
        {diretoria.integrantes.map((p) => (
          <li key={p.nome}>
            <Photo src={p.foto} legenda={p.foto ? `Fotografia de ${p.nome}` : "Fotografia a adicionar"} proporcao="aspect-[4/5]" className="rounded-xl" />
            <p className="mt-2 text-sm font-medium leading-snug text-brand-900 sm:mt-3 sm:text-base">{p.nome}</p>
            <p className="text-xs text-muted">{diretoria.nome}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function LigaCard({ liga }: { liga: Liga }) {
  return (
    <Link href={`/ligas/${liga.slug}`} className="group flex h-full flex-col rounded-xl border border-line bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-brand-950/10">
      <div className="mb-5 flex items-center gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-dashed border-brand-300 bg-brand-50 font-serif text-lg text-brand-700" aria-hidden>
          {liga.sigla}
        </span>
        <div>
          <h3 className="text-lg font-medium leading-snug text-brand-900 group-hover:text-brand-700">{liga.nome}</h3>
          <p className="text-xs text-muted">{liga.area}</p>
        </div>
      </div>
      <p className="flex-1 text-sm leading-relaxed text-muted">{liga.descricao}</p>
      {liga.demo && <DemoTag className="mt-4 self-start" />}
    </Link>
  );
}

export function EventoItem({ evento }: { evento: Evento }) {
  const { dia, mes } = diaEMes(evento.data);
  return (
    <li className="flex gap-4 py-4">
      <time dateTime={evento.data} className="flex w-14 shrink-0 flex-col items-center rounded-lg bg-brand-50 py-2 text-brand-800">
        <span className="font-serif text-2xl leading-none">{dia}</span>
        <span className="text-[11px] font-semibold uppercase tracking-wider">{mes}</span>
      </time>
      <div className="min-w-0">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <OrigemTag origem={evento.origem} />
          <Badge className="bg-white ring-1 ring-line">{evento.tipo}</Badge>
          {evento.demo && <DemoTag />}
        </div>
        <p className="font-medium text-brand-900">{evento.titulo}</p>
        <p className="flex items-center gap-1 text-xs text-muted">
          <MapPin className="size-3" aria-hidden /> {evento.local}
        </p>
      </div>
    </li>
  );
}

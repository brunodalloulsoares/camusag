import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, ImageIcon } from "lucide-react";
import type { OrigemInfo, StatusDemanda } from "@/types";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  children,
  className,
  tom = "papel",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  tom?: "papel" | "branco" | "lavanda";
  id?: string;
}) {
  const fundo = { papel: "bg-paper", branco: "bg-white", lavanda: "bg-brand-50" }[tom];
  return (
    <section id={id} className={cx("scroll-mt-24 py-12 sm:py-20", fundo, className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  sobretitulo,
  titulo,
  texto,
  acao,
}: {
  sobretitulo?: string;
  titulo: string;
  texto?: string;
  acao?: { rotulo: string; href: string };
}) {
  return (
    <div className="mb-7 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {sobretitulo && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">{sobretitulo}</p>}
        <h2 className="text-[1.75rem] font-medium leading-tight text-brand-900 sm:text-4xl">{titulo}</h2>
        {texto && <p className="mt-3 text-base leading-relaxed text-muted sm:mt-4">{texto}</p>}
      </div>
      {acao && <TextLink href={acao.href}>{acao.rotulo}</TextLink>}
    </div>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 sm:min-h-0">
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

export function ButtonLink({
  href,
  children,
  variante = "primario",
}: {
  href: string;
  children: React.ReactNode;
  variante?: "primario" | "claro" | "contorno" | "contorno-claro";
}) {
  const estilos = {
    primario: "bg-brand-700 text-white hover:bg-brand-800",
    claro: "bg-white text-brand-900 hover:bg-brand-100",
    contorno: "border border-brand-300 text-brand-800 hover:bg-brand-50",
    "contorno-claro": "border border-white/40 text-white hover:bg-white/10",
  }[variante];
  return (
    <Link href={href} className={cx("inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors", estilos)}>
      {children}
    </Link>
  );
}

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center rounded-full bg-brand-100 px-2.5 py-1 text-xs font-medium text-brand-800", className)}>
      {children}
    </span>
  );
}

/** Selo que identifica conteúdo demonstrativo (ainda não fornecido pela gestão). */
export function DemoTag({ className }: { className?: string }) {
  return (
    <span
      className={cx("inline-flex items-center rounded-full border border-dashed border-brand-400 px-2 py-0.5 text-[11px] font-medium text-brand-700", className)}
      title="Conteúdo de exemplo, a ser substituído pelos dados reais"
    >
      Demonstrativo
    </span>
  );
}

export function DemoNotice({ children }: { children?: React.ReactNode }) {
  return (
    <p className="mb-8 rounded-lg border border-dashed border-brand-300 bg-brand-50 px-4 py-3 text-sm text-brand-800">
      {children ?? "Os itens desta página são conteúdo demonstrativo para validação do layout. Os dados reais serão publicados pela gestão do CAMUSAG."}
    </p>
  );
}

export function OrigemTag({ origem }: { origem: OrigemInfo }) {
  return origem === "unisa" ? (
    <Badge className="bg-brand-900 text-white">Oficial UNISA</Badge>
  ) : (
    <Badge>Divulgação CAMUSAG</Badge>
  );
}

const coresStatus: Record<StatusDemanda, string> = {
  "Em análise": "bg-slate-100 text-slate-700",
  "Em discussão": "bg-amber-100 text-amber-800",
  "Aguardando retorno": "bg-orange-100 text-orange-800",
  "Em andamento": "bg-brand-100 text-brand-800",
  "Concluída": "bg-emerald-100 text-emerald-800",
};

export function StatusPill({ status }: { status: StatusDemanda }) {
  return <span className={cx("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", coresStatus[status])}>{status}</span>;
}

/** Fotografia real quando houver `src`; caso contrário, espaço reservado identificado. */
export function Photo({
  src,
  legenda,
  className,
  proporcao = "aspect-[4/3]",
  prioridade,
}: {
  src?: string;
  legenda: string;
  className?: string;
  proporcao?: string;
  prioridade?: boolean;
}) {
  if (src) {
    return (
      <div className={cx("relative overflow-hidden", proporcao, className)}>
        <Image src={src} alt={legenda} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" priority={prioridade} />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Espaço reservado: ${legenda}`}
      className={cx("bg-placeholder flex flex-col items-center justify-center gap-2 text-brand-600", proporcao, className)}
    >
      <ImageIcon className="size-6 opacity-70" aria-hidden />
      <span className="px-4 text-center text-xs font-medium">{legenda}</span>
    </div>
  );
}

export function PageHero({
  titulo,
  texto,
  trilha,
  children,
}: {
  titulo: string;
  texto?: string;
  trilha: { titulo: string; href?: string }[];
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-crest text-white">
      <Container className="py-10 sm:py-20">
        <nav aria-label="Você está em" className="mb-4 flex flex-wrap items-center gap-1 text-xs text-brand-200">
          <Link href="/" className="hover:text-white">Início</Link>
          {trilha.map((t) => (
            <span key={t.titulo} className="flex items-center gap-1">
              <ChevronRight className="size-3" aria-hidden />
              {t.href ? <Link href={t.href} className="hover:text-white">{t.titulo}</Link> : <span className="text-white">{t.titulo}</span>}
            </span>
          ))}
        </nav>
        <h1 className="max-w-3xl text-[2rem] font-medium leading-tight sm:text-5xl">{titulo}</h1>
        {texto && <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-100 sm:mt-5 sm:text-lg">{texto}</p>}
        {children}
      </Container>
    </div>
  );
}

/**
 * No celular vira uma faixa com rolagem horizontal (um cartão por vez, com
 * "encaixe"); a partir de `md` volta a ser uma grade comum.
 */
export function Rail({ children, colunas = 3, className }: { children: React.ReactNode; colunas?: 2 | 3 | 4; className?: string }) {
  const grade = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[colunas];
  return (
    <ul
      className={cx(
        "rail -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8",
        "md:mx-0 md:grid md:snap-none md:gap-6 md:overflow-visible md:px-0 md:pb-0",
        grade,
        className,
      )}
    >
      {children}
    </ul>
  );
}

export function RailItem({ children }: { children: React.ReactNode }) {
  return <li className="w-[80%] max-w-[20rem] shrink-0 snap-start md:w-auto md:max-w-none">{children}</li>;
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("rounded-xl border border-line bg-white p-6", className)}>{children}</div>;
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="max-w-3xl space-y-5 text-[17px] leading-relaxed text-ink/85">{children}</div>;
}

/** Marca um trecho cujo conteúdo ainda precisa ser confirmado pela gestão. */
export function AValidar({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-amber-50 px-1.5 py-0.5 text-amber-900 ring-1 ring-amber-200">
      {children} <span className="text-xs font-semibold">(a validar)</span>
    </span>
  );
}

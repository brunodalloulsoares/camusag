import Link from "next/link";
import { AtSign, Mail, MapPin } from "lucide-react";
import { menu, site } from "@/lib/site";
import { Container } from "@/components/ui";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-crest text-brand-100">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-12 md:py-16">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3">
            <Logo tamanho={72} sobreEscuro />
            <span className="font-serif text-2xl font-semibold tracking-wide text-white">CAMUSAG</span>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-200">{site.nomeCompleto}</p>
          <p className="mt-4 font-serif text-lg italic text-white">{site.lema}</p>
        </div>

        <FooterCol titulo="Institucional">
          {menu.slice(0, 3).map((m) => (
            <FooterLink key={m.href} href={m.href}>{m.titulo}</FooterLink>
          ))}
          <FooterLink href="/nossa-historia">Nossa História</FooterLink>
          <FooterLink href="/ligas">Ligas Acadêmicas</FooterLink>
        </FooterCol>

        <FooterCol titulo="Para estudantes">
          <FooterLink href="/vida-academica">Vida Acadêmica</FooterLink>
          <FooterLink href="/transparencia/atas">Atas de reuniões</FooterLink>
          <FooterLink href="/transparencia/documentos">Documentos</FooterLink>
          <FooterLink href="/transparencia/demandas">Demandas</FooterLink>
          <FooterLink href="/ouvidoria">Ouvidoria</FooterLink>
        </FooterCol>

        <div className="col-span-2 md:col-span-1">
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">Contato</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden />
              <span>{site.endereco}</span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden />
              <span>{site.email ?? "E-mail a informar"}</span>
            </li>
            <li className="flex gap-2.5">
              <AtSign className="mt-0.5 size-4 shrink-0 text-brand-300" aria-hidden />
              {site.instagram ? (
                <a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  @{site.instagram}
                </a>
              ) : (
                <span>Instagram a informar</span>
              )}
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-brand-300 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} CAMUSAG. Site mantido pelo Centro Acadêmico, sem vínculo editorial com a UNISA.</span>
          <Link href="/ouvidoria#privacidade" className="hover:text-white">Privacidade e LGPD</Link>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">{titulo}</h2>
      <ul className="space-y-1 text-sm md:space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="inline-flex min-h-10 items-center hover:text-white md:min-h-0">{children}</Link>
    </li>
  );
}

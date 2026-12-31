import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { menu } from "@/lib/site";
import { Container } from "@/components/ui";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-white">
        Pular para o conteúdo
      </a>
      <div className="hidden bg-brand-950 text-brand-200 md:block">
        <Container className="flex h-9 items-center justify-between text-xs">
          <span>Centro Acadêmico de Medicina · UNISA Campus Guarulhos</span>
          <span className="flex gap-5">
            <Link href="/nossa-historia" className="hover:text-white">Nossa História</Link>
            <Link href="/transparencia/demandas" className="hover:text-white">Demandas</Link>
            <Link href="/ouvidoria" className="hover:text-white">Ouvidoria</Link>
          </span>
        </Container>
      </div>
      <Container className="flex h-18 items-center justify-between gap-6 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="CAMUSAG – página inicial">
          <Logo tamanho={56} prioridade />
          <span className="whitespace-nowrap leading-tight">
            <span className="block font-serif text-xl font-semibold tracking-wide text-brand-900">CAMUSAG</span>
            <span className="hidden text-[11px] text-muted sm:block">Centro Acadêmico de Medicina</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {menu.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-brand-50 hover:text-brand-800"
                >
                  {item.titulo}
                  {item.filhos && <ChevronDown className="size-3.5 text-brand-500" aria-hidden />}
                </Link>
                {item.filhos && (
                  <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="rounded-xl border border-line bg-white p-2 shadow-lg shadow-brand-950/10">
                      {item.filhos.map((f) => (
                        <li key={f.href}>
                          <Link href={f.href} className="block rounded-lg px-3 py-2.5 hover:bg-brand-50">
                            <span className="block text-sm font-medium text-brand-900">{f.titulo}</span>
                            {f.descricao && <span className="block text-xs text-muted">{f.descricao}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/ouvidoria" className="hidden rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white hover:bg-brand-800 sm:inline-flex">
            Fale com o CA
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, HeartHandshake, House, MessageSquareText, Stethoscope } from "lucide-react";

const itens = [
  { titulo: "Início", href: "/", icone: House },
  { titulo: "Projetos", href: "/projetos", icone: HeartHandshake },
  { titulo: "Documentos", href: "/transparencia", icone: FileText },
  { titulo: "Ligas", href: "/ligas", icone: Stethoscope },
  { titulo: "Ouvidoria", href: "/ouvidoria", icone: MessageSquareText },
];

/** Navegação principal no celular: fixa no rodapé da tela, ao alcance do polegar. */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Atalhos"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(18_10_54/0.06)] lg:hidden"
    >
      <ul className="mx-auto grid h-16 max-w-lg grid-cols-5">
        {itens.map(({ titulo, href, icone: Icone }) => {
          const ativo = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={ativo ? "page" : undefined}
                className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium ${ativo ? "text-brand-700" : "text-muted"}`}
              >
                <span className={`flex h-7 w-12 items-center justify-center rounded-full ${ativo ? "bg-brand-100" : ""}`}>
                  <Icone className="size-5" aria-hidden />
                </span>
                {titulo}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

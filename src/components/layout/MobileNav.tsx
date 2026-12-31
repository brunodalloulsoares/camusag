"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { menu } from "@/lib/site";

export function MobileNav() {
  const [aberto, setAberto] = useState(false);
  const pathname = usePathname();

  useEffect(() => setAberto(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [aberto]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-controls="menu-mobile"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        className="flex size-11 items-center justify-center rounded-full text-brand-900 hover:bg-brand-50"
      >
        {aberto ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>
      {aberto && (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="fixed inset-x-0 top-16 bottom-[calc(4rem+env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain border-t border-line bg-white px-5 pb-10 pt-2 md:top-[6.75rem] lg:bottom-0"
        >
          <ul className="divide-y divide-line">
            {menu.map((item) => (
              <li key={item.href} className="py-3">
                <Link href={item.href} onClick={() => setAberto(false)} className="block py-2 font-serif text-xl text-brand-900">
                  {item.titulo}
                </Link>
                {item.filhos && (
                  <ul className="mt-1 space-y-1 pl-3">
                    {item.filhos.slice(1).map((f) => (
                      <li key={f.href}>
                        <Link href={f.href} onClick={() => setAberto(false)} className="block py-2.5 text-[15px] text-muted">
                          {f.titulo}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="py-3">
              <Link href="/nossa-historia" onClick={() => setAberto(false)} className="block py-1 font-serif text-xl text-brand-900">
                Nossa História
              </Link>
            </li>
          </ul>
          <Link href="/ouvidoria" onClick={() => setAberto(false)} className="mt-6 flex justify-center rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white">
            Ouvidoria · Fale com o CA
          </Link>
        </nav>
      )}
    </div>
  );
}

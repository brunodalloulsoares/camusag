import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const display = Playfair_Display({ variable: "--font-display", subsets: ["latin"], display: "swap" });

const indexar = process.env.NEXT_PUBLIC_INDEXAR === "true";

export const metadata: Metadata = {
  title: { default: `${site.nome} – Centro Acadêmico de Medicina UNISA Guarulhos`, template: `%s · ${site.nome}` },
  description: site.descricao,
  openGraph: { title: site.nome, description: site.descricao, locale: "pt_BR", type: "website" },
  // Enquanto o conteúdo é demonstrativo, o site não deve aparecer em buscadores.
  // Para liberar: defina NEXT_PUBLIC_INDEXAR=true no build e apague public/_headers.
  robots: indexar ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${display.variable}`}>
      <body className="antialiased">
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

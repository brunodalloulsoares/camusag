import type { MetadataRoute } from "next";
import { getLigas, getProjetos } from "@/lib/data";

// Defina NEXT_PUBLIC_SITE_URL no build quando o domínio estiver decidido.
export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://camusag.pages.dev";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixas = [
    "",
    "/unisa",
    "/unisa/guarulhos",
    "/unisa/interlagos",
    "/camusag",
    "/nossa-historia",
    "/projetos",
    "/transparencia",
    "/transparencia/atas",
    "/transparencia/documentos",
    "/transparencia/prestacao-de-contas",
    "/transparencia/demandas",
    "/ligas",
    "/vida-academica",
    "/ouvidoria",
  ];
  const projetos = (await getProjetos()).map((p) => `/projetos/${p.slug}`);
  // Ligas demonstrativas ficam fora do sitemap.
  const ligas = (await getLigas()).filter((l) => !l.demo).map((l) => `/ligas/${l.slug}`);
  return [...fixas, ...projetos, ...ligas].map((rota) => ({ url: `${base}${rota}` }));
}

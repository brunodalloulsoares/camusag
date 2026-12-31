import type { NextConfig } from "next";

// Fase 1: o site é exportado como arquivos estáticos (pasta `out/`) e
// publicado na Cloudflare. Quando entrar o backend (login, painel), remover
// `output: "export"` e escolher o adaptador de servidor.
const nextConfig: NextConfig = {
  output: "export",
  // Sem servidor não há otimização de imagem sob demanda.
  images: { unoptimized: true },
};

export default nextConfig;

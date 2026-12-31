# Portal CAMUSAG

Site institucional do Centro Acadêmico de Medicina da UNISA – Campus Guarulhos.
Next.js 15 (App Router) + TypeScript + Tailwind CSS v4.

## Rodar

```bash
npm install
npm run dev
```

## Publicar (Cloudflare Pages, site estático)

`npm run build` gera a pasta `out/` com o site inteiro em arquivos estáticos.

- **Pelo painel da Cloudflare (com repositório no GitHub):** Workers & Pages → Create → Pages → conectar o repositório.
  Comando de build: `npm run build` · Pasta de saída: `out`.
- **Pela linha de comando:** `npx wrangler login` (uma vez) e depois `npm run deploy`.

Para conferir localmente o que será publicado: `npm run build && npm run preview`.

Defina `NEXT_PUBLIC_SITE_URL` no build com o endereço final do site (usado no sitemap).

## Fase atual: layout com conteúdo chumbado

Não há banco nem painel ainda. Tudo o que aparece com o selo **Demonstrativo** é conteúdo de exemplo.

| O que trocar | Onde |
|---|---|
| Logo oficial | `public/brand/logo.svg` (ou `.png`, `.webp`, `.jpg`) — é usada automaticamente, sem alteração |
| Fotografias | `public/fotos/`, e apontar `capa` / `src` nos arquivos de `src/content/` |
| Projetos, atas, documentos, demandas, diretoria, ligas, eventos, gestões | `src/content/*.ts` |
| Dados da UNISA (com fontes e pendências "a validar") | `src/content/unisa.ts` |
| Contatos, lema e menu | `src/lib/site.ts` |
| Cores e tipografia | `src/app/globals.css` (bloco `@theme`) |

## Como a migração para o banco vai funcionar

As páginas nunca leem `src/content` diretamente: passam por `src/lib/data/index.ts`.
Na Fase 2, o corpo dessas funções passa a consultar o Supabase e as páginas não mudam.
Os tipos em `src/types/index.ts` já espelham as futuras tabelas.

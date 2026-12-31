import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">Erro 404</p>
      <h1 className="mt-3 text-5xl font-medium text-brand-900">Página não encontrada</h1>
      <p className="mt-4 max-w-md text-muted">O endereço que você tentou acessar não existe ou foi movido.</p>
      <div className="mt-8">
        <ButtonLink href="/">Voltar ao início</ButtonLink>
      </div>
    </Container>
  );
}

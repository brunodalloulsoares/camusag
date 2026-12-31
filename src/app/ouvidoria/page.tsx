import type { Metadata } from "next";
import { EyeOff, Lock, ShieldCheck } from "lucide-react";
import { PageHero, Section } from "@/components/ui";
import { OuvidoriaForm } from "@/components/OuvidoriaForm";

export const metadata: Metadata = {
  title: "Ouvidoria",
  description: "Envie sugestões, reclamações, relatos, solicitações e perguntas ao CAMUSAG, com identificação ou de forma anônima.",
};

const garantias = [
  { icone: EyeOff, titulo: "Envio anônimo", texto: "No modo anônimo não pedimos nome, e-mail nem qualquer dado que identifique você." },
  { icone: Lock, titulo: "Acesso restrito", texto: "Apenas integrantes autorizados da diretoria leem as mensagens recebidas." },
  { icone: ShieldCheck, titulo: "Uso limitado", texto: "Dados informados são usados somente para responder à sua mensagem." },
];

export default function OuvidoriaPage() {
  return (
    <>
      <PageHero
        titulo="Ouvidoria e participação estudantil"
        texto="Um canal direto entre os estudantes e o CAMUSAG para sugestões, reclamações, relatos, solicitações e perguntas."
        trilha={[{ titulo: "Ouvidoria" }]}
      />
      <Section tom="branco">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <OuvidoriaForm />
          <aside id="privacidade" className="scroll-mt-28">
            <h2 className="text-2xl font-medium text-brand-900">Privacidade e LGPD</h2>
            <ul className="mt-6 space-y-6">
              {garantias.map(({ icone: Icone, titulo, texto }) => (
                <li key={titulo} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <Icone className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-brand-900">{titulo}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{texto}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-lg border border-dashed border-brand-300 bg-brand-50 p-4 text-sm text-brand-800">
              Estes compromissos descrevem como a ouvidoria vai funcionar. O texto definitivo do aviso de privacidade
              será publicado junto com a entrada do canal no ar.
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}

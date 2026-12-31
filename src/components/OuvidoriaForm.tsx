"use client";

import { useState } from "react";

const tipos = ["Sugestão", "Reclamação", "Relato de problema", "Solicitação", "Pergunta"];
const campo = "mt-1.5 w-full rounded-lg border border-line bg-white px-4 py-3 text-base text-ink sm:text-sm placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200";

// Fase 1: o formulário é apenas visual e não envia nem armazena nada.
// O envio real (Fase 3) grava no banco com as proteções de LGPD.
export function OuvidoriaForm() {
  const [anonimo, setAnonimo] = useState(true);
  const [enviado, setEnviado] = useState(false);

  if (enviado) {
    return (
      <div role="status" className="rounded-2xl border border-brand-200 bg-brand-50 p-8">
        <h2 className="text-2xl font-medium text-brand-900">Esta é uma demonstração</h2>
        <p className="mt-3 leading-relaxed text-muted">
          O formulário ainda não está ligado ao sistema: nenhuma mensagem foi enviada nem armazenada. Quando a ouvidoria
          entrar no ar, você verá aqui a confirmação de recebimento.
        </p>
        <button type="button" onClick={() => setEnviado(false)} className="mt-6 rounded-full border border-brand-300 px-5 py-2.5 text-sm font-semibold text-brand-800 hover:bg-white">
          Voltar ao formulário
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setEnviado(true);
      }}
      className="space-y-6 rounded-2xl border border-line bg-white p-6 sm:p-8"
    >
      <fieldset>
        <legend className="text-sm font-semibold text-brand-900">Como você quer enviar?</legend>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { valor: true, titulo: "De forma anônima", texto: "Não pedimos nenhum dado pessoal." },
            { valor: false, titulo: "Com identificação", texto: "Para receber um retorno do CAMUSAG." },
          ].map((op) => (
            <label
              key={op.titulo}
              className={`cursor-pointer rounded-xl border p-4 ${anonimo === op.valor ? "border-brand-600 bg-brand-50" : "border-line hover:border-brand-300"}`}
            >
              <input type="radio" name="modo" className="sr-only" checked={anonimo === op.valor} onChange={() => setAnonimo(op.valor)} />
              <span className="block text-sm font-semibold text-brand-900">{op.titulo}</span>
              <span className="block text-xs text-muted">{op.texto}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {!anonimo && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-brand-900">
            Nome
            <input name="nome" autoComplete="name" className={campo} />
          </label>
          <label className="block text-sm font-semibold text-brand-900">
            E-mail para retorno
            <input name="email" type="email" autoComplete="email" className={campo} />
          </label>
        </div>
      )}

      <label className="block text-sm font-semibold text-brand-900">
        Tipo de mensagem
        <select name="tipo" className={campo} defaultValue={tipos[0]}>
          {tipos.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-semibold text-brand-900">
        Assunto
        <input name="assunto" required className={campo} />
      </label>

      <label className="block text-sm font-semibold text-brand-900">
        Mensagem
        <textarea name="mensagem" required rows={6} className={campo} placeholder="Descreva a situação com o máximo de detalhes que puder." />
      </label>

      {!anonimo && (
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" required className="mt-1 size-4 accent-brand-700" />
          <span>Autorizo o CAMUSAG a usar meus dados apenas para responder a esta mensagem, conforme o aviso de privacidade.</span>
        </label>
      )}

      <button type="submit" className="min-h-12 w-full rounded-full bg-brand-700 px-7 py-3 text-sm font-semibold text-white hover:bg-brand-800 sm:w-auto">
        Enviar mensagem
      </button>
    </form>
  );
}

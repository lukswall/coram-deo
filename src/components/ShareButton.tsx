"use client";

import { useState } from "react";
import { acaoClara, acaoEscura } from "@/lib/ui";

type ShareButtonProps = {
  titulo: string;
  texto: string;
  rotulo?: string;
  variante?: "claro" | "escuro";
};

export default function ShareButton({
  titulo,
  texto,
  rotulo = "Compartilhar",
  variante = "claro",
}: ShareButtonProps) {
  const [mensagem, setMensagem] = useState("");

  function avisar(textoAviso: string) {
    setMensagem(textoAviso);
    window.setTimeout(() => setMensagem(""), 2200);
  }

  async function compartilhar() {
    const conteudo = `${texto}\n\n— ${titulo}`;

    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        await navigator.share({ title: titulo, text: conteudo });
        return;
      }
    } catch (erro) {
      if (erro instanceof DOMException && erro.name === "AbortError") return;
    }

    try {
      await navigator.clipboard.writeText(conteudo);
      avisar("Copiado!");
    } catch {
      avisar("Não foi possível");
    }
  }

  const classe = variante === "escuro" ? acaoEscura : acaoClara;

  return (
    <button
      type="button"
      onClick={compartilhar}
      title="Compartilhar ou copiar o texto"
      className={classe}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5"
        aria-hidden="true"
      >
        <circle cx="18" cy="5" r="2.5" />
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="19" r="2.5" />
        <path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" />
      </svg>
      {mensagem || rotulo}
    </button>
  );
}

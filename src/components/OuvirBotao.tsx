"use client";

import { startTransition, useEffect, useState } from "react";
import { acaoClara, acaoEscura } from "@/lib/ui";

type OuvirBotaoProps = {
  texto: string;
  rotulo?: string;
  variante?: "claro" | "escuro";
};

export default function OuvirBotao({
  texto,
  rotulo = "Ouvir",
  variante = "claro",
}: OuvirBotaoProps) {
  const [falando, setFalando] = useState(false);
  const [suportado, setSuportado] = useState(true);

  useEffect(() => {
    startTransition(() => {
      setSuportado(typeof window !== "undefined" && "speechSynthesis" in window);
    });
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function alternarFala() {
    if (!("speechSynthesis" in window)) return;
    const sintese = window.speechSynthesis;

    if (falando) {
      sintese.cancel();
      setFalando(false);
      return;
    }

    sintese.cancel();
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    fala.rate = 0.95;
    fala.onend = () => setFalando(false);
    fala.onerror = () => setFalando(false);
    setFalando(true);
    sintese.speak(fala);
  }

  const classe = variante === "escuro" ? acaoEscura : acaoClara;

  return (
    <button
      type="button"
      onClick={alternarFala}
      disabled={!suportado}
      aria-pressed={falando}
      title={suportado ? "Ler em voz alta" : "Leitura em voz alta indisponível neste navegador"}
      className={classe}
    >
      {falando ? (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      ) : (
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
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
        </svg>
      )}
      {falando ? "Parar" : rotulo}
    </button>
  );
}

"use client";

import { useMemo, useState } from "react";
import { versiculos } from "@/data/versiculos";
import VerseCard from "@/components/VerseCard";
import FiltroBotoes from "@/components/FiltroBotoes";

const ORDEM_SENTIMENTOS = [
  "Ansiedade",
  "Medo",
  "Luto",
  "Tristeza",
  "Cansaço",
  "Gratidão",
  "Decisão",
  "Esperança",
];

export default function VersiculosList() {
  const [tema, setTema] = useState("Todos");
  const [sentimento, setSentimento] = useState("Todos");

  const temas = useMemo(() => ["Todos", ...new Set(versiculos.map((v) => v.tema))], []);

  const sentimentos = useMemo(() => {
    const existentes = new Set(versiculos.flatMap((v) => v.sentimentos));
    const ordenados = ORDEM_SENTIMENTOS.filter((s) => existentes.has(s));
    const restantes = [...existentes].filter((s) => !ORDEM_SENTIMENTOS.includes(s));
    return ["Todos", ...ordenados, ...restantes];
  }, []);

  const filtrados = useMemo(
    () =>
      versiculos.filter(
        (v) =>
          (tema === "Todos" || v.tema === tema) &&
          (sentimento === "Todos" || v.sentimentos.includes(sentimento))
      ),
    [tema, sentimento]
  );

  const temFiltro = tema !== "Todos" || sentimento !== "Todos";

  function limparFiltros() {
    setTema("Todos");
    setSentimento("Todos");
  }

  return (
    <>
      <div className="mb-6 space-y-4">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-subtle">
            Tema
          </p>
          <FiltroBotoes opcoes={temas} ativo={tema} onChange={setTema} />
        </div>
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-subtle">
            Sentimento ou ocasião
          </p>
          <FiltroBotoes opcoes={sentimentos} ativo={sentimento} onChange={setSentimento} />
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between gap-3 text-xs text-subtle">
        <span>
          {filtrados.length} {filtrados.length === 1 ? "versículo" : "versículos"}
        </span>
        {temFiltro && (
          <button
            type="button"
            onClick={limparFiltros}
            className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
          >
            Limpar filtros
          </button>
        )}
      </div>

      {filtrados.length === 0 ? (
        <div className="fade-in rounded-2xl border border-dashed border-line bg-card p-8 text-center">
          <p className="text-sm font-medium text-ink">
            Nenhum versículo para essa combinação de tema e sentimento.
          </p>
          <button
            type="button"
            onClick={limparFiltros}
            className="mt-4 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition active:scale-95 dark:bg-stone-100 dark:text-stone-900"
          >
            Ver todos os versículos
          </button>
        </div>
      ) : (
        <div
          key={`${tema}-${sentimento}`}
          className="fade-in grid gap-4 md:grid-cols-2 xl:grid-cols-3"
        >
          {filtrados.map((versiculo) => (
            <VerseCard key={versiculo.id} versiculo={versiculo} />
          ))}
        </div>
      )}
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import { oracoes } from "@/data/oracoes";
import FiltroBotoes from "@/components/FiltroBotoes";

export default function OracoesList() {
  const [situacao, setSituacao] = useState("Todas");
  const [abertaId, setAbertaId] = useState<string | null>(null);

  const situacoes = useMemo(
    () => ["Todas", ...new Set(oracoes.map((o) => o.situacao))],
    []
  );

  const filtradas =
    situacao === "Todas" ? oracoes : oracoes.filter((o) => o.situacao === situacao);

  return (
    <>
      <div className="mb-6">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-subtle">
          Escolha o momento
        </p>
        <FiltroBotoes opcoes={situacoes} ativo={situacao} onChange={setSituacao} />
      </div>

      <div key={situacao} className="fade-in grid gap-4 md:grid-cols-2">
        {filtradas.map((oracao) => {
          const aberta = abertaId === oracao.id;
          return (
            <article
              key={oracao.id}
              className="flex h-full flex-col rounded-2xl bg-card p-5 shadow-sm ring-1 ring-line"
            >
              <span className="inline-flex w-fit rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
                {oracao.situacao}
              </span>
              <h2 className="mt-3 font-serif text-xl font-semibold leading-snug text-ink">
                {oracao.titulo}
              </h2>
              <p className="mt-1 text-xs font-medium text-subtle">{oracao.versiculo}</p>

              <div className="mt-auto pt-4">
                <button
                  type="button"
                  onClick={() => setAbertaId(aberta ? null : oracao.id)}
                  aria-expanded={aberta}
                  aria-controls={`oracao-${oracao.id}`}
                  className="rounded-full border border-line bg-elevated px-4 py-2 text-xs font-semibold text-muted transition hover:border-stone-300 hover:text-ink active:scale-95 dark:hover:border-stone-500"
                >
                  {aberta ? "Fechar oração" : "Ver oração"}
                </button>
              </div>

              {aberta && (
                <div
                  id={`oracao-${oracao.id}`}
                  className="fade-in mt-4 rounded-xl bg-elevated p-4 ring-1 ring-line/70"
                >
                  <p className="font-serif text-[15px] italic leading-relaxed text-muted">
                    “{oracao.texto}”
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}

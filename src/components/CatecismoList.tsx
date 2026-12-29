"use client";

import { useMemo, useState } from "react";
import { catecismo } from "@/data/catecismo";

export default function CatecismoList() {
  const [abertas, setAbertas] = useState<string[]>([]);

  const todasAbertas = useMemo(
    () => catecismo.length > 0 && abertas.length === catecismo.length,
    [abertas]
  );

  function alternar(id: string) {
    setAbertas((atuais) =>
      atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id]
    );
  }

  function alternarTodas() {
    setAbertas(todasAbertas ? [] : catecismo.map((item) => item.id));
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-subtle">
          {catecismo.length} perguntas e respostas do Catecismo Breve de Westminster (1647).
        </p>
        <button
          type="button"
          onClick={alternarTodas}
          className="rounded-full border border-line bg-card px-4 py-2 text-xs font-semibold text-muted transition hover:border-stone-300 hover:text-ink active:scale-95 dark:hover:border-stone-500"
        >
          {todasAbertas ? "Ocultar todas as respostas" : "Revelar todas as respostas"}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {catecismo.map((item, indice) => {
          const aberta = abertas.includes(item.id);
          return (
            <article
              key={item.id}
              className="flex h-full flex-col rounded-2xl bg-card p-5 shadow-sm ring-1 ring-line"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xs font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
                    {indice + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-indigo-600 dark:text-indigo-300">
                      Pergunta {indice + 1}
                    </p>
                    <h2 className="mt-1 font-serif text-lg font-semibold leading-snug text-ink">
                      {item.pergunta}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => alternar(item.id)}
                  aria-expanded={aberta}
                  aria-controls={`resposta-${item.id}`}
                  className="shrink-0 rounded-full border border-line bg-elevated px-3 py-1.5 text-[11px] font-semibold text-muted transition hover:border-stone-300 hover:text-ink active:scale-95 dark:hover:border-stone-500"
                >
                  {aberta ? "Ocultar" : "Ver resposta"}
                </button>
              </div>

              {aberta && (
                <div
                  id={`resposta-${item.id}`}
                  className="fade-in mt-4 rounded-xl bg-elevated p-4 ring-1 ring-line/70"
                >
                  <p className="text-sm leading-relaxed text-muted">{item.resposta}</p>
                  <p className="mt-2 text-[11px] font-medium text-subtle">{item.fonte}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}

"use client";

import { useMemo } from "react";
import { planoLeitura } from "@/data/planoLeitura";
import { useLocalStorage } from "@/lib/useLocalStorage";

export default function PlanoLeituraList() {
  const [concluidos, setConcluidos, carregado] = useLocalStorage<number[]>(
    "cristao:plano-leitura",
    []
  );

  const diasValidos = useMemo(() => {
    const dias = new Set(planoLeitura.map((d) => d.dia));
    return concluidos.filter((dia) => dias.has(dia));
  }, [concluidos]);

  const percentual = Math.round((diasValidos.length / planoLeitura.length) * 100);

  function alternarDia(dia: number) {
    if (!carregado) return;
    setConcluidos((atuais) =>
      atuais.includes(dia) ? atuais.filter((d) => d !== dia) : [...atuais, dia]
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-card p-5 shadow-sm ring-1 ring-line">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-subtle">
              Seu progresso
            </p>
            <p className="mt-1 flex items-baseline gap-2 text-ink">
              <span className="text-3xl font-bold tracking-tight">{diasValidos.length}</span>
              <span className="text-sm font-medium text-muted">
                de {planoLeitura.length} dias concluídos
              </span>
            </p>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
            {percentual}% do plano
          </span>
        </div>
        <div
          className="mt-4 h-2.5 overflow-hidden rounded-full bg-elevated"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentual}
          aria-label="Progresso do plano de leitura"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${percentual}%` }}
          />
        </div>
        {diasValidos.length === planoLeitura.length && (
          <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            Plano concluído! Que tal recomeçar e reler com calma?
          </p>
        )}
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {planoLeitura.map((dia) => {
          const concluido = diasValidos.includes(dia.dia);
          return (
            <article
              key={dia.dia}
              className={`flex h-full flex-col rounded-2xl bg-card p-5 shadow-sm ring-1 transition ${
                concluido
                  ? "ring-emerald-300 dark:ring-emerald-400/30"
                  : "ring-line"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                      concluido
                        ? "bg-emerald-600 text-white"
                        : "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200"
                    }`}
                  >
                    {dia.dia}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-subtle">
                      Dia {dia.dia}
                    </p>
                    <h2 className="mt-0.5 font-serif text-lg font-semibold leading-snug text-ink">
                      {dia.titulo}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => alternarDia(dia.dia)}
                  disabled={!carregado}
                  aria-pressed={concluido}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold transition active:scale-95 disabled:opacity-60 ${
                    concluido
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "border border-line bg-elevated text-muted hover:border-stone-300 hover:text-ink dark:hover:border-stone-500"
                  }`}
                >
                  {concluido ? "Concluído ✓" : "Concluir"}
                </button>
              </div>

              <p className="mt-3 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                {dia.passagens.join("  •  ")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{dia.descricao}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

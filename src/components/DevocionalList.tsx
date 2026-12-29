"use client";

import { useMemo, useState } from "react";
import { devocionais } from "@/data/devocional";
import DevocionalCard from "@/components/DevocionalCard";
import FiltroBotoes from "@/components/FiltroBotoes";
import { useLocalStorage } from "@/lib/useLocalStorage";

function formatarData(data: string) {
  const [, mes, dia] = data.split("-");
  return `${dia}/${mes}`;
}

function formatarDataCompleta(data: string) {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function calcularSequencia(datas: string[]) {
  const unicas = [...new Set(datas)].sort();
  if (unicas.length === 0) return 0;

  let sequencia = 1;
  for (let i = unicas.length - 1; i > 0; i--) {
    const atual = Date.parse(`${unicas[i]}T00:00:00Z`);
    const anterior = Date.parse(`${unicas[i - 1]}T00:00:00Z`);
    if (atual - anterior === 86400000) {
      sequencia++;
    } else {
      break;
    }
  }
  return sequencia;
}

export default function DevocionalList() {
  const [diaSelecionado, setDiaSelecionado] = useState(formatarData(devocionais[0].data));
  const [lidos, setLidos, progressoCarregado] = useLocalStorage<string[]>(
    "cristao:devocionais-lidos",
    []
  );
  const [diario, setDiario] = useLocalStorage<Record<string, string>>(
    "cristao:diario-espiritual",
    {}
  );

  const opcoes = useMemo(() => devocionais.map((d) => formatarData(d.data)), []);
  const ativo = devocionais.find((d) => formatarData(d.data) === diaSelecionado) ?? devocionais[0];

  const lidosValidos = useMemo(() => {
    const datas = new Set(devocionais.map((d) => d.data));
    return lidos.filter((data) => datas.has(data));
  }, [lidos]);

  const sequencia = useMemo(() => calcularSequencia(lidosValidos), [lidosValidos]);
  const percentual = Math.round((lidosValidos.length / devocionais.length) * 100);
  const lidoAtivo = lidosValidos.includes(ativo.data);
  const textoDiario = diario[ativo.data] ?? "";

  const registros = useMemo(
    () =>
      Object.entries(diario)
        .filter(([, texto]) => texto.trim().length > 0)
        .sort(([dataA], [dataB]) => dataB.localeCompare(dataA)),
    [diario]
  );

  function selecionarDia(label: string) {
    if (devocionais.some((d) => formatarData(d.data) === label)) {
      setDiaSelecionado(label);
    }
  }

  function alternarLido() {
    if (!progressoCarregado) return;
    setLidos((atuais) =>
      atuais.includes(ativo.data)
        ? atuais.filter((data) => data !== ativo.data)
        : [...atuais, ativo.data]
    );
  }

  function atualizarDiario(texto: string) {
    setDiario((atual) => ({ ...atual, [ativo.data]: texto }));
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-card p-5 shadow-sm ring-1 ring-line">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-subtle">
              Sua sequência
            </p>
            <p className="mt-1 flex items-baseline gap-2 text-ink">
              <span className="text-3xl font-bold tracking-tight">{sequencia}</span>
              <span className="text-sm font-medium text-muted">
                {sequencia === 1 ? "dia seguido" : "dias seguidos"}
              </span>
              {sequencia > 0 && <span aria-hidden="true">🔥</span>}
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200">
            {lidosValidos.length} de {devocionais.length} devocionais lidos
          </span>
        </div>

        <div
          className="mt-4 h-2.5 overflow-hidden rounded-full bg-elevated"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentual}
          aria-label="Progresso semanal dos devocionais"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-500"
            style={{ width: `${percentual}%` }}
          />
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          {devocionais.map((d) => {
            const lido = lidosValidos.includes(d.data);
            return (
              <span
                key={d.id}
                title={`${formatarData(d.data)} — ${lido ? "lido" : "não lido"}`}
                className={`h-1.5 flex-1 rounded-full ${
                  lido ? "bg-emerald-500" : "bg-elevated"
                }`}
              />
            );
          })}
        </div>
        {sequencia === 0 && (
          <p className="mt-3 text-xs text-subtle">
            Marque o devocional de hoje como lido para começar sua sequência.
          </p>
        )}
      </section>

      <div>
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-subtle">
          Escolha o dia
        </p>
        <FiltroBotoes
          opcoes={opcoes}
          ativo={formatarData(ativo.data)}
          onChange={selecionarDia}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <DevocionalCard devocional={ativo} lido={lidoAtivo} onToggleLido={alternarLido} />
        </div>

        <aside className="lg:col-span-5">
          <section className="rounded-3xl bg-card p-5 shadow-sm ring-1 ring-line">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-bold text-ink">Diário espiritual</h2>
              <span className="text-[11px] text-subtle">Salvo neste dispositivo</span>
            </div>
            <p className="mt-1 text-xs text-subtle">
              {formatarDataCompleta(ativo.data)} — {ativo.titulo}
            </p>

            <textarea
              value={textoDiario}
              onChange={(evento) => atualizarDiario(evento.target.value)}
              rows={8}
              placeholder="O que Deus falou com você hoje? O que deseja lembrar ou agradecer?"
              className="mt-3 w-full resize-y rounded-2xl border border-line bg-elevated p-4 text-sm leading-relaxed text-ink outline-none transition placeholder:text-subtle focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:focus:border-indigo-400/60 dark:focus:ring-indigo-500/25"
            />

            <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-subtle">
              <span>{textoDiario.trim().length} caracteres</span>
              <span>
                {textoDiario.trim().length > 0
                  ? "Salvo automaticamente"
                  : "Nada escrito ainda"}
              </span>
            </div>

            {registros.length > 0 && (
              <div className="mt-5 border-t border-line pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-subtle">
                  Seus registros ({registros.length})
                </p>
                <ul className="mt-2 space-y-2">
                  {registros.map(([data, texto]) => {
                    const devocionalDoDia = devocionais.find((d) => d.data === data);
                    const emEdicao = data === ativo.data;
                    return (
                      <li key={data}>
                        <button
                          type="button"
                          onClick={() => {
                            if (devocionalDoDia) selecionarDia(formatarData(devocionalDoDia.data));
                          }}
                          className="w-full rounded-2xl border border-line bg-elevated p-3 text-left transition hover:border-indigo-300 dark:hover:border-indigo-400/40"
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                              {formatarDataCompleta(data)}
                              {devocionalDoDia ? ` — ${devocionalDoDia.titulo}` : ""}
                            </span>
                            {emEdicao && (
                              <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
                                Em edição
                              </span>
                            )}
                          </span>
                          <span className="mt-1 line-clamp-3 whitespace-pre-line text-xs leading-relaxed text-muted">
                            {texto}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

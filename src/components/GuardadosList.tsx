"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useFavoritos } from "@/components/FavoritesProvider";
import { versiculos } from "@/data/versiculos";
import { teologos } from "@/data/teologos";
import { livros } from "@/data/livros";
import { devocionais } from "@/data/devocional";
import VerseCard from "@/components/VerseCard";
import LivroCard from "@/components/LivroCard";
import CitacaoCard from "@/components/CitacaoCard";
import DevocionalCard from "@/components/DevocionalCard";
import FiltroBotoes from "@/components/FiltroBotoes";

const TIPOS = ["Todos", "Versículos", "Citações", "Livros", "Devocionais"];
type Tipo = (typeof TIPOS)[number];

export default function GuardadosList() {
  const { favoritos, carregado } = useFavoritos();
  const [tipo, setTipo] = useState<Tipo>("Todos");

  const versiculosSalvos = useMemo(
    () => versiculos.filter((v) => favoritos.includes(`versiculo:${v.id}`)),
    [favoritos]
  );

  const citacoesSalvas = useMemo(
    () =>
      teologos
        .flatMap((teologo) =>
          teologo.ensinamentos.map((ensino, index) => ({
            teologo,
            ensino,
            index,
            chave: `citacao:${teologo.id}:${index}`,
          }))
        )
        .filter((item) => favoritos.includes(item.chave)),
    [favoritos]
  );

  const livrosSalvos = useMemo(
    () => livros.filter((l) => favoritos.includes(`livro:${l.id}`)),
    [favoritos]
  );

  const devocionaisSalvos = useMemo(
    () => devocionais.filter((d) => favoritos.includes(`devocional:${d.id}`)),
    [favoritos]
  );

  const total =
    versiculosSalvos.length +
    citacoesSalvas.length +
    livrosSalvos.length +
    devocionaisSalvos.length;

  if (!carregado) {
    return (
      <div className="rounded-2xl bg-card p-8 text-center text-sm text-subtle ring-1 ring-line">
        Carregando seus guardados...
      </div>
    );
  }

  if (total === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-card p-10 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500 dark:bg-rose-500/15 dark:text-rose-300">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
          >
            <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z" />
          </svg>
        </span>
        <h2 className="mt-4 font-serif text-xl font-semibold text-ink">
          Você ainda não guardou nada
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
          Toque no coração em versículos, citações, livros ou devocionais para encontrá-los
          aqui quando quiser.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            href="/versiculos"
            className="rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900"
          >
            Explorar versículos
          </Link>
          <Link
            href="/teologos"
            className="rounded-full border border-line bg-elevated px-4 py-2 text-xs font-semibold text-muted transition hover:text-ink"
          >
            Ver teólogos
          </Link>
          <Link
            href="/livros"
            className="rounded-full border border-line bg-elevated px-4 py-2 text-xs font-semibold text-muted transition hover:text-ink"
          >
            Ver livros
          </Link>
        </div>
      </div>
    );
  }

  const mostrar = (categoria: Exclude<Tipo, "Todos">) => tipo === "Todos" || tipo === categoria;

  const categoriasDisponiveis: Exclude<Tipo, "Todos">[] = [
    "Versículos",
    "Citações",
    "Livros",
    "Devocionais",
  ];

  const faltandoNaCategoria =
    tipo !== "Todos" &&
    ((tipo === "Versículos" && versiculosSalvos.length === 0) ||
      (tipo === "Citações" && citacoesSalvas.length === 0) ||
      (tipo === "Livros" && livrosSalvos.length === 0) ||
      (tipo === "Devocionais" && devocionaisSalvos.length === 0));

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <FiltroBotoes
          opcoes={TIPOS}
          ativo={tipo}
          onChange={(valor) => setTipo(valor as Tipo)}
        />
        <span className="text-xs text-subtle">
          {total} {total === 1 ? "item guardado" : "itens guardados"}
        </span>
      </div>

      {faltandoNaCategoria && (
        <div className="fade-in mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-line bg-card p-5">
          <p className="text-sm text-muted">Nenhum item guardado nesta categoria.</p>
          <button
            type="button"
            onClick={() => setTipo("Todos")}
            className="rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition active:scale-95 dark:bg-stone-100 dark:text-stone-900"
          >
            Ver todos os guardados
          </button>
        </div>
      )}

      <div className="space-y-10">
        {categoriasDisponiveis.map((categoria) => {
          if (!mostrar(categoria)) return null;

          if (categoria === "Versículos" && versiculosSalvos.length > 0) {
            return (
              <section key={categoria} className="fade-in">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-subtle">
                  Versículos <span className="ml-1 text-subtle/70">{versiculosSalvos.length}</span>
                </h2>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {versiculosSalvos.map((versiculo) => (
                    <VerseCard key={versiculo.id} versiculo={versiculo} />
                  ))}
                </div>
              </section>
            );
          }

          if (categoria === "Citações" && citacoesSalvas.length > 0) {
            return (
              <section key={categoria} className="fade-in">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-subtle">
                  Citações <span className="ml-1 text-subtle/70">{citacoesSalvas.length}</span>
                </h2>
                <div className="grid gap-5 md:grid-cols-2">
                  {citacoesSalvas.map(({ teologo, ensino, index, chave }) => (
                    <article
                      key={chave}
                      className="flex h-full flex-col rounded-2xl bg-card p-5 shadow-sm ring-1 ring-line"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-ink">{teologo.nome}</h3>
                          <p className="mt-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                            {teologo.corrente}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-elevated px-2.5 py-1 text-[10px] font-medium text-subtle">
                          {teologo.periodo}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-1 flex-col">
                        <CitacaoCard teologo={teologo} ensino={ensino} index={index} />
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          }

          if (categoria === "Livros" && livrosSalvos.length > 0) {
            return (
              <section key={categoria} className="fade-in">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-subtle">
                  Livros <span className="ml-1 text-subtle/70">{livrosSalvos.length}</span>
                </h2>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {livrosSalvos.map((livro) => (
                    <LivroCard key={livro.id} livro={livro} />
                  ))}
                </div>
              </section>
            );
          }

          if (categoria === "Devocionais" && devocionaisSalvos.length > 0) {
            return (
              <section key={categoria} className="fade-in">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-subtle">
                  Devocionais{" "}
                  <span className="ml-1 text-subtle/70">{devocionaisSalvos.length}</span>
                </h2>
                <div className="grid gap-5 xl:grid-cols-2">
                  {devocionaisSalvos.map((devocional) => (
                    <DevocionalCard key={devocional.id} devocional={devocional} />
                  ))}
                </div>
              </section>
            );
          }

          return null;
        })}
      </div>
    </>
  );
}

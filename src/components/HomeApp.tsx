"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { versiculos } from "@/data/versiculos";
import { teologos } from "@/data/teologos";
import { livros } from "@/data/livros";
import { devocionais } from "@/data/devocional";
import { catecismo } from "@/data/catecismo";
import { hinos } from "@/data/hinos";
import { oracoes } from "@/data/oracoes";
import { planoLeitura } from "@/data/planoLeitura";
import FavoriteButton from "@/components/FavoriteButton";
import OuvirBotao from "@/components/OuvirBotao";
import ShareButton from "@/components/ShareButton";
import { useFavoritos } from "@/components/FavoritesProvider";

const citacoes = teologos.flatMap((teologo) =>
  teologo.ensinamentos.map((ensino, index) => ({
    ...ensino,
    teologo,
    chave: `citacao:${teologo.id}:${index}`,
  }))
);

function indiceDoDia(agora: Date, total: number) {
  const inicioAno = new Date(agora.getFullYear(), 0, 0);
  const diaDoAno = Math.floor((agora.getTime() - inicioAno.getTime()) / 86400000);
  return diaDoAno % total;
}

function aleatorioDiferente(atual: number, total: number) {
  if (total <= 1) return 0;
  let proximo = atual;
  while (proximo === atual) {
    proximo = Math.floor(Math.random() * total);
  }
  return proximo;
}

function saudacaoPorHora(hora: number) {
  if (hora >= 5 && hora < 12) return "Bom dia";
  if (hora >= 12 && hora < 18) return "Boa tarde";
  return "Boa noite";
}

export default function HomeApp() {
  const [versiculoIdx, setVersiculoIdx] = useState(0);
  const [citacaoIdx, setCitacaoIdx] = useState(0);
  const [livroIdx, setLivroIdx] = useState(0);
  const [devocionalIdx, setDevocionalIdx] = useState(0);
  const [catecismoIdx, setCatecismoIdx] = useState(0);
  const [hinoIdx, setHinoIdx] = useState(0);
  const [hoje, setHoje] = useState("");
  const [saudacao, setSaudacao] = useState("Paz seja com você");
  const { favoritos } = useFavoritos();

  useEffect(() => {
    startTransition(() => {
      const agora = new Date();
      setVersiculoIdx(indiceDoDia(agora, versiculos.length));
      setCitacaoIdx(indiceDoDia(agora, citacoes.length));
      setLivroIdx(indiceDoDia(agora, livros.length));
      setDevocionalIdx(indiceDoDia(agora, devocionais.length));
      setCatecismoIdx(indiceDoDia(agora, catecismo.length));
      setHinoIdx(indiceDoDia(agora, hinos.length));
      setSaudacao(saudacaoPorHora(agora.getHours()));
      setHoje(
        agora.toLocaleDateString("pt-BR", {
          weekday: "long",
          day: "numeric",
          month: "long",
        })
      );
    });
  }, []);

  const versiculo = versiculos[versiculoIdx] ?? versiculos[0];
  const citacao = citacoes[citacaoIdx] ?? citacoes[0];
  const livro = livros[livroIdx] ?? livros[0];
  const devocional = devocionais[devocionalIdx] ?? devocionais[0];
  const catecismoItem = catecismo[catecismoIdx] ?? catecismo[0];
  const hino = hinos[hinoIdx] ?? hinos[0];

  const iniciais = useMemo(
    () =>
      citacao.teologo.nome
        .split(" ")
        .filter((p) => p.length > 2)
        .slice(0, 2)
        .map((p) => p[0])
        .join(""),
    [citacao.teologo.nome]
  );

  const atalhos = [
    {
      href: "/versiculos",
      titulo: "Versículos",
      descricao: `${versiculos.length} passagens por tema e sentimento`,
      icone: "📖",
      cor: "bg-indigo-100 dark:bg-indigo-500/15",
    },
    {
      href: "/devocional",
      titulo: "Devocional",
      descricao: `${devocionais.length} dias com diário espiritual`,
      icone: "🕊️",
      cor: "bg-amber-100 dark:bg-amber-500/15",
    },
    {
      href: "/teologos",
      titulo: "Teólogos",
      descricao: `${teologos.length} clássicos com fontes`,
      icone: "✍️",
      cor: "bg-rose-100 dark:bg-rose-500/15",
    },
    {
      href: "/livros",
      titulo: "Livros",
      descricao: `${livros.length} obras recomendadas`,
      icone: "📚",
      cor: "bg-emerald-100 dark:bg-emerald-500/15",
    },
    {
      href: "/catecismo",
      titulo: "Catecismo",
      descricao: `${catecismo.length} perguntas e respostas`,
      icone: "📜",
      cor: "bg-violet-100 dark:bg-violet-500/15",
    },
    {
      href: "/oracoes",
      titulo: "Orações",
      descricao: `${oracoes.length} orações por situação`,
      icone: "🙏",
      cor: "bg-orange-100 dark:bg-orange-500/15",
    },
    {
      href: "/hinos",
      titulo: "Hinos",
      descricao: `${hinos.length} hinos clássicos`,
      icone: "🎵",
      cor: "bg-sky-100 dark:bg-sky-500/15",
    },
    {
      href: "/plano-leitura",
      titulo: "Plano de leitura",
      descricao: `${planoLeitura.length} dias na Palavra`,
      icone: "🗓️",
      cor: "bg-teal-100 dark:bg-teal-500/15",
    },
    {
      href: "/guardados",
      titulo: "Meus guardados",
      descricao:
        favoritos.length === 0
          ? "Sua coleção de favoritos"
          : `${favoritos.length} ${favoritos.length === 1 ? "item guardado" : "itens guardados"}`,
      icone: "❤️",
      cor: "bg-pink-100 dark:bg-pink-500/15",
    },
  ];

  function trocarVersiculo() {
    setVersiculoIdx((i) => (i + 1) % versiculos.length);
  }

  function trocarCitacao() {
    setCitacaoIdx((i) => (i + 1) % citacoes.length);
  }

  function trocarLivro() {
    setLivroIdx((i) => (i + 1) % livros.length);
  }

  function trocarCatecismo() {
    setCatecismoIdx((i) => (i + 1) % catecismo.length);
  }

  function trocarHino() {
    setHinoIdx((i) => (i + 1) % hinos.length);
  }

  function surpreender() {
    setVersiculoIdx((i) => aleatorioDiferente(i, versiculos.length));
    setCitacaoIdx((i) => aleatorioDiferente(i, citacoes.length));
    setLivroIdx((i) => aleatorioDiferente(i, livros.length));
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
            Cristão Devocional
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {saudacao}
          </h1>
          <p className="mt-1 text-sm text-subtle first-letter:uppercase">{hoje || "Hoje"}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={surpreender}
            className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-xs font-semibold text-ink shadow-sm ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-md active:scale-95"
          >
            <span aria-hidden="true">✨</span>
            Surpreenda-me
          </button>
          <span className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-lg font-bold text-white shadow-lg shadow-indigo-600/20 sm:flex">
            ✝
          </span>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="fade-in overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-800 to-slate-900 p-6 text-white shadow-lg shadow-indigo-900/15 sm:p-8 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-200">
              Versículo do dia
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-indigo-100">
              {versiculo.tema}
            </span>
          </div>
          <blockquote
            key={versiculo.id}
            aria-live="polite"
            className="fade-in mt-5 font-serif text-2xl leading-relaxed text-indigo-50"
          >
            “{versiculo.texto}”
          </blockquote>
          <p className="mt-5 text-sm font-semibold text-indigo-100">{versiculo.referencia}</p>
          <p className="text-xs text-indigo-300">{versiculo.versao}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={trocarVersiculo}
              className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/25 active:scale-95"
            >
              Trocar versículo
            </button>
            <FavoriteButton id={`versiculo:${versiculo.id}`} variante="escuro" />
            <OuvirBotao
              texto={`${versiculo.texto} — ${versiculo.referencia}, ${versiculo.versao}.`}
              variante="escuro"
            />
            <ShareButton
              titulo={`${versiculo.referencia} (${versiculo.versao})`}
              texto={`“${versiculo.texto}” — ${versiculo.referencia} (${versiculo.versao})`}
              variante="escuro"
            />
          </div>
        </section>

        <section className="fade-in flex h-full flex-col rounded-3xl bg-card p-6 shadow-sm ring-1 ring-line lg:col-span-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-sm font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
                {iniciais}
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-300">
                  Reflexão do teólogo
                </p>
                <p className="text-sm font-semibold text-ink">{citacao.teologo.nome}</p>
                <p className="text-[11px] text-subtle">{citacao.teologo.corrente}</p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-elevated px-2.5 py-1 text-[10px] font-medium text-subtle">
              {citacao.teologo.periodo}
            </span>
          </div>

          <div key={citacao.chave} className="fade-in">
            <blockquote className="mt-5 border-l-2 border-amber-400 pl-4 font-serif text-lg leading-relaxed text-ink">
              “{citacao.texto}”
            </blockquote>
            <p className="mt-3 text-xs text-subtle">— {citacao.fonte}</p>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
            <FavoriteButton id={citacao.chave} />
            <OuvirBotao
              texto={`${citacao.texto} — ${citacao.teologo.nome}, ${citacao.fonte}.`}
            />
            <ShareButton
              titulo={`${citacao.teologo.nome} — ${citacao.fonte}`}
              texto={`“${citacao.texto}” — ${citacao.teologo.nome}, ${citacao.fonte}`}
            />
            <button
              type="button"
              onClick={trocarCitacao}
              className="ml-auto rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100 active:scale-95 dark:bg-amber-500/15 dark:text-amber-200 dark:hover:bg-amber-500/25"
            >
              Outra reflexão
            </button>
          </div>
        </section>

        <section className="fade-in flex h-full flex-col rounded-3xl bg-card p-6 shadow-sm ring-1 ring-line lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-700 dark:text-emerald-300">
              Livro recomendado
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200">
              {livro.categoria}
            </span>
          </div>

          <div key={livro.id} className="fade-in mt-5 flex flex-1 gap-5">
            <div className="flex h-36 w-24 shrink-0 flex-col justify-between rounded-xl bg-gradient-to-br from-emerald-700 to-teal-900 p-3 text-white shadow-md">
              <span className="font-serif text-2xl leading-none opacity-80">“</span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-200">
                  {livro.anoPublicacao}
                </p>
                <p className="mt-1 line-clamp-3 text-xs font-semibold leading-tight">
                  {livro.titulo}
                </p>
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-xl font-semibold leading-snug text-ink">
                {livro.titulo}
              </h2>
              <p className="mt-1 text-sm font-medium text-muted">{livro.autor}</p>
              <p className="mt-3 text-sm leading-relaxed text-subtle">{livro.descricao}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <Link
              href="/livros"
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-300 dark:hover:text-emerald-200"
            >
              Ver biblioteca →
            </Link>
            <div className="ml-auto flex flex-wrap items-center gap-2">
              <FavoriteButton id={`livro:${livro.id}`} />
              <ShareButton
                titulo={livro.titulo}
                texto={`“${livro.titulo}”, de ${livro.autor}${
                  livro.anoPublicacao ? ` (${livro.anoPublicacao})` : ""
                }. ${livro.descricao}`}
              />
              <button
                type="button"
                onClick={trocarLivro}
                className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 active:scale-95 dark:bg-emerald-500/15 dark:text-emerald-200 dark:hover:bg-emerald-500/25"
              >
                Outro livro
              </button>
            </div>
          </div>
        </section>

        <section className="fade-in flex h-full flex-col rounded-3xl bg-amber-50/80 p-6 ring-1 ring-amber-200/70 dark:bg-amber-500/[0.08] dark:ring-amber-400/20 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-amber-800 dark:text-amber-300">
              Devocional de hoje
            </span>
            <Link
              href="/devocional"
              className="text-xs font-semibold text-amber-800 hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-200"
            >
              Abrir →
            </Link>
          </div>

          <div key={devocional.id} className="fade-in">
            <h2 className="mt-2 font-serif text-xl font-semibold text-ink">
              {devocional.titulo}
            </h2>
            <p className="mt-3 text-sm italic leading-relaxed text-muted">
              “{devocional.versiculoTexto}”
            </p>
            <p className="mt-1 text-xs font-medium text-subtle">— {devocional.versiculo}</p>
            <div className="mt-4 rounded-2xl bg-card/80 p-4 ring-1 ring-amber-200/50 dark:ring-amber-400/15">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                Oração
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{devocional.oracao}</p>
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
            <FavoriteButton id={`devocional:${devocional.id}`} />
            <OuvirBotao
              texto={`${devocional.titulo}. ${devocional.versiculoTexto}. Oração: ${devocional.oracao}`}
            />
            <ShareButton
              titulo={`${devocional.titulo} — Devocional`}
              texto={`“${devocional.versiculoTexto}” — ${devocional.versiculo}\n\n${devocional.reflexao}\n\nOração: ${devocional.oracao}`}
            />
          </div>
        </section>

        <section className="fade-in flex h-full flex-col rounded-3xl bg-card p-6 shadow-sm ring-1 ring-line lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-indigo-600 dark:text-indigo-300">
              Catecismo do dia
            </span>
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-medium text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
              {catecismoItem.fonte.split(", ").pop()}
            </span>
          </div>

          <div key={catecismoItem.id} className="fade-in">
            <h2 className="mt-4 font-serif text-xl font-semibold leading-snug text-ink">
              {catecismoItem.pergunta}
            </h2>
            <p className="mt-3 rounded-2xl bg-elevated p-4 text-sm leading-relaxed text-muted ring-1 ring-line/70">
              {catecismoItem.resposta}
            </p>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
            <Link
              href="/catecismo"
              className="text-xs font-semibold text-indigo-700 hover:text-indigo-800 dark:text-indigo-300 dark:hover:text-indigo-200"
            >
              Ver todas as perguntas →
            </Link>
            <button
              type="button"
              onClick={trocarCatecismo}
              className="ml-auto rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100 active:scale-95 dark:bg-indigo-500/15 dark:text-indigo-200 dark:hover:bg-indigo-500/25"
            >
              Outra pergunta
            </button>
          </div>
        </section>

        <section className="fade-in flex h-full flex-col rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 p-6 shadow-sm ring-1 ring-amber-200/70 dark:from-amber-500/10 dark:to-orange-500/5 dark:ring-amber-400/20 lg:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-300">
              Hino do dia
            </span>
            <span className="rounded-full bg-card/70 px-2.5 py-1 text-[10px] font-medium text-subtle dark:bg-white/5">
              {hino.ano}
            </span>
          </div>

          <div key={hino.id} className="fade-in">
            <h2 className="mt-3 font-serif text-xl font-semibold text-ink">{hino.titulo}</h2>
            <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300">
              {hino.autor}
            </p>
            <p className="mt-4 whitespace-pre-line font-serif text-[15px] italic leading-relaxed text-muted">
              “{hino.estrofe}”
            </p>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
            <Link
              href="/hinos"
              className="text-xs font-semibold text-amber-800 hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-200"
            >
              Ver hinos →
            </Link>
            <button
              type="button"
              onClick={trocarHino}
              className="ml-auto rounded-full bg-card/80 px-4 py-2 text-xs font-semibold text-amber-800 ring-1 ring-amber-200/70 transition hover:bg-card active:scale-95 dark:bg-white/5 dark:text-amber-200 dark:ring-amber-400/20"
            >
              Outro hino
            </button>
          </div>
        </section>

        <section className="lg:col-span-12">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-subtle">Explore</h2>
            <span className="text-xs text-subtle">Mais para sua caminhada</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {atalhos.map((atalho) => (
              <Link
                key={atalho.href}
                href={atalho.href}
                className="rounded-2xl bg-card p-5 shadow-sm ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${atalho.cor}`}
                >
                  {atalho.icone}
                </span>
                <p className="mt-3 text-sm font-semibold text-ink">{atalho.titulo}</p>
                <p className="text-xs text-subtle">{atalho.descricao}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <p className="mt-10 text-center text-[11px] text-subtle">
        “Lâmpada para os meus pés é tua palavra” — Salmo 119:105
      </p>
    </main>
  );
}

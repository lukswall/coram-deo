import type { Livro } from "@/lib/types";
import FavoriteButton from "@/components/FavoriteButton";
import ShareButton from "@/components/ShareButton";

export default function LivroCard({ livro }: { livro: Livro }) {
  const textoCompartilhar = `“${livro.titulo}”, de ${livro.autor}${
    livro.anoPublicacao ? ` (${livro.anoPublicacao})` : ""
  }. ${livro.descricao}`;

  return (
    <article className="flex h-full gap-4 rounded-2xl bg-card p-4 shadow-sm ring-1 ring-line">
      <div className="flex h-32 w-20 shrink-0 flex-col justify-between rounded-xl bg-gradient-to-br from-emerald-700 to-teal-900 p-3 text-white shadow-md">
        <span className="font-serif text-2xl leading-none opacity-80">“</span>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-200">
            {livro.anoPublicacao}
          </p>
          <p className="mt-1 line-clamp-3 text-xs font-semibold leading-tight">{livro.titulo}</p>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-serif text-lg font-semibold leading-snug text-ink">
            {livro.titulo}
          </h2>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200">
            {livro.categoria}
          </span>
        </div>
        <p className="mt-1 text-sm font-medium text-muted">{livro.autor}</p>
        <p className="mb-3 mt-2 text-xs leading-relaxed text-subtle">{livro.descricao}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-3">
          <FavoriteButton id={`livro:${livro.id}`} />
          <ShareButton titulo={livro.titulo} texto={textoCompartilhar} />
        </div>
      </div>
    </article>
  );
}

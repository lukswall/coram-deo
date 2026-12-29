import type { Devocional } from "@/lib/types";
import FavoriteButton from "@/components/FavoriteButton";
import OuvirBotao from "@/components/OuvirBotao";
import ShareButton from "@/components/ShareButton";

type DevocionalCardProps = {
  devocional: Devocional;
  lido?: boolean;
  onToggleLido?: () => void;
};

export default function DevocionalCard({
  devocional,
  lido = false,
  onToggleLido,
}: DevocionalCardProps) {
  const textoOuvir = `${devocional.titulo}. ${devocional.versiculoTexto} — ${devocional.versiculo}. ${devocional.reflexao} Oração: ${devocional.oracao}`;
  const textoCompartilhar = `“${devocional.versiculoTexto}” — ${devocional.versiculo}\n\n${devocional.reflexao}\n\nOração: ${devocional.oracao}`;

  return (
    <article className="fade-in rounded-3xl bg-amber-50/80 p-5 ring-1 ring-amber-200/70 dark:bg-amber-500/[0.08] dark:ring-amber-400/20">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-xl font-semibold text-ink">{devocional.titulo}</h2>
        <span className="text-xs font-medium text-amber-800 dark:text-amber-300">
          {devocional.data}
        </span>
      </div>

      <blockquote className="mt-4 rounded-2xl bg-card/80 p-4 ring-1 ring-amber-200/50 dark:ring-amber-400/15">
        <p className="font-serif text-[16px] italic leading-relaxed text-ink">
          “{devocional.versiculoTexto}”
        </p>
        <p className="mt-2 text-xs font-semibold text-subtle">— {devocional.versiculo}</p>
      </blockquote>

      <p className="mt-4 text-sm leading-relaxed text-muted">{devocional.reflexao}</p>

      <div className="mt-4 rounded-2xl bg-card/80 p-4 ring-1 ring-amber-200/50 dark:ring-amber-400/15">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
          Oração
        </p>
        <p className="mt-1 text-sm leading-relaxed text-muted">{devocional.oracao}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-amber-200/70 pt-4 dark:border-amber-400/15">
        <FavoriteButton id={`devocional:${devocional.id}`} />
        <OuvirBotao texto={textoOuvir} />
        <ShareButton
          titulo={`${devocional.titulo} — Devocional`}
          texto={textoCompartilhar}
        />
        {onToggleLido && (
          <button
            type="button"
            onClick={onToggleLido}
            aria-pressed={lido}
            className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition active:scale-95 ${
              lido
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-400/30 dark:hover:bg-emerald-500/25"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="m5 12 4.5 4.5L19 7" />
            </svg>
            {lido ? "Lido" : "Marcar como lido"}
          </button>
        )}
      </div>
    </article>
  );
}

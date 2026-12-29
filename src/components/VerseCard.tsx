import type { Versiculo } from "@/lib/types";
import FavoriteButton from "@/components/FavoriteButton";
import OuvirBotao from "@/components/OuvirBotao";
import ShareButton from "@/components/ShareButton";

export default function VerseCard({ versiculo }: { versiculo: Versiculo }) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-card p-5 shadow-sm ring-1 ring-line">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-bold text-indigo-800 dark:text-indigo-300">
          {versiculo.referencia}
        </h2>
        <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-200">
          {versiculo.tema}
        </span>
      </div>
      <p className="mt-3 font-serif text-[17px] leading-relaxed text-ink">
        “{versiculo.texto}”
      </p>
      <p className="mb-4 mt-3 text-[11px] text-subtle">{versiculo.versao}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <FavoriteButton id={`versiculo:${versiculo.id}`} />
        <OuvirBotao
          texto={`${versiculo.texto} — ${versiculo.referencia}, ${versiculo.versao}.`}
        />
        <ShareButton
          titulo={`${versiculo.referencia} (${versiculo.versao})`}
          texto={`“${versiculo.texto}” — ${versiculo.referencia} (${versiculo.versao})`}
        />
      </div>
    </article>
  );
}

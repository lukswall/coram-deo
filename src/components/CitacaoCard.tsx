import type { Citacao, Teologo } from "@/lib/types";
import FavoriteButton from "@/components/FavoriteButton";
import ShareButton from "@/components/ShareButton";

type CitacaoCardProps = {
  teologo: Teologo;
  ensino: Citacao;
  index: number;
};

export default function CitacaoCard({ teologo, ensino, index }: CitacaoCardProps) {
  return (
    <div className="flex flex-1 flex-col rounded-xl bg-elevated p-4 ring-1 ring-line/70">
      <blockquote className="font-serif text-[15px] italic leading-relaxed text-ink">
        “{ensino.texto}”
      </blockquote>
      <p className="mt-2 text-[11px] font-medium text-subtle">— {ensino.fonte}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
        <FavoriteButton id={`citacao:${teologo.id}:${index}`} />
        <ShareButton
          titulo={`${teologo.nome} — ${ensino.fonte}`}
          texto={`“${ensino.texto}” — ${teologo.nome}, ${ensino.fonte}`}
        />
      </div>
    </div>
  );
}

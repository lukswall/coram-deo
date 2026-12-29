import type { Teologo } from "@/lib/types";
import CitacaoCard from "@/components/CitacaoCard";

export default function TeologoCard({ teologo }: { teologo: Teologo }) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-card p-5 shadow-sm ring-1 ring-line">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-ink">{teologo.nome}</h2>
          <p className="mt-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
            {teologo.corrente}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-elevated px-2.5 py-1 text-[10px] font-medium text-subtle">
          {teologo.periodo}
        </span>
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-3">
        {teologo.ensinamentos.map((ensino, index) => (
          <CitacaoCard key={index} teologo={teologo} ensino={ensino} index={index} />
        ))}
      </div>
    </article>
  );
}

import { hinos } from "@/data/hinos";
import ShareButton from "@/components/ShareButton";

export default function HinosPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          Louvor que atravessa gerações
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Hinos clássicos</h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
          Estrofes de hinos cristãos de domínio público para acompanhar sua devoção.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {hinos.map((hino) => (
          <article
            key={hino.id}
            className="flex h-full flex-col rounded-3xl bg-card p-6 shadow-sm ring-1 ring-line"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-semibold leading-snug text-ink">
                  {hino.titulo}
                </h2>
                <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300">
                  {hino.autor} · {hino.ano}
                </p>
              </div>
              <span className="text-2xl" aria-hidden="true">
                🎵
              </span>
            </div>

            <p className="mt-4 whitespace-pre-line font-serif text-[17px] italic leading-relaxed text-muted">
              “{hino.estrofe}”
            </p>

            <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-4">
              <ShareButton
                titulo={`${hino.titulo} — ${hino.autor}`}
                texto={`“${hino.estrofe}”\n\n— ${hino.titulo}, ${hino.autor} (${hino.ano})`}
              />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

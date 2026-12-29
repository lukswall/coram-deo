import DevocionalList from "@/components/DevocionalList";

export default function DevocionalPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          Um dia de cada vez
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Devocional</h1>
        <p className="mt-1 text-sm text-muted">
          Escolha o dia, marque como lido e registre sua reflexão no diário espiritual.
        </p>
      </header>
      <DevocionalList />
    </main>
  );
}

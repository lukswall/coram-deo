import OracoesList from "@/components/OracoesList";

export default function OracoesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          Quando você não souber o que dizer
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Orações</h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
          Orações prontas para diferentes momentos do dia. Escolha uma situação e abra o card
          para orar.
        </p>
      </header>
      <OracoesList />
    </main>
  );
}

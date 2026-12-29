import TeologosList from "@/components/TeologosList";

export default function TeologosPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          Grandes nomes da fé
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Teólogos</h1>
        <p className="mt-1 text-sm text-muted">
          Citações diretas, com a fonte da obra — sem parafrasear.
        </p>
      </header>
      <TeologosList />
    </main>
  );
}

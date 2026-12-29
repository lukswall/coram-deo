import VersiculosList from "@/components/VersiculosList";

export default function VersiculosPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
          Palavra de Deus
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Versículos</h1>
        <p className="mt-1 text-sm text-muted">
          Filtre por tema ou sentimento e medite na Escritura.
        </p>
      </header>
      <VersiculosList />
    </main>
  );
}

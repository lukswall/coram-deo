import GuardadosList from "@/components/GuardadosList";

export default function GuardadosPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-300">
          Sua coleção
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Meus guardados</h1>
        <p className="mt-1 text-sm text-muted">
          Versículos, citações, livros e devocionais que você marcou com o coração.
        </p>
      </header>
      <GuardadosList />
    </main>
  );
}

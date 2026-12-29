import LivrosList from "@/components/LivrosList";

export default function LivrosPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
          Biblioteca
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">
          Livros recomendados
        </h1>
        <p className="mt-1 text-sm text-muted">
          Clássicos da fé para edificar sua caminhada.
        </p>
      </header>
      <LivrosList />
    </main>
  );
}

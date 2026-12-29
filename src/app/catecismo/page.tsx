import CatecismoList from "@/components/CatecismoList";

export default function CatecismoPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
          Fundamentos da fé
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">
          Catecismo Breve de Westminster
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
          Perguntas e respostas clássicas para conhecer, guardar e ensinar a doutrina cristã.
        </p>
      </header>
      <CatecismoList />
    </main>
  );
}

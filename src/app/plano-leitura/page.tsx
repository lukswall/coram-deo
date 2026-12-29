import PlanoLeituraList from "@/components/PlanoLeituraList";

export default function PlanoLeituraPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-12 pt-8 sm:px-6">
      <header className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-300">
          Sete dias na Palavra
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Plano de leitura</h1>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
          Uma semana de leituras bíblicas para fortalecer a fé. Marque cada dia conforme
          concluir.
        </p>
      </header>
      <PlanoLeituraList />
    </main>
  );
}

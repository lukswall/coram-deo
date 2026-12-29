type FiltroBotoesProps = {
  opcoes: string[];
  ativo: string;
  onChange: (valor: string) => void;
  className?: string;
};

export default function FiltroBotoes({
  opcoes,
  ativo,
  onChange,
  className = "",
}: FiltroBotoesProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {opcoes.map((opcao) => {
        const selecionado = opcao === ativo;
        return (
          <button
            key={opcao}
            type="button"
            onClick={() => onChange(opcao)}
            aria-pressed={selecionado}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
              selecionado
                ? "bg-stone-900 text-white shadow-sm dark:bg-stone-100 dark:text-stone-900"
                : "border border-line bg-card text-muted hover:border-stone-300 hover:text-ink dark:hover:border-stone-500"
            }`}
          >
            {opcao}
          </button>
        );
      })}
    </div>
  );
}

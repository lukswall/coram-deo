"use client";

import { useFavoritos } from "@/components/FavoritesProvider";

type FavoriteButtonProps = {
  id: string;
  variante?: "claro" | "escuro";
};

const base =
  "inline-flex items-center justify-center gap-1.5 rounded-full text-[11px] font-semibold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-60";

const classesClaro = {
  ativo:
    "border border-rose-200 bg-rose-50 px-3 py-1.5 text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200",
  inativo:
    "border border-line bg-elevated px-3 py-1.5 text-muted hover:border-stone-300 hover:text-ink dark:hover:border-stone-500",
};

const classesEscuro = {
  ativo: "bg-rose-500/90 px-3 py-2 text-xs text-white hover:bg-rose-500",
  inativo: "bg-white/15 px-3 py-2 text-xs text-white hover:bg-white/25",
};

export default function FavoriteButton({ id, variante = "claro" }: FavoriteButtonProps) {
  const { ehFavorito, alternarFavorito, carregado } = useFavoritos();
  const ativo = ehFavorito(id);
  const classes = variante === "escuro" ? classesEscuro : classesClaro;

  return (
    <button
      type="button"
      onClick={() => alternarFavorito(id)}
      disabled={!carregado}
      aria-pressed={ativo}
      aria-label={ativo ? "Remover dos guardados" : "Guardar nos favoritos"}
      className={`${base} ${ativo ? classes.ativo : classes.inativo}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill={ativo ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5"
      >
        <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10Z" />
      </svg>
      {ativo ? "Guardado" : "Guardar"}
    </button>
  );
}

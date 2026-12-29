"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useLocalStorage } from "@/lib/useLocalStorage";

type FavoritosContexto = {
  favoritos: string[];
  carregado: boolean;
  ehFavorito: (id: string) => boolean;
  alternarFavorito: (id: string) => void;
};

const FavoritosContext = createContext<FavoritosContexto | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos, carregado] = useLocalStorage<string[]>(
    "cristao:favoritos",
    []
  );

  const alternarFavorito = useCallback(
    (id: string) => {
      setFavoritos((atuais) =>
        atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id]
      );
    },
    [setFavoritos]
  );

  const valor = useMemo<FavoritosContexto>(
    () => ({
      favoritos,
      carregado,
      ehFavorito: (id: string) => favoritos.includes(id),
      alternarFavorito,
    }),
    [favoritos, carregado, alternarFavorito]
  );

  return <FavoritosContext.Provider value={valor}>{children}</FavoritosContext.Provider>;
}

export function useFavoritos() {
  const contexto = useContext(FavoritosContext);
  if (!contexto) {
    throw new Error("useFavoritos precisa estar dentro de FavoritesProvider.");
  }
  return contexto;
}

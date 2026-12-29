"use client";

import { startTransition, useEffect, useState, type Dispatch, type SetStateAction } from "react";

/**
 * Estado persistido em localStorage, seguro para SSR/hidratação.
 * A leitura acontece somente no cliente, após a montagem.
 */
export function useLocalStorage<T>(chave: string, valorInicial: T) {
  const [valor, setValor] = useState<T>(valorInicial);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    startTransition(() => {
      try {
        const salvo = window.localStorage.getItem(chave);
        if (salvo !== null) setValor(JSON.parse(salvo) as T);
      } catch {
        // localStorage indisponível ou JSON inválido: mantém o valor inicial.
      }
      setCarregado(true);
    });
  }, [chave]);

  useEffect(() => {
    if (!carregado) return;
    try {
      window.localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
      // Sem permissão ou cota excedida: segue apenas em memória.
    }
  }, [chave, valor, carregado]);

  return [valor, setValor as Dispatch<SetStateAction<T>>, carregado] as const;
}

"use client";

import { useMemo, useState } from "react";
import { livros } from "@/data/livros";
import LivroCard from "@/components/LivroCard";
import FiltroBotoes from "@/components/FiltroBotoes";

export default function LivrosList() {
  const [categoria, setCategoria] = useState("Todos");

  const categorias = useMemo(
    () => ["Todos", ...new Set(livros.map((l) => l.categoria))],
    []
  );
  const filtrados =
    categoria === "Todos" ? livros : livros.filter((l) => l.categoria === categoria);

  return (
    <>
      <FiltroBotoes
        opcoes={categorias}
        ativo={categoria}
        onChange={setCategoria}
        className="mb-6"
      />
      <div key={categoria} className="fade-in grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtrados.map((livro) => (
          <LivroCard key={livro.id} livro={livro} />
        ))}
      </div>
    </>
  );
}

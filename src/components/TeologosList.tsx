"use client";

import { useState } from "react";
import { teologos } from "@/data/teologos";
import TeologoCard from "@/components/TeologoCard";
import FiltroBotoes from "@/components/FiltroBotoes";

const GRUPOS = ["Todos", "Reformados", "Arminianos", "Clássicos"];

export default function TeologosList() {
  const [grupo, setGrupo] = useState("Todos");

  const filtrados =
    grupo === "Todos" ? teologos : teologos.filter((t) => t.grupo === grupo);

  return (
    <>
      <FiltroBotoes opcoes={GRUPOS} ativo={grupo} onChange={setGrupo} className="mb-6" />
      <div key={grupo} className="fade-in grid gap-6 md:grid-cols-2">
        {filtrados.map((teologo) => (
          <TeologoCard key={teologo.id} teologo={teologo} />
        ))}
      </div>
    </>
  );
}

export type Versiculo = {
  id: string;
  referencia: string;
  texto: string;
  versao: string;
  tema: string;
  sentimentos: string[];
};

export type Livro = {
  id: string;
  titulo: string;
  autor: string;
  descricao: string;
  anoPublicacao?: number;
  categoria: string;
};

export type Devocional = {
  id: string;
  data: string;
  titulo: string;
  versiculo: string;
  versiculoTexto: string;
  reflexao: string;
  oracao: string;
};

export type Citacao = {
  texto: string;
  fonte: string;
};

export type GrupoTeologo = "Reformados" | "Arminianos" | "Clássicos";

export type Teologo = {
  id: string;
  nome: string;
  corrente: string;
  grupo: GrupoTeologo;
  periodo: string;
  ensinamentos: Citacao[]; // citações diretas, sem parafrasear
};

export type CatecismoItem = {
  id: string;
  pergunta: string;
  resposta: string;
  fonte: string;
};

export type Hino = {
  id: string;
  titulo: string;
  autor: string;
  ano: number;
  estrofe: string;
};

export type Oracao = {
  id: string;
  situacao: string;
  titulo: string;
  texto: string;
  versiculo: string;
};

export type DiaLeitura = {
  dia: number;
  titulo: string;
  passagens: string[];
  descricao: string;
};

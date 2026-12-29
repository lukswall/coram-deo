# Cristão Devocional

Projeto simples em Next.js + TypeScript + Tailwind para ajudar o cristão no dia a dia.

## Conteúdo

- **Versículos**: 22 passagens bíblicas (Almeida Revista e Corrigida), filtráveis por tema e por sentimento ou ocasião (ansiedade, medo, luto, gratidão, decisão, cansaço etc.).
- **Devocional**: 7 devocionais diários com versículo, reflexão, oração, marcação de leitura, sequência, progresso semanal e diário espiritual.
- **Teólogos**: 11 teólogos (reformados, arminianos e clássicos) com citações diretas e fonte da obra, sem parafrasear, filtráveis por corrente.
- **Livros**: 11 obras clássicas (Calvino, Agostinho, Armínio, Bavinck, Chambers, Bunyan, Spurgeon, Owen, Edwards, Watson e Foxe), filtráveis por categoria.
- **Catecismo**: 12 perguntas e respostas do Catecismo Breve de Westminster (1647).
- **Orações**: 6 orações por situação (manhã, noite, gratidão, arrependimento, ansiedade e proteção).
- **Hinos**: 5 hinos clássicos de domínio público.
- **Plano de leitura**: 7 dias de leituras bíblicas com progresso.
- **Meus guardados**: versículos, citações, livros e devocionais favoritados.

## Recursos do app

- Visual em formato desktop, responsivo, com tema claro e escuro (preferência salva no navegador).
- Home com saudação por horário, versículo do dia, reflexão de teólogo, livro recomendado, devocional, catecismo e hino do dia.
- Botão **Surpreenda-me** para sortear versículo, reflexão e livro.
- Leitura em voz alta (Web Speech API) e compartilhamento nativo ou cópia do texto.
- Filtros por botões (sem barra de busca).
- Dados salvos apenas no `localStorage` do navegador: favoritos, devocionais lidos, diário, plano de leitura e tema. Não há backend nem banco de dados.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>.

## Estrutura

- `src/app/` — páginas (App Router): `/`, `/versiculos`, `/livros`, `/devocional`, `/teologos`, `/guardados`, `/catecismo`, `/oracoes`, `/hinos`, `/plano-leitura`.
- `src/components/` — cards, navegação, filtros e botões de ação.
- `src/data/` — conteúdo em arquivos TypeScript simples.
- `src/lib/` — tipos, hook de `localStorage` e estilos de botões.

## Build

```bash
npm run build
npm run start
```

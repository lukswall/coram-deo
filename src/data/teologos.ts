import type { Teologo } from "@/lib/types";

// Citações diretas de teólogos reformados, calvinistas, arminianos e clássicos.
// Cada citação traz a fonte da obra para não ser confundida com paráfrase.

export const teologos: Teologo[] = [
  {
    id: "t1",
    nome: "João Calvino",
    corrente: "Reformado / Calvinista",
    grupo: "Reformados",
    periodo: "1509-1564",
    ensinamentos: [
      {
        texto:
          "Quase toda a soma de nossa sabedoria consiste em duas partes: o conhecimento de Deus e o conhecimento de nós mesmos.",
        fonte: "Institutas da Religião Cristã, I.1.1",
      },
      {
        texto:
          "O livre-arbítrio não é suficiente para capacitar o homem a praticar boas obras, a menos que seja ajudado pela graça — na verdade, pela graça especial, que somente os eleitos recebem mediante a regeneração.",
        fonte: "Institutas da Religião Cristã, II.3.6",
      },
    ],
  },
  {
    id: "t2",
    nome: "Santo Agostinho",
    corrente: "Clássico / Pai da Igreja",
    grupo: "Clássicos",
    periodo: "354-430",
    ensinamentos: [
      {
        texto:
          "Grande és, Senhor, e digníssimo de louvor; grande é o teu poder, e a tua sabedoria não tem número.",
        fonte: "Confissões, I.1",
      },
      {
        texto: "Fizeste-nos para ti, e o nosso coração está inquieto enquanto não repousar em ti.",
        fonte: "Confissões, I.1",
      },
      {
        texto: "Tarde te amei, ó beleza tão antiga e tão nova, tarde te amei!",
        fonte: "Confissões, X.27.38",
      },
    ],
  },
  {
    id: "t3",
    nome: "Jacó Armínio",
    corrente: "Arminiano",
    grupo: "Arminianos",
    periodo: "1560-1609",
    ensinamentos: [
      {
        texto:
          "Deste modo, atribuo à graça o início, a continuidade e a consumação de todo o bem; e levo a sua influência tão longe que o homem, ainda que já regenerado, não pode, sem essa graça preveniente e excitante, acompanhante e cooperante, conceber, querer ou fazer bem algum, nem resistir a qualquer tentação má.",
        fonte: "Declaração de Sentimentos, sobre a graça de Deus (1608)",
      },
      {
        texto:
          "Pois toda a controvérsia se reduz à solução desta questão: a graça de Deus é certa força irresistível?",
        fonte: "Declaração de Sentimentos, sobre a graça de Deus (1608)",
      },
      {
        texto:
          "Em sua condição primitiva, ao sair das mãos do Criador, o homem foi dotado de tal porção de conhecimento, santidade e poder que o capacitava a entender, estimar, considerar, querer e praticar o verdadeiro bem, segundo o mandamento que lhe foi entregue. Contudo, nenhum desses atos poderia praticar, a não ser com a assistência da graça divina.",
        fonte: "Declaração de Sentimentos, sobre o livre-arbítrio (1608)",
      },
    ],
  },
  {
    id: "t4",
    nome: "Herman Bavinck",
    corrente: "Reformado / Calvinista",
    grupo: "Reformados",
    periodo: "1854-1921",
    ensinamentos: [
      {
        texto:
          "A graça serve, não para elevar os seres humanos a uma ordem sobrenatural, mas para libertá-los do pecado. A graça não se opõe à natureza, mas somente ao pecado.",
        fonte: "Teologia Dogmática Reformada, vol. 3, p. 577",
      },
      {
        texto:
          "A graça restaura a natureza e a eleva à sua máxima altura, mas não lhe acrescenta nenhum novo componente heterogêneo.",
        fonte: "Teologia Dogmática Reformada, vol. 3, p. 577",
      },
    ],
  },
  {
    id: "t5",
    nome: "Oswald Chambers",
    corrente: "Clássico / Devocional",
    grupo: "Clássicos",
    periodo: "1874-1917",
    ensinamentos: [
      {
        texto:
          "A fé nunca sabe para onde está sendo conduzida, mas ama e conhece Aquele que a conduz.",
        fonte: "Tudo Para Ele, 19 de março",
      },
      {
        texto:
          "A fé é confiança deliberada no caráter de Deus, cujos caminhos você pode não entender no momento.",
        fonte: "Tudo Para Ele",
      },
    ],
  },
  {
    id: "t6",
    nome: "C. H. Spurgeon",
    corrente: "Batista Reformado / Calvinista",
    grupo: "Reformados",
    periodo: "1834-1892",
    ensinamentos: [
      {
        texto: "A fé é obra da graça de Deus em nós.",
        fonte: "Tudo pela Graça, cap. 7",
      },
      {
        texto:
          "A graça é a primeira e a última causa eficiente da salvação; e a fé, essencial como é, é apenas uma parte importante da engrenagem que a graça emprega.",
        fonte: "Tudo pela Graça, cap. 7",
      },
    ],
  },
  {
    id: "t7",
    nome: "John Owen",
    corrente: "Puritano / Reformado",
    grupo: "Reformados",
    periodo: "1616-1683",
    ensinamentos: [
      {
        texto:
          "Mortificai, pois, o pecado; fazei disso o vosso trabalho diário; estai sempre nisso enquanto viverdes; não cesseis um só dia deste trabalho; matai o pecado, ou ele vos matará.",
        fonte: "A Mortificação do Pecado nos Crentes, cap. 2 (Obras, vol. 6, p. 9)",
      },
    ],
  },
  {
    id: "t8",
    nome: "Jonathan Edwards",
    corrente: "Puritano / Reformado",
    grupo: "Reformados",
    periodo: "1703-1758",
    ensinamentos: [
      {
        texto: "A verdadeira religião, em grande parte, consiste em santas afeições.",
        fonte: "Afetos Religiosos, Parte I",
      },
      {
        texto:
          "As santas afeições não são calor sem luz; antes, procedem sempre de alguma informação do entendimento, de alguma instrução espiritual que a mente recebe, de alguma luz ou conhecimento atual.",
        fonte: "Afetos Religiosos",
      },
    ],
  },
  {
    id: "t9",
    nome: "John Wesley",
    corrente: "Arminiano / Metodista",
    grupo: "Arminianos",
    periodo: "1703-1791",
    ensinamentos: [
      {
        texto:
          "Considero o mundo inteiro como a minha paróquia; quero dizer com isso que, em qualquer parte dele onde eu estiver, julgo ser meu dever declarar a todos os que quiserem ouvir as boas-novas da salvação.",
        fonte: "Diário, 11 de junho de 1739",
      },
    ],
  },
  {
    id: "t10",
    nome: "Thomas Watson",
    corrente: "Puritano / Presbiteriano",
    grupo: "Reformados",
    periodo: "1620-1686",
    ensinamentos: [
      {
        texto:
          "A justificação é uma misericórdia fiada das entranhas da livre graça. Deus não nos justifica porque somos dignos, mas, justificando-nos, faz-nos dignos.",
        fonte: "Um Corpo de Divindade, sobre a justificação",
      },
      {
        texto:
          "A fé busca tudo em Cristo e dá toda a glória a Cristo; é uma graça humilíssima.",
        fonte: "Um Corpo de Divindade, sobre o pacto de graça",
      },
    ],
  },
  {
    id: "t11",
    nome: "Blaise Pascal",
    corrente: "Clássico / Cristão",
    grupo: "Clássicos",
    periodo: "1623-1662",
    ensinamentos: [
      {
        texto: "Consola-te; tu não me buscarias se já não me tivesses encontrado.",
        fonte: "Pensamentos, 553 (ed. Brunschvicg)",
      },
      {
        texto: "O coração tem suas razões, que a própria razão não conhece.",
        fonte: "Pensamentos, 277 (ed. Brunschvicg)",
      },
    ],
  },
];

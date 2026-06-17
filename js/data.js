/* ============================================================================
 *  7 A 0 — EDIÇÃO CELESTE
 *  Base de dados dos elencos campeões do Cruzeiro.
 *
 *  Cada "título" funciona como uma "seleção sorteada" no jogo 7 a 0 original.
 *  Em vez de sortear uma seleção nacional + ano de Copa, sorteamos um
 *  elenco campeão do Cruzeiro (ano + competição). O jogador escolhe UM atleta
 *  daquele elenco e define em qual posição do seu time ele vai atuar.
 *
 *  Posições (categorias):
 *    GOL  - Goleiro
 *    LAT  - Lateral (direito ou esquerdo)
 *    ZAG  - Zagueiro
 *    VOL  - Volante
 *    MEI  - Meia / meio-campista
 *    ATA  - Atacante
 *
 *  "rating" é a nota do atleta (0-99) — exibida no modo Clássico e oculta
 *  no modo Almanaque, exatamente como no 7 a 0.
 * ========================================================================== */

const SQUADS = [
  {
    id: "1966",
    year: 1966,
    comp: "Taça Brasil",
    title: "Cruzeiro 1966 — Taça Brasil",
    desc: "O primeiro título nacional, batendo o Santos de Pelé na final.",
    players: [
      { name: "Raul",          pos: "GOL", rating: 82 },
      { name: "Pedro Paulo",   pos: "LAT", rating: 80 },
      { name: "Procópio",      pos: "LAT", rating: 79 },
      { name: "Zé Carlos",     pos: "ZAG", rating: 83 },
      { name: "Nilton",        pos: "ZAG", rating: 80 },
      { name: "Piazza",        pos: "VOL", rating: 91 },
      { name: "Zaqueu",        pos: "VOL", rating: 79 },
      { name: "Dirceu Lopes",  pos: "MEI", rating: 93 },
      { name: "Tostão",        pos: "ATA", rating: 95 },
      { name: "Natal",         pos: "ATA", rating: 82 },
      { name: "Hilton Oliveira",pos: "ATA", rating: 81 },
      { name: "Evaldo",        pos: "ATA", rating: 80 },
    ],
  },
  {
    id: "1976",
    year: 1976,
    comp: "Copa Libertadores",
    title: "Cruzeiro 1976 — Libertadores",
    desc: "Primeira Libertadores celeste, vencendo o River Plate no playoff.",
    players: [
      { name: "Raul Plassmann",  pos: "GOL", rating: 90 },
      { name: "Nelinho",         pos: "LAT", rating: 90 },
      { name: "Vanderlei",       pos: "LAT", rating: 81 },
      { name: "Osmar Guarnelli", pos: "ZAG", rating: 82 },
      { name: "Darci Menezes",   pos: "ZAG", rating: 80 },
      { name: "Piazza",          pos: "ZAG", rating: 90 },
      { name: "Zé Carlos",       pos: "VOL", rating: 82 },
      { name: "Eduardo",         pos: "VOL", rating: 84 },
      { name: "Joãozinho",       pos: "MEI", rating: 86 },
      { name: "Roberto Batata",  pos: "MEI", rating: 85 },
      { name: "Palhinha",        pos: "ATA", rating: 88 },
      { name: "Jairzinho",       pos: "ATA", rating: 89 },
    ],
  },
  {
    id: "1993",
    year: 1993,
    comp: "Copa do Brasil",
    title: "Cruzeiro 1993 — Copa do Brasil",
    desc: "Primeira Copa do Brasil, com um jovem Fenômeno começando a brilhar.",
    players: [
      { name: "Paulo César",   pos: "GOL", rating: 80 },
      { name: "Nonato",        pos: "LAT", rating: 81 },
      { name: "Celso",         pos: "LAT", rating: 78 },
      { name: "Adílson",       pos: "ZAG", rating: 82 },
      { name: "Ronaldo Guiaro",pos: "ZAG", rating: 80 },
      { name: "Douglas",       pos: "VOL", rating: 81 },
      { name: "Boiadeiro",     pos: "VOL", rating: 80 },
      { name: "Luís Fernando", pos: "MEI", rating: 82 },
      { name: "Charles",       pos: "MEI", rating: 82 },
      { name: "Ronaldo",       pos: "ATA", rating: 96 },
      { name: "Marquinhos",    pos: "ATA", rating: 81 },
    ],
  },
  {
    id: "1997",
    year: 1997,
    comp: "Copa Libertadores",
    title: "Cruzeiro 1997 — Libertadores",
    desc: "O bi continental, batendo o Sporting Cristal na grande final.",
    players: [
      { name: "Dida",            pos: "GOL", rating: 89 },
      { name: "Vítor",           pos: "LAT", rating: 80 },
      { name: "Nonato",          pos: "LAT", rating: 81 },
      { name: "Wilson Gottardo", pos: "ZAG", rating: 83 },
      { name: "Gélson Baresi",   pos: "ZAG", rating: 82 },
      { name: "Fabinho",         pos: "VOL", rating: 80 },
      { name: "Ricardinho",      pos: "VOL", rating: 85 },
      { name: "Edílson",         pos: "MEI", rating: 87 },
      { name: "Palhinha",        pos: "ATA", rating: 83 },
      { name: "Marcelo Ramos",   pos: "ATA", rating: 84 },
      { name: "Donizete Oliveira",pos: "ATA", rating: 84 },
    ],
  },
  {
    id: "2000",
    year: 2000,
    comp: "Copa do Brasil",
    title: "Cruzeiro 2000 — Copa do Brasil",
    desc: "Bi da Copa do Brasil, com Geovanni e Sorín encantando.",
    players: [
      { name: "Gomes",        pos: "GOL", rating: 83 },
      { name: "Maurinho",     pos: "LAT", rating: 79 },
      { name: "Sorín",        pos: "LAT", rating: 87 },
      { name: "Cris",         pos: "ZAG", rating: 85 },
      { name: "Edílson Capetinha", pos: "ZAG", rating: 80 },
      { name: "Ricardinho",   pos: "VOL", rating: 84 },
      { name: "Wendell",      pos: "VOL", rating: 79 },
      { name: "Geovanni",     pos: "MEI", rating: 88 },
      { name: "Fábio Júnior", pos: "ATA", rating: 82 },
      { name: "Oséas",        pos: "ATA", rating: 83 },
      { name: "Marcelo Ramos",pos: "ATA", rating: 83 },
    ],
  },
  {
    id: "2003",
    year: 2003,
    comp: "Tríplice Coroa",
    title: "Cruzeiro 2003 — Tríplice Coroa",
    desc: "Brasileirão, Copa do Brasil e Mineiro no mesmo ano. O esquadrão de Alex.",
    players: [
      { name: "Gomes",          pos: "GOL", rating: 85 },
      { name: "Maicon",         pos: "LAT", rating: 86 },
      { name: "Leandro Guerreiro",pos: "LAT", rating: 80 },
      { name: "Luisão",         pos: "ZAG", rating: 86 },
      { name: "Cris",           pos: "ZAG", rating: 87 },
      { name: "Edu Dracena",    pos: "ZAG", rating: 82 },
      { name: "Augusto Recife", pos: "VOL", rating: 82 },
      { name: "Maldonado",      pos: "VOL", rating: 83 },
      { name: "Alex",           pos: "MEI", rating: 94 },
      { name: "Jussiê",         pos: "MEI", rating: 84 },
      { name: "Aristizábal",    pos: "ATA", rating: 85 },
      { name: "Deivid",         pos: "ATA", rating: 84 },
      { name: "Mota",           pos: "ATA", rating: 82 },
    ],
  },
  {
    id: "2013",
    year: 2013,
    comp: "Campeonato Brasileiro",
    title: "Cruzeiro 2013 — Brasileirão",
    desc: "Campeão brasileiro com sobras, futebol vistoso de Everton e Goulart.",
    players: [
      { name: "Fábio",          pos: "GOL", rating: 89 },
      { name: "Mayke",          pos: "LAT", rating: 81 },
      { name: "Egídio",         pos: "LAT", rating: 82 },
      { name: "Dedé",           pos: "ZAG", rating: 89 },
      { name: "Bruno Rodrigo",  pos: "ZAG", rating: 82 },
      { name: "Nilton",         pos: "VOL", rating: 83 },
      { name: "Lucas Silva",    pos: "VOL", rating: 84 },
      { name: "Everton Ribeiro",pos: "MEI", rating: 90 },
      { name: "Ricardo Goulart",pos: "MEI", rating: 89 },
      { name: "Dagoberto",      pos: "ATA", rating: 83 },
      { name: "Marcelo Moreno", pos: "ATA", rating: 85 },
      { name: "Vinícius Araújo",pos: "ATA", rating: 79 },
    ],
  },
  {
    id: "2014",
    year: 2014,
    comp: "Campeonato Brasileiro",
    title: "Cruzeiro 2014 — Brasileirão (Bi)",
    desc: "Bicampeonato brasileiro seguido, time maduro e dominante.",
    players: [
      { name: "Fábio",          pos: "GOL", rating: 89 },
      { name: "Ceará",          pos: "LAT", rating: 81 },
      { name: "Egídio",         pos: "LAT", rating: 82 },
      { name: "Dedé",           pos: "ZAG", rating: 89 },
      { name: "Manoel",         pos: "ZAG", rating: 81 },
      { name: "Henrique",       pos: "VOL", rating: 84 },
      { name: "Lucas Silva",    pos: "VOL", rating: 85 },
      { name: "Everton Ribeiro",pos: "MEI", rating: 89 },
      { name: "Ricardo Goulart",pos: "MEI", rating: 90 },
      { name: "Júlio Baptista", pos: "MEI", rating: 84 },
      { name: "Marcelo Moreno", pos: "ATA", rating: 86 },
      { name: "Borges",         pos: "ATA", rating: 81 },
    ],
  },
  {
    id: "2017",
    year: 2017,
    comp: "Copa do Brasil",
    title: "Cruzeiro 2017 — Copa do Brasil",
    desc: "A Copa do Brasil da retomada, com a magia de Arrascaeta.",
    players: [
      { name: "Fábio",        pos: "GOL", rating: 88 },
      { name: "Edílson",      pos: "LAT", rating: 82 },
      { name: "Egídio",       pos: "LAT", rating: 82 },
      { name: "Léo",          pos: "ZAG", rating: 83 },
      { name: "Murilo",       pos: "ZAG", rating: 81 },
      { name: "Henrique",     pos: "VOL", rating: 84 },
      { name: "Ariel Cabral", pos: "VOL", rating: 81 },
      { name: "Thiago Neves", pos: "MEI", rating: 86 },
      { name: "Arrascaeta",   pos: "MEI", rating: 91 },
      { name: "Robinho",      pos: "MEI", rating: 84 },
      { name: "Sassá",        pos: "ATA", rating: 81 },
      { name: "Raniel",       pos: "ATA", rating: 79 },
    ],
  },
  {
    id: "2018",
    year: 2018,
    comp: "Copa do Brasil",
    title: "Cruzeiro 2018 — Copa do Brasil (Bi)",
    desc: "Pentacampeão da Copa do Brasil, bi seguido com Fred e Arrascaeta.",
    players: [
      { name: "Fábio",        pos: "GOL", rating: 88 },
      { name: "Edílson",      pos: "LAT", rating: 82 },
      { name: "Dodô",         pos: "LAT", rating: 81 },
      { name: "Dedé",         pos: "ZAG", rating: 87 },
      { name: "Léo",          pos: "ZAG", rating: 83 },
      { name: "Henrique",     pos: "VOL", rating: 83 },
      { name: "Lucas Silva",  pos: "VOL", rating: 84 },
      { name: "Thiago Neves", pos: "MEI", rating: 85 },
      { name: "Arrascaeta",   pos: "MEI", rating: 92 },
      { name: "Robinho",      pos: "MEI", rating: 84 },
      { name: "Fred",         pos: "ATA", rating: 87 },
      { name: "Sassá",        pos: "ATA", rating: 80 },
    ],
  },
];

/* ----------------------------------------------------------------------------
 *  Formação 4-3-3 — 11 posições do time dos sonhos.
 *  Cada slot aceita uma ou mais categorias de posição (compatibilidade),
 *  igual ao 7 a 0: a vaga de zagueiro só aceita zagueiro, etc.
 * -------------------------------------------------------------------------- */
const FORMATION = [
  { id: "GOL",  label: "Goleiro",          short: "GOL", accepts: ["GOL"],        row: 0, col: 2 },
  { id: "LD",   label: "Lateral Direito",  short: "LD",  accepts: ["LAT"],        row: 1, col: 4 },
  { id: "ZAG1", label: "Zagueiro",         short: "ZAG", accepts: ["ZAG"],        row: 1, col: 3 },
  { id: "ZAG2", label: "Zagueiro",         short: "ZAG", accepts: ["ZAG"],        row: 1, col: 1 },
  { id: "LE",   label: "Lateral Esquerdo", short: "LE",  accepts: ["LAT"],        row: 1, col: 0 },
  { id: "VOL",  label: "Volante",          short: "VOL", accepts: ["VOL", "MEI"], row: 2, col: 2 },
  { id: "MC1",  label: "Meia",             short: "MEI", accepts: ["MEI", "VOL"], row: 2, col: 4 },
  { id: "MC2",  label: "Meia",             short: "MEI", accepts: ["MEI", "VOL"], row: 2, col: 0 },
  { id: "PE",   label: "Ponta Esquerda",   short: "ATA", accepts: ["ATA", "MEI"], row: 3, col: 0 },
  { id: "CA",   label: "Centroavante",     short: "ATA", accepts: ["ATA"],        row: 3, col: 2 },
  { id: "PD",   label: "Ponta Direita",    short: "ATA", accepts: ["ATA", "MEI"], row: 3, col: 4 },
];

const POS_NAMES = {
  GOL: "Goleiro",
  LAT: "Lateral",
  ZAG: "Zagueiro",
  VOL: "Volante",
  MEI: "Meia",
  ATA: "Atacante",
};

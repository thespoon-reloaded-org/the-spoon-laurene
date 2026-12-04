/**
 * Ce qui ne se mange pas à la cuillère.
 *
 * La page d'accueil met en avant « des plats qui se mangent à la cuillère ».
 * Or `PlatCuillere` porte toute la carte d'un restaurant, pizzas et galettes
 * comprises : le schéma n'a aucun champ qui dise comment un plat se mange.
 * En attendant qu'il en ait un, on écarte par le nom les plats qui se mangent
 * avec les doigts ou au couteau.
 *
 * Chaque entrée est comparée mot à mot, sans accents ni majuscules :
 * « crêpe » écarte « Crêpe caramel beurre salé » mais pas « crêpes » au
 * pluriel, d'où les deux formes quand le pluriel est courant.
 */
const PAS_A_LA_CUILLERE = [
  "pizza",
  "pizzas",
  "burger",
  "burgers",
  "sandwich",
  "tacos",
  "banh mi",
  "galette",
  "crepe",
  "gaufre",
  "nems",
  "gyoza",
  "samosas",
  "falafels",
  "rouleaux de printemps",
  "churros",
  "souvlaki",
  "chich taouk",
  "kafta",
  "brochette",
  "brochettes",
  "entrecote",
  "pintxos",
  "croquetas",
  "tartine",
  "briouates",
  "cornes de gazelle",
  "kouign-amann",
  "huitres",
  "hotteok",
  "dosa",
] as const;

function normaliser(texte: string): string {
  return texte
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

const MOTIF = new RegExp(
  `(^|[^\\p{L}])(${PAS_A_LA_CUILLERE.join("|")})(?=$|[^\\p{L}])`,
  "u",
);

export function seMangeALaCuillere(nomDuPlat: string): boolean {
  return !MOTIF.test(normaliser(nomDuPlat));
}

import { describe, expect, test } from "vitest";

import { seMangeALaCuillere } from "./cuillere";

describe("seMangeALaCuillere", () => {
  test.each([
    "Pizza margherita",
    "Galette complète",
    "Crêpe caramel beurre salé",
    "Bánh mì",
    "Tacos al pastor",
    "Entrecôte frites",
    "Six huîtres",
    "Gyoza",
    "Kouign-amann",
  ])("écarte « %s »", (nom) => {
    expect(seMangeALaCuillere(nom)).toBe(false);
  });

  test.each([
    "Ramen tonkotsu",
    "Velouté de potimarron",
    "Risotto aux cèpes",
    "Pot-au-feu",
    "Bouillabaisse",
    "Tiramisu",
    "Phở bò",
    "Crema catalana",
  ])("garde « %s »", (nom) => {
    expect(seMangeALaCuillere(nom)).toBe(true);
  });

  test("compare des mots entiers, pas des bouts de mots", () => {
    expect(seMangeALaCuillere("Pizzaiola de bœuf mijotée")).toBe(true);
  });
});

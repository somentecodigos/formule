export type RecommendedIngredient = {
  id: number;
  name: string;
};

export type RecommendedAnimal = {
  id: number;
  animal: string;
  ingredient: RecommendedIngredient[];
};

export const mockRecommended: RecommendedAnimal[] = [
  {
    id: 1,
    animal: "Frango de Corte",
    ingredient: [
      { id: 1, name: "Milho" },
      { id: 2, name: "Farelo de Soja" },
      { id: 3, name: "Calcário Calcítico" },
    ],
  },
  {
    id: 2,
    animal: "Porco Bovino",
    ingredient: [
      { id: 1, name: "Silagem de Milho" },
      { id: 2, name: "Farelo de Soja" },
      { id: 3, name: "Farelo de Algodão" },
    ],
  },
  {
    id: 3,
    animal: "Suíno",
    ingredient: [
      { id: 1, name: "Milho" },
      { id: 2, name: "Farelo de Soja" },
      { id: 3, name: "Núcleo Mineral" },
    ],
  },
];

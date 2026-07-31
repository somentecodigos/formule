export type Formula = {
  id: string;
  nome: string;
  animal: string;
  data: string;
  status: "Sincronizado" | "Pendente";
};
export const mockFormulas: Formula[] = [
  {
    id: "1",
    nome: "Ração Frango Inicial",
    animal: "Frango de Corte",
    data: "Hoje",
    status: "Sincronizado",
  },
  {
    id: "2",
    nome: "Ração Bovino Leiteiro",
    animal: "Bovino de Leite",
    data: "Ontem",
    status: "Pendente",
  },
  {
    id: "3",
    nome: "Ração Suíno Crescimento",
    animal: "Suíno",
    data: "28/03/2026",
    status: "Sincronizado",
  },
  {
    id: "4",
    nome: "Ração Galo Crescimento",
    animal: "Galinha",
    data: "03/04/2026",
    status: "Pendente",
  },
];

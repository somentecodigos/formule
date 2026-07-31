export type Summary = {
  id: string | number;
  title: string;
  value: string | number;
  subtitle: string;
};

export const mockSummaries: Summary[] = [
  {
    id: 1,
    title: "Fórmulas",
    subtitle: "Criadas no total",
    value: 12,
  },
  {
    id: 2,
    title: "Ingredientes",
    subtitle: "Cadastrados",
    value: 48,
  },
  {
    id: 3,
    title: "Pendentes",
    subtitle: "Aguardando sync",
    value: 3,
  },
];

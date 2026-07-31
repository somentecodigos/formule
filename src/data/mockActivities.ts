export type Activity = {
  id: string;
  descricao: string;
  horario: string;
};

export const mockActivities: Activity[] = [
  {
    id: "1",
    descricao: "Você criou a fórmula 'Ração Frango Inicial'",
    horario: "Hoje • 08:15",
  },
  {
    id: "2",
    descricao: "Ingrediente 'Milho Moído' foi adicionado",
    horario: "Hoje • 07:50",
  },
  {
    id: "3",
    descricao: "Sincronização concluída com a API",
    horario: "Ontem • 18:30",
  },
];

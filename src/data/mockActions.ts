import { router } from "expo-router";

export type Action = {
  id?: string;
  label: string;
  onPress?: () => void;
};

export const mockActions: Action[] = [
  {
    id: "1",
    label: "Nova Fórmula",
    onPress: () => console.log("Nova Fórmula"),
  },
  {
    id: "2",
    label: "Ingrediente",
    onPress: () => console.log("Ingrediente"),
  },
  {
    id: "3",
    label: "Novo Animal",
    onPress: async () => {
      router.replace("/animais");
      router.push("/animal/novo");
    },
  },
];

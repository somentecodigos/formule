export interface Ingredient {
  id: number;
  name: string;
  category: string;
  crude_protein: number;
  metabolizable_energy: number;
  fiber: number;
  calcium: number;
  phosphorus: number;
  cost_per_kg: number;
  is_active: number;
  created_at: string;
}

export interface CreateIngredientDTO {
  name: string;
  category: string;
  crude_protein?: number;
  metabolizable_energy?: number;
  fiber?: number;
  calcium?: number;
  phosphorus?: number;
  cost_per_kg?: number;
}

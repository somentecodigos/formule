import {
  createIngredient,
  getAllIngredients,
  getIngredientById,
  deactivateIngredient,
} from './ingredients.repository';
import { CreateIngredientDTO } from './ingredients.types';

export function registerIngredient(data: CreateIngredientDTO) {
  if (!data.name?.trim()) {
    throw new Error('O nome do ingrediente é obrigatório.');
  }

  if (!data.category?.trim()) {
    throw new Error('A categoria do ingrediente é obrigatória.');
  }

  return createIngredient({
    ...data,
    name: data.name.trim(),
    category: data.category.trim(),
  });
}

export function listIngredients() {
  return getAllIngredients();
}

export function findIngredientById(id: number) {
  return getIngredientById(id);
}

export function removeIngredient(id: number) {
  deactivateIngredient(id);
}
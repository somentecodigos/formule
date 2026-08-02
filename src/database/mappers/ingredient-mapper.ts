import { IngredientDB } from "@/database/types/ingredient-types";
import { Ingredient } from "@/types/ingredient";

function ingredientsMapper(ingredients: IngredientDB[]): Ingredient[] {
  return ingredients.map((ingredient) => {
    console.log(ingredient);
    return {
      id: ingredient.id,
      name: ingredient.name,
      pricePerKg: ingredient.price_per_kg,
      createdAt: ingredient.created_at,
    };
  });
}

export { ingredientsMapper };


import { ensureDb } from "~/database";
import { CreateIngredientDTO, Ingredient } from "./ingredients.types";

const getDb = () => ensureDb();

export function createIngredient(data: CreateIngredientDTO) {
  const statement = getDb().prepareSync(`
    INSERT INTO ingredients (
      name,
      category,
      crude_protein,
      metabolizable_energy,
      fiber,
      calcium,
      phosphorus,
      cost_per_kg
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  try {
    const result = statement.executeSync([
      data.name,
      data.category,
      data.crude_protein ?? 0,
      data.metabolizable_energy ?? 0,
      data.fiber ?? 0,
      data.calcium ?? 0,
      data.phosphorus ?? 0,
      data.cost_per_kg ?? 0,
    ]);

    return result.lastInsertRowId;
  } finally {
    statement.finalizeSync();
  }
}

export function getAllIngredients(): Ingredient[] {
  const statement = getDb().prepareSync(`
    SELECT *
    FROM ingredients
    WHERE is_active = 1
    ORDER BY name ASC
  `);

  try {
    const result = statement.executeSync<Ingredient>();
    return result.getAllSync();
  } finally {
    statement.finalizeSync();
  }
}

export function getIngredientById(id: number): Ingredient | null {
  const statement = getDb().prepareSync(`
    SELECT *
    FROM ingredients
    WHERE id = ?
    LIMIT 1
  `);

  try {
    const result = statement.executeSync<Ingredient>([id]);
    return result.getFirstSync() ?? null;
  } finally {
    statement.finalizeSync();
  }
}

export function deactivateIngredient(id: number) {
  const statement = getDb().prepareSync(`
    UPDATE ingredients
    SET is_active = 0
    WHERE id = ?
  `);

  try {
    statement.executeSync([id]);
  } finally {
    statement.finalizeSync();
  }
}

import { type SQLiteDatabase } from "expo-sqlite";

export async function initializeDatabase(database: SQLiteDatabase) {
  await database.execAsync(
    `
    CREATE TABLE IF NOT EXISTS ingredients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      crude_protein REAL DEFAULT 0,
      metabolizable_energy REAL DEFAULT 0,
      fiber REAL DEFAULT 0,
      calcium REAL DEFAULT 0,
      phosphorus REAL DEFAULT 0,
      cost_per_kg REAL DEFAULT 0,
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `,
  );
}

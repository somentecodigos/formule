import { type SQLiteDatabase } from "expo-sqlite";

export async function initializeDatabase(database: SQLiteDatabase) {
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    
    CREATE TABLE IF NOT EXISTS ingredients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price_per_kg REAL NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    
    CREATE TABLE IF NOT EXISTS animals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
      );
`);
  // INSERT INTO ingredients (name) VALUES ('Arroz Moído');
  // DROP TABLE IF EXISTS ingredients;
  // DELETE FROM ingredients WHERE name = 'Arroz Moído';
}

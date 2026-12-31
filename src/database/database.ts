import * as SQLite from "expo-sqlite";

const DATABASE_NAME = "daylio.db";

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

// Open and initialize the database
export function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!databasePromise) {
    databasePromise = initializeDatabase().catch((error) => {
      databasePromise = null;
      throw error;
    });
  }

  return databasePromise;
}

// Create database tables
async function initializeDatabase(): Promise<SQLite.SQLiteDatabase> {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      icon TEXT NOT NULL,
      period TEXT NOT NULL
        CHECK (period IN ('Morning', 'Afternoon', 'Evening')),
      completed INTEGER NOT NULL DEFAULT 0
        CHECK (completed IN (0, 1))
    );

    CREATE TABLE IF NOT EXISTS subtasks (
      id TEXT PRIMARY KEY NOT NULL,
      task_id TEXT NOT NULL,
      title TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0
        CHECK (completed IN (0, 1)),

      FOREIGN KEY (task_id)
        REFERENCES tasks(id)
        ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_subtasks_task_id
      ON subtasks(task_id);
  `);

  return db;
}

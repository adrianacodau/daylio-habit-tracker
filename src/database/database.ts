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

    CREATE TABLE IF NOT EXISTS app_metadata (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS game_progress (
      id INTEGER PRIMARY KEY CHECK (id = 1),

      level INTEGER NOT NULL DEFAULT 1
        CHECK (level >= 1),

      xp INTEGER NOT NULL DEFAULT 0
        CHECK (xp >= 0),

      ice_cubes INTEGER NOT NULL DEFAULT 0
        CHECK (ice_cubes >= 0),

      total_ice_cubes_earned INTEGER NOT NULL DEFAULT 0
        CHECK (total_ice_cubes_earned >= 0)
    );

    CREATE TABLE IF NOT EXISTS reward_history (
      id TEXT PRIMARY KEY NOT NULL,
      source_id TEXT NOT NULL,
      type TEXT NOT NULL,

      ice_cubes INTEGER NOT NULL
        CHECK (ice_cubes >= 0),

      xp INTEGER NOT NULL
        CHECK (xp >= 0),

      earned_at TEXT NOT NULL,

      UNIQUE (source_id, type)
    );

    INSERT OR IGNORE INTO game_progress (
      id,
      level,
      xp,
      ice_cubes,
      total_ice_cubes_earned
    )
    VALUES (1, 1, 0, 0, 0);
  `);

  return db;
}

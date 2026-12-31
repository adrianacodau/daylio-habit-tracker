import { getDatabase } from "./database";

// Read a setting from SQLite
export async function getSetting(key: string): Promise<string | null> {
  const db = await getDatabase();

  const result = await db.getFirstAsync<{ value: string }>(
    "SELECT value FROM app_settings WHERE key = ?",
    key,
  );

  return result?.value ?? null;
}

// Save or update a setting
export async function saveSetting(key: string, value: string): Promise<void> {
  const db = await getDatabase();

  await db.runAsync(
    `INSERT INTO app_settings (key, value)
     VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    key,
    value,
  );
}

// Read the saved theme preference
export async function getThemeMode(): Promise<"day" | "night" | null> {
  const value = await getSetting("theme_mode");

  if (value === "day" || value === "night") {
    return value;
  }

  return null;
}

// Save the selected theme
export async function saveThemeMode(mode: "day" | "night"): Promise<void> {
  await saveSetting("theme_mode", mode);
}

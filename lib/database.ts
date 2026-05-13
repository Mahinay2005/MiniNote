import * as SQLite from "expo-sqlite";

export type Note = {
  id: number;
  title: string;
  description: string;
  status: string; 
};

const db = SQLite.openDatabaseSync("tasks.db");

export function initDatabase() {
  try {
    db.execSync(`
      CREATE TABLE IF NOT EXISTS Notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        status TEXT NOT NULL
      );
    `);
    console.log("Database initialized");
  } catch (error) {
    console.error("Database init error:", error);
  }
}

export function addNote(title: string, description: string, status: string) {
  try {
    db.runSync(
      "INSERT INTO Notes (title, description, status) VALUES (?, ?, ?);",
      [title, description, status]
    );
  } catch (error) {
    console.error("Add note error:", error);
    throw error;
  }
}

export function updateNote(id: number, title: string, description: string, status: string) {
  try {
    db.runSync(
      "UPDATE Notes SET title = ?, description = ?, status = ? WHERE id = ?;",
      [title, description, status, id] 
    );
  } catch (error) {
    console.error("Update note error:", error);
  }
}

export function getNotes(): Note[] {
  return db.getAllSync<Note>("SELECT * FROM Notes ORDER BY id DESC;");

}

export function deleteNote(id: number) {
  try {
    db.execSync(`DELETE FROM Notes WHERE id = ${id};`);
    console.log("Note deleted successfully");
  } catch (error) {
    console.error("Problems in deleting note:", error);
    throw error;
  }
}
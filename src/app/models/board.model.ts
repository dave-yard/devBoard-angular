/**
 * Datenbank-Zeile aus der Tabelle `public."Board"`.
 * Repräsentiert ein einzelnes Kanban-/Projekt-Board.
 */
export interface BoardRow {
  id: string;
  title: string;
  created_at: string;
}

/** Keine Tabelle:
 * Aufbereitetes UI-Modell für die Board-Übersicht (`BoardsOverview` / `BoardCard`).
 * Entkoppelt die Komponenten von der rohen Datenbankstruktur und liefert optionale Zähler.
 */
export interface BoardOverviewItem {
  id: string;
  title: string;
  createdAt: string;
  columnCount?: number;
  threadCount?: number;
}

/**
 * Datenbank-Zeile aus der Tabelle `public."BoardColumn"`.
 * Repräsentiert eine Spalte innerhalb eines Boards (z. B. "To Do", "In Progress", "Done").
 */
export interface BoardColumnRow {
  id: string;
  boardId: string;
  title: string;
  created_at: string;
}

/**
 * Datenbank-Zeile aus der Tabelle `public."BoardThread"`.
 * Repräsentiert eine einzelne Karte / Aufgabe (Thread) innerhalb einer Board-Spalte.
 */
export interface BoardThreadRow {
  id: string;
  columndId: string;
  title: string | null;
  description: string | null;
  assignedTo: string | null;
  deadline: string | null;
  created_by: string | null;
  created_at: string;
}

/**
 * Datenbank-Zeile aus der Tabelle `public.profiles`.
 * Wird automatisch über Auth-Trigger angelegt und mit `auth.users` synchronisiert.
 */
export interface ProfileRow {
  id: string;
  first_name: string;
  last_name: string;
  created_at: string;
  email: string | null;
}

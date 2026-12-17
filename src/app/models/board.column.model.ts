import { BoardBaseUiItem } from './base.model';
import { BoardThreadItem } from './board.thread.model';

/**
 * Datenbank-Zeile aus der Tabelle `public."BoardColumn"`.
 * Repräsentiert eine Spalte innerhalb eines Boards (z. B. "To Do", "In Progress", "Done").
 */
export interface BoardColumnRow extends BoardBaseUiItem {
  boardId: string;
}

/**
 * Keine Tabelle:
 * Aufbereitetes UI-Modell für die Kopf-/Basisdaten eines einzelnen Boards in `BoardsDetail`.
 */
export interface BoardDetailData extends BoardBaseUiItem {}

/**
 * Keine Tabelle:
 * Aufbereitetes UI-Modell für eine Board-Spalte samt ihrer enthaltenen Threads.
 */
export interface BoardColumnWithThreads {
  id: string;
  boardId: string;
  title: string;
  createdAt: string;
  threads: BoardThreadItem[];
}

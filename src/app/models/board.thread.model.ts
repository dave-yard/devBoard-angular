import { BoardBaseUiItem } from './base.model';

/**
 * Datenbank-Zeile aus der Tabelle `public."BoardThread"`.
 * Repräsentiert eine einzelne Karte / Aufgabe (Thread) innerhalb einer Board-Spalte.
 */
export interface BoardThreadRow extends BoardBaseUiItem {
  columndId: string;
  description: string | null;
  assignedTo: string | null;
  deadline: string | null;
  created_by: string | null;
}

/**
 * Keine Tabelle:
 * Aufbereitetes UI-Modell für einen Thread in `ThreadCard` / `ThreadList`.
 */
export interface BoardThreadItem extends Omit<
  BoardThreadRow,
  'columndId' | 'title' | 'created_by' | 'created_at'
> {
  columnId: string;
  title: string;
  createdBy: string | null;
  createdAt: string;
}

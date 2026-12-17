import { BoardBaseUiItem, BoardBaseItem } from './base.model';

/**
 * Datenbank-Zeile aus der Tabelle `public."Board"`.
 * Repräsentiert ein einzelnes Kanban-/Projekt-Board.
 */
export interface BoardRow extends BoardBaseItem {}

/**
 * Keine Tabelle:
 * Aufbereitetes UI-Modell für die Board-Übersicht (`BoardsOverview` / `BoardCard`).
 * Leitet von `BoardBaseItem` ab und ergänzt optionale Zähler.
 */
export interface BoardOverviewItem extends BoardBaseUiItem {
  columnCount?: number;
  threadCount?: number;
}

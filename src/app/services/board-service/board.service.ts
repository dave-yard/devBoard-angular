import { inject, Injectable, signal } from '@angular/core';
import { BoardOverviewItem, BoardRow } from '../../models/board.model';
import { SupabaseService } from '../supabase.service';

interface BoardOverviewQueryRow extends BoardRow {
  BoardColumn?: Array<{
    id: string;
    BoardThread?: Array<{ count?: number }>;
  }>;
}

@Injectable({
  providedIn: 'root',
})
export class BoardService {
  private readonly supabase = inject(SupabaseService).client;

  /** Aktuelle Liste der Boards für die Übersicht */
  readonly boards = signal<BoardOverviewItem[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  /** Wandelt eine Datenbankzeile (`BoardRow`) in das UI-Modell (`BoardOverviewItem`) um */
  private mapRowToOverview(row: BoardOverviewQueryRow): BoardOverviewItem {
    const columns = row.BoardColumn ?? [];

    const columnCount = columns.length;
    const threadCount = columns.reduce((sum, col) => sum + (col.BoardThread?.[0]?.count ?? 0), 0);

    return {
      id: row.id,
      title: row.title,
      createdAt: row.created_at,
      columnCount,
      threadCount,
    };
  }

  /** Lädt alle Boards aus `public."Board"` (neueste zuerst) */
  async loadBoards(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    const { data, error } = await this.supabase
      .from('Board')
      .select(
        `
      id,
      title,
      created_at,
      BoardColumn(
        id,
        BoardThread(count)
      )
    `,
      )
      .order('created_at', { ascending: false });

    if (error) {
      this.error.set(error.message);
      this.loading.set(false);
      return;
    }

    const items: BoardOverviewItem[] = (data ?? []).map((raw) => {
      const row = raw as BoardOverviewQueryRow;
      return this.mapRowToOverview(row);
    });

    this.boards.set(items);
    this.loading.set(false);
  }

  /** Legt ein neues Board in `public."Board"` an und ergänzt es im Signal */
  async createBoard(title: string): Promise<BoardOverviewItem | null> {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      this.error.set('Bitte einen Board-Titel eingeben.');
      return null;
    }

    this.error.set(null);

    const { data, error } = await this.supabase
      .from('Board')
      .insert({ title: trimmedTitle })
      .select('id, title, created_at')
      .single();

    if (error) {
      this.error.set(error.message);
      return null;
    }

    const created = this.mapRowToOverview(data as BoardOverviewQueryRow);
    this.boards.update((current) => [created, ...current]);
    return created;
  }

  /** Löscht ein Board anhand seiner ID aus `public."Board"` und aus dem Signal */
  async deleteBoard(boardId: string): Promise<boolean> {
    this.error.set(null);

    const { error } = await this.supabase.from('Board').delete().eq('id', boardId);

    if (error) {
      this.error.set(error.message);
      return false;
    }

    this.boards.update((current) => current.filter((item) => item.id !== boardId));
    return true;
  }
}

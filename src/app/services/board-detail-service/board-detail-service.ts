import { inject, Injectable, signal } from '@angular/core';
import { SupabaseService } from '../supabase.service';
import { BoardColumnWithThreads, BoardDetailData } from '../../models/board.column.model';

@Injectable({
  providedIn: 'root',
})
export class BoardDetailService {
  private readonly supabase = inject(SupabaseService).client;

  readonly board = signal<BoardDetailData | null>(null);
  readonly columns = signal<BoardColumnWithThreads[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  /** Lädt Board, Spalten (`BoardColumn`) und zugehörige Threads (`BoardThread`) */
  async loadBoard(boardId: string): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    this.board.set(null);
    this.columns.set([]);

    const { data, error } = await this.supabase
      .from('Board')
      .select(
        `
        id,
        title,
        created_at,
        BoardColumn(
          id,
          boardId,
          title,
          created_at,
          BoardThread(
            id,
            columndId,
            title,
            description,
            assignedTo,
            deadline,
            created_by,
            created_at
          )
        )
      `,
      )
      .eq('id', boardId)
      .single();

    if (error) {
      this.error.set(error.message);
      this.loading.set(false);
      return;
    }

    const row = data as BoardDetailQueryRow;

    this.board.set({
      id: row.id,
      title: row.title,
      createdAt: row.created_at,
    });

    const mappedColumns: BoardColumnWithThreads[] = (row.BoardColumn ?? []).map((col) => ({
      id: col.id,
      boardId: col.boardId,
      title: col.title,
      createdAt: col.created_at,
      threads: (col.BoardThread ?? []).map((thread) => ({
        id: thread.id,
        columnId: thread.columndId,
        title: thread.title ?? '',
        description: thread.description,
        assignedTo: thread.assignedTo,
        deadline: thread.deadline,
        createdBy: thread.created_by,
        createdAt: thread.created_at,
      })),
    }));

    this.columns.set(mappedColumns);
    this.loading.set(false);
  }

  /** Setzt den Detail-State zurück */
  reset(): void {
    this.board.set(null);
    this.columns.set([]);
    this.error.set(null);
    this.loading.set(false);
  }
}

interface BoardThreadRow {
  id: string;
  columndId: string;
  title: string | null;
  description: string | null;
  assignedTo: string | null;
  deadline: string | null;
  created_by: string | null;
  created_at: string;
}

interface BoardColumnRow {
  id: string;
  boardId: string;
  title: string;
  created_at: string;
  BoardThread?: BoardThreadRow[];
}

interface BoardDetailQueryRow {
  id: string;
  title: string;
  created_at: string;
  BoardColumn?: BoardColumnRow[];
}

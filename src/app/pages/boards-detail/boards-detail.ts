import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { BoardDetailService } from '../../services/board-detail-service/board-detail-service';
import { ThreadList } from '../../components/thread-list/thread-list';
import { BoardThreadItem } from '../../models/board.thread.model';

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase()
    .trim();
}

@Component({
  imports: [ThreadList],
  selector: 'app-boards-detail',
  templateUrl: './boards-detail.html',
})
export class BoardsDetail {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  readonly boardId = toSignal(this.route.paramMap.pipe(map((params) => params.get('id'))), {
    initialValue: null,
  });

  readonly boardDetailService = inject(BoardDetailService);
  readonly searchTerm = signal('');

  readonly filteredColumns = computed(() => {
    const terms = normalizeSearchText(this.searchTerm()).split(/\s+/).filter(Boolean);

    return this.boardDetailService
      .columns()
      .map((column) => ({
        ...column,
        threads: column.threads.filter((thread) => {
          if (terms.length === 0) {
            return true;
          }

          const searchableText = normalizeSearchText(
            [
              column.title,
              thread.title,
              thread.description ?? '',
              thread.assignedTo ?? '',
              thread.deadline ?? '',
              thread.createdBy ?? '',
            ].join(' '),
          );

          return terms.every((term) => searchableText.includes(term));
        }),
      }))
      .filter((column) => terms.length === 0 || column.threads.length > 0);
  });

  readonly totalThreadCount = computed(() =>
    this.boardDetailService.columns().reduce((count, column) => count + column.threads.length, 0),
  );

  readonly visibleThreadCount = computed(() =>
    this.filteredColumns().reduce((count, column) => count + column.threads.length, 0),
  );

  private readonly boardLoader = effect(() => {
    const id = this.boardId();
    this.searchTerm.set('');

    if (id) {
      void this.boardDetailService.loadBoard(id);
    } else {
      this.boardDetailService.reset();
    }
  });

  goBackToBoards(): void {
    void this.router.navigate(['/']);
  }

  onSearchChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
    }
  }
}

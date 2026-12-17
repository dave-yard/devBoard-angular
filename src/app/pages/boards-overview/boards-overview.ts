// src/app/pages/boards-overview/boards-overview.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BoardCardComponent } from '../../components/board-card/board-card';
import { BoardService } from '../../services/board-service/board.service';

@Component({
  selector: 'app-boards-overview',
  standalone: true,
  imports: [FormsModule, BoardCardComponent],
  templateUrl: './boards-overview.html',
})
export class BoardsOverviewComponent implements OnInit {
  protected readonly boardService = inject(BoardService);
  private readonly router = inject(Router);

  protected readonly newBoardTitle = signal('');
  protected readonly creating = signal(false);

  ngOnInit(): void {
    void this.boardService.loadBoards();
  }

  protected async onCreateBoard(): Promise<void> {
    if (this.creating() || !this.newBoardTitle().trim()) {
      return;
    }

    this.creating.set(true);
    const created = await this.boardService.createBoard(this.newBoardTitle());
    this.creating.set(false);

    if (created) {
      this.newBoardTitle.set('');
    }
  }

  protected async onDeleteBoard(boardId: string): Promise<void> {
    await this.boardService.deleteBoard(boardId);
  }

  protected onOpenBoard(boardId: string): void {
    // Falls deine Route '/board/:id' nutzt, hier entsprechend ['board', boardId] übergeben
    //void this.router.navigate(['/board'], { queryParams: { id: boardId } });
    void this.router.navigate(['/board', boardId]);
  }
}

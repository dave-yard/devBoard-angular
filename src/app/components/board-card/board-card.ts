// src/app/components/board-card/board-card.ts
import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { BoardOverviewItem } from '../../models/board.model';

@Component({
  selector: 'app-board-card',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './board-card.html',
})
export class BoardCardComponent {
  readonly board = input.required<BoardOverviewItem>();
  readonly selectBoard = output<string>();
  readonly deleteBoard = output<string>();

  onCardClick(): void {
    this.selectBoard.emit(this.board().id);
  }

  onDeleteClick(event: Event): void {
    event.stopPropagation();
    this.deleteBoard.emit(this.board().id);
  }
}

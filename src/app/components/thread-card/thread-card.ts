import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { BoardThreadItem } from '../../models/board.thread.model';

@Component({
  selector: 'app-thread-card',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './thread-card.html',
})
export class ThreadCard {
  readonly thread = input.required<BoardThreadItem>();
}

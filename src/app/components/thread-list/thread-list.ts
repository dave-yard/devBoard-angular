import { Component, input } from '@angular/core';
import { BoardThreadItem } from '../../models/board.thread.model';
import { ThreadCard } from '../thread-card/thread-card';

@Component({
  selector: 'app-thread-list',
  standalone: true,
  imports: [ThreadCard],
  templateUrl: './thread-list.html',
})
export class ThreadList {
  readonly threads = input<BoardThreadItem[]>([]);
}

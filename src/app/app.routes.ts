import { Routes } from '@angular/router';
import { BoardsOverviewComponent } from './pages/boards-overview/boards-overview';
import { BoardsDetail } from './pages/boards-detail/boards-detail';
import { ProfileSettings } from './pages/profile-settings/profile-settings';

export const routes: Routes = [
  { path: '', component: BoardsOverviewComponent, title: 'DevBoard-Boards' },
  { path: 'board/:id', component: BoardsDetail, title: 'DevBoard - Board' },
  { path: 'profile', component: ProfileSettings, title: 'DevBoard - Profile' },
  { path: '**', redirectTo: '' },
];

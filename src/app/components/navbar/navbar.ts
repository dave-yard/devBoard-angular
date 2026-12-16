import { Component, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent {
  protected readonly appName = signal('DevBoard');
  protected readonly profileLabel = signal('Profil & Einstellungen');

  // Optionales Output-Event, falls die Eltern-Komponente beim Klick auf Profil reagieren soll
  readonly profileClicked = output<void>();

  protected onProfileClick(): void {
    this.profileClicked.emit();
  }
}

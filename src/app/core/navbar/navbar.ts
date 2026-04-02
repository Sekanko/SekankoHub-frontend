import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, TranslateModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  translateService = inject(TranslateService);
  currentLanguage = signal<'PL' | 'EN'>('PL');

  toggleLanguage() {
    const next = this.currentLanguage() === 'PL' ? 'EN' : 'PL';
    this.currentLanguage.set(next);
    this.translateService.use(next.toLocaleLowerCase());
  }
}

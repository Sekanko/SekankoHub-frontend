import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Button } from '../../common/components/button/button';
import { Icon } from '../../common/components/icon/icon';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, TranslateModule, Button, Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  translateService = inject(TranslateService);
  currentLanguage = signal<'PL' | 'EN'>(this.resolveLanguage(this.translateService.currentLang));

  constructor() {
    const lang = this.resolveLanguage(this.translateService.currentLang || this.translateService.getDefaultLang());
    this.currentLanguage.set(lang);
    this.translateService.use(lang.toLowerCase());
  }

  toggleLanguage() {
    const next = this.currentLanguage() === 'PL' ? 'EN' : 'PL';
    this.currentLanguage.set(next);
    this.translateService.use(next.toLocaleLowerCase());
  }

  private resolveLanguage(lang?: string | null): 'PL' | 'EN' {
    return lang?.toLowerCase().startsWith('en') ? 'EN' : 'PL';
  }
}

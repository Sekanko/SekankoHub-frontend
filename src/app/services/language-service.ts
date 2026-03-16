import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  language = signal<'PL' | 'EN'>('PL');

  toggleLanguage() {
    this.language.set(this.language() === 'PL' ? 'EN' : 'PL');
  }
}

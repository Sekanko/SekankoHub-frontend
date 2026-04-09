import { Component, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslateService } from '@ngx-translate/core';
import { map, startWith } from 'rxjs/operators';
import { Icon } from '../icon/icon';
import { Project } from '../../models/project';
import { TechPill } from '../tech-pill/tech-pill';

@Component({
  selector: 'app-project-card',
  imports: [TechPill, Icon],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  standalone: true,
})
export class ProjectCard {
  private translateService = inject(TranslateService);
  private currentLang = toSignal(
    this.translateService.onLangChange.pipe(
      map((event) => event.lang.toLowerCase()),
      startWith((this.translateService.currentLang || 'pl').toLowerCase()),
    ),
    { initialValue: 'pl' },
  );
  project = input.required<Project>();

  getDescription() {
    const isEnglish = this.currentLang().startsWith('en');
    const desc = this.project().desc;
    return isEnglish ? desc.en : desc.pl;
  }
}

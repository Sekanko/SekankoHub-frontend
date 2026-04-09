import { Component, signal, OnInit, OnDestroy, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Button } from '../../common/components/button/button';
import { Icon } from '../../common/components/icon/icon';
import { ProjectCard } from '../../common/components/project-card/project-card';
import { SectionLabel } from '../../common/components/section-label/section-label';
import { TechPill } from '../../common/components/tech-pill/tech-pill';
import { ProjectService } from '../../common/services/project-service';
import { Project } from '../../common/models/project';

@Component({
  selector: 'app-home',
  imports: [TranslateModule, SectionLabel, Button, ProjectCard, TechPill, Icon],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy {
  private projectService = inject(ProjectService);
  projects = signal<Project[]>([]);

  time = signal('--:--:--');
  private interval: ReturnType<typeof setInterval> | null = null;

  ngOnInit() {
    this.updateTime();
    this.interval = setInterval(() => this.updateTime(), 1000);
    this.loadProjects();
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
  }

  private updateTime() {
    this.time.set(
      new Date().toLocaleTimeString('pl-PL', {
        timeZone: 'Europe/Warsaw',
        hour12: false,
      }) + ' PL',
    );
  }

  private loadProjects() {
    this.projectService.getAll().subscribe({
      next: (data) => this.projects.set(data),
      error: (err) => console.error('Błąd pobierania projektów:', err),
    });
  }
}

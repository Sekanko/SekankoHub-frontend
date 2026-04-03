import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SectionLabel } from '../../common/components/section-label/section-label';

@Component({
  selector: 'app-home',
  imports: [TranslateModule, SectionLabel],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy {
  time = signal('--:--:--');
  private interval: ReturnType<typeof setInterval> | null = null;

  ngOnInit() {
    this.updateTime();
    this.interval = setInterval(() => this.updateTime(), 1000);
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
}

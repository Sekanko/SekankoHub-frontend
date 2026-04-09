import { Component, input } from '@angular/core';

export type IconName = 'brand' | 'globe' | 'mail' | 'github' | 'discord' | 'external-link';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
  standalone: true,
})
export class Icon {
  name = input.required<IconName>();
  size = input<number>(24);
  strokeWidth = input<number>(2);
}

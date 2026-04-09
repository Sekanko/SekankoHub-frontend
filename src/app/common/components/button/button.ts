import { Component, input } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss',
  standalone: true,
})
export class Button {
  variant = input<'ghost' | 'primary'>('primary');
  size = input<'md' | 'lg'>('md');
}

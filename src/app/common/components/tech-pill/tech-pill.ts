import { Component, computed, input } from '@angular/core';
import { isTechVariant, TECH_DICTIONARY, TechVariant } from '../../models/tech';

@Component({
  selector: 'app-tech-pill',
  imports: [],
  templateUrl: './tech-pill.html',
  styleUrl: './tech-pill.scss',
  standalone: true,
})
export class TechPill {
  tech = input.required<TechVariant | string>();

  techVariant = computed(() => {
    const normalized = this.tech().trim().toLowerCase();
    return isTechVariant(normalized) ? normalized : null;
  });

  label = computed(() => {
    const variant = this.techVariant();
    if (variant) return TECH_DICTIONARY[variant].label;
    return this.tech().toUpperCase();
  });
}

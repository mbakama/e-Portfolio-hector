import { Component, computed, input } from '@angular/core';
import type { FeaturedProject, I18nText } from '../../types';
import { profile } from '../../data/profile';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
})
export class Hero {
  readonly text = input.required<I18nText>();
  readonly projects = input.required<FeaturedProject[]>();
  protected readonly profile = profile;

  // Les chiffres viennent des données du site, rien n'est saisi à la main.
  protected readonly proCount = computed(
    () => this.projects().filter((p) => p.type === 'professional').length,
  );
  protected readonly persoCount = computed(
    () => this.projects().filter((p) => p.type === 'personal').length,
  );
}

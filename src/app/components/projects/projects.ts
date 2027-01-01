import { Component, HostListener, computed, input, signal } from '@angular/core';
import type { FeaturedProject, I18nText } from '../../types';

const INITIAL_COUNT = 6;
const COVERS = ['couverture-nuit', 'couverture-roi', 'couverture-gris'] as const;

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
})
export class Projects {
  readonly text = input.required<I18nText>();
  readonly projects = input.required<FeaturedProject[]>();

  protected readonly showAll = signal(false);
  protected readonly openIndex = signal<number | null>(null);

  protected readonly visibleProjects = computed(() =>
    this.showAll() ? this.projects() : this.projects().slice(0, INITIAL_COUNT),
  );

  protected readonly hasMore = computed(() => this.projects().length > INITIAL_COUNT);

  protected readonly openProject = computed(() => {
    const index = this.openIndex();
    return index === null ? null : (this.projects()[index] ?? null);
  });

  protected coverClass(index: number): string {
    return COVERS[index % COVERS.length];
  }

  protected toggleAll(): void {
    this.showAll.update((value) => !value);
  }

  protected open(index: number): void {
    this.openIndex.set(index);
  }

  protected close(): void {
    this.openIndex.set(null);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.close();
  }
}

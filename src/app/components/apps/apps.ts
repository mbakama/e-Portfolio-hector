import { Component, HostListener, computed, input, signal } from '@angular/core';
import type { FeaturedProject, I18nText, Lang } from '../../types';
import { appShowcase, type AppShowcase, type AppStatus } from '../../data/app-showcase';
import { AppIcon } from './app-icon';
import { Phone } from './phone';

export type AppEntry = {
  project: FeaturedProject;
  look: AppShowcase;
  category: string;
  platform: string;
};

type Filter = 'all' | 'mobile' | 'web';

@Component({
  selector: 'app-apps',
  imports: [AppIcon, Phone],
  templateUrl: './apps.html',
})
export class Apps {
  readonly text = input.required<I18nText>();
  readonly projects = input.required<FeaturedProject[]>();
  readonly lang = input.required<Lang>();

  protected readonly filter = signal<Filter>('all');
  protected readonly openTitle = signal<string | null>(null);

  // Applis personnelles, dans l'ordre de app-showcase.ts, avec leur habillage.
  protected readonly apps = computed<AppEntry[]>(() => {
    const personal = this.projects().filter((p) => p.type === 'personal');
    const lang = this.lang();
    return appShowcase
      .map((look) => {
        const project = personal.find((p) => p.title === look.title || look.aliases?.includes(p.title));
        if (!project) return null;
        const fromSubtitle = project.subtitle.split('·')[1]?.replace(/\(.*\)/, '').trim();
        return {
          project,
          look,
          category: look.category?.[lang] ?? fromSubtitle ?? project.subtitle,
          platform: look.platforms[lang],
        };
      })
      .filter((entry): entry is AppEntry => entry !== null);
  });

  protected readonly featured = computed(() => this.apps().filter((a) => a.look.status === 'available'));

  protected readonly filtered = computed(() => {
    const f = this.filter();
    if (f === 'all') return this.apps();
    return this.apps().filter((a) => a.look.kind === f || a.look.kind === 'both');
  });

  protected readonly openApp = computed(() => this.apps().find((a) => a.project.title === this.openTitle()) ?? null);

  protected statusLabel(status: AppStatus): string {
    const t = this.text();
    return {
      available: t.appsStatusAvailable,
      building: t.appsStatusBuilding,
      design: t.appsStatusDesign,
      done: t.appsStatusDone,
    }[status];
  }

  protected setFilter(value: Filter): void {
    this.filter.set(value);
  }

  protected open(title: string): void {
    this.openTitle.set(title);
  }

  protected close(): void {
    this.openTitle.set(null);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.close();
  }
}

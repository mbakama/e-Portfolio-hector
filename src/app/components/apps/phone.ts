import { Component, input } from '@angular/core';
import type { AppGlyph } from '../../data/app-showcase';
import { AppIcon } from './app-icon';

// Cadre d'iPhone : une capture si on en a une, sinon l'écran de lancement de l'appli.
@Component({
  selector: 'app-phone',
  imports: [AppIcon],
  template: `
    <div class="iphone">
      <div class="iphone-ecran">
        <span class="iphone-ilot" aria-hidden="true"></span>
        @if (screenshot()) {
          <img [src]="screenshot()" [alt]="alt()" loading="lazy" class="h-full w-full object-cover object-top" />
        } @else {
          <div
            class="flex h-full flex-col items-center justify-center gap-5 px-6 text-center text-white"
            [style.background]="'linear-gradient(180deg, ' + color() + ' 0%, ' + colorDeep() + ' 100%)'"
            role="img"
            [attr.aria-label]="alt()"
          >
            <div class="iphone-barre" aria-hidden="true"><span>9:41</span><span class="iphone-batterie"></span></div>
            <app-app-icon [glyph]="glyph()" [color]="'rgba(255,255,255,0.16)'" [colorDeep]="'rgba(255,255,255,0.06)'" [size]="84" />
            <p class="text-[22px] font-semibold tracking-[-0.01em]">{{ name() }}</p>
            <p class="max-w-[200px] text-[13px] leading-snug text-white/75">{{ tagline() }}</p>
          </div>
        }
      </div>
    </div>
  `,
})
export class Phone {
  readonly screenshot = input<string | null | undefined>(null);
  readonly name = input.required<string>();
  readonly tagline = input('');
  readonly alt = input('');
  readonly glyph = input.required<AppGlyph>();
  readonly color = input.required<string>();
  readonly colorDeep = input.required<string>();
}

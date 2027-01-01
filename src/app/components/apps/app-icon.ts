import { Component, input } from '@angular/core';
import type { AppGlyph } from '../../data/app-showcase';

// Icône d'application au format iOS (carré aux coins continus), dessinée en SVG.
@Component({
  selector: 'app-app-icon',
  template: `
    <span
      class="app-icone"
      [style.width.px]="size()"
      [style.height.px]="size()"
      [style.background]="'linear-gradient(160deg, ' + color() + ' 0%, ' + colorDeep() + ' 100%)'"
      aria-hidden="true"
    >
      <svg
        [attr.width]="size() * 0.52"
        [attr.height]="size() * 0.52"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        @switch (glyph()) {
          @case ('snow') {
            <path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4l2.5 2 2.5-2M9.5 20l2.5-2 2.5 2" />
          }
          @case ('wallet') {
            <path d="M4 7.5h14a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7.5zM4 7.5 15.5 4v3.5M16 14h1.5" />
          }
          @case ('book') {
            <path d="M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v15.5H7.5A2.5 2.5 0 0 1 5 18V4.5a1 1 0 0 1 1-1zM5 18a2.5 2.5 0 0 1 2.5-2.5h11M9 8h6M9 11h4" />
          }
          @case ('house') {
            <path d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5.5h4V20" />
          }
          @case ('doc') {
            <path d="M7 3h7l4.5 4.5V21H7zM14 3v4.5h4.5M9.5 12.5h6M9.5 16h6" />
          }
          @case ('music') {
            <path d="M9 18V5.5L20 3v12.5" />
            <circle cx="6.5" cy="18" r="2.5" />
            <circle cx="17.5" cy="15.5" r="2.5" />
          }
          @case ('school') {
            <path d="M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v4.5c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3V11M21.5 9v5" />
          }
          @case ('bag') {
            <path d="M5 8h14l-1.2 12.5H6.2zM9 8V6.5a3 3 0 0 1 6 0V8" />
          }
          @case ('ballot') {
            <path d="M4 11.5h16V20H4zM8 11.5l1.5-7.5h5l1.5 7.5M10 7.8l1.5 1.5 2.8-3" />
          }
        }
      </svg>
    </span>
  `,
})
export class AppIcon {
  readonly glyph = input.required<AppGlyph>();
  readonly color = input.required<string>();
  readonly colorDeep = input.required<string>();
  readonly size = input(64);
}

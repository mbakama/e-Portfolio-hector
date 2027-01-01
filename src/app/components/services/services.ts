import { Component, input } from '@angular/core';
import type { I18nText } from '../../types';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
})
export class Services {
  readonly text = input.required<I18nText>();
}

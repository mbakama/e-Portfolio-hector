import { Component, input } from '@angular/core';
import type { I18nText } from '../../types';
import { profile } from '../../data/profile';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
})
export class Contact {
  readonly text = input.required<I18nText>();
  protected readonly profile = profile;
  protected readonly linkedinHandle = profile.linkedinUrl.replace(/\/+$/, '').split('/').pop() ?? '';

  // Le site n'a pas de serveur : le bouton ouvre la messagerie du visiteur avec le message prérempli.
  protected send(name: string, email: string, subject: string, message: string): void {
    const title = encodeURIComponent(subject || `Portfolio : message de ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}${email ? ` <${email}>` : ''}`);
    window.location.href = `mailto:${profile.email}?subject=${title}&body=${body}`;
  }
}

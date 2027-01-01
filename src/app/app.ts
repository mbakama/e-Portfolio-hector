import { Component } from '@angular/core';
import { type Lang } from './types';
import { i18n } from './data/i18n';
import { projectsByLang } from './data/projects';
import { experiencesByLang } from './data/experience';
import { techGroupsByLang } from './data/tech-groups';
import { openSourceReposByLang } from './data/open-source';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Experience } from './components/experience/experience';
import { OpenSource } from './components/open-source/open-source';
import { Contact } from './components/contact/contact';
import { Services } from './components/services/services';
import { Apps } from './components/apps/apps';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Skills, Projects, Apps, Experience, Services, OpenSource, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly languageStorageKey = 'portfolio-language';
  protected currentLang: Lang = 'fr';
  protected readonly year = new Date().getFullYear();

  constructor() {
    const savedLang = this.readSavedLang();
    if (savedLang === 'fr' || savedLang === 'en') {
      this.currentLang = savedLang;
    }
    document.documentElement.lang = this.currentLang;
  }

  protected setLanguage(lang: Lang): void {
    this.currentLang = lang;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(this.languageStorageKey, lang);
    } catch {
      // Stockage indisponible (navigation privée) : la langue n'est pas retenue.
    }
  }

  private readSavedLang(): string | null {
    try {
      return localStorage.getItem(this.languageStorageKey);
    } catch {
      return null;
    }
  }

  protected get text() {
    return i18n[this.currentLang];
  }

  protected get navLinks() {
    return this.text.navLinks;
  }

  protected get techGroups() {
    return techGroupsByLang[this.currentLang];
  }

  protected get projects() {
    return projectsByLang[this.currentLang];
  }

  protected get professionalProjects() {
    return this.projects.filter((p) => p.type === 'professional');
  }

  protected get experiences() {
    return experiencesByLang[this.currentLang];
  }

  protected get openSourceRepos() {
    return openSourceReposByLang[this.currentLang];
  }
}

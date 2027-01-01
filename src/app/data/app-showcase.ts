import type { Lang } from '../types';

// Présentation des applications personnelles façon App Store.
// Les textes viennent de projects.ts (même titre) ; ici, seulement l'habillage.
// Pour ajouter une capture, placer l'image (format portrait de téléphone) dans public/apps/<dossier>/
// et ajouter son chemin dans « screenshots ».

export type AppStatus = 'available' | 'building' | 'design' | 'done';
export type AppGlyph = 'snow' | 'wallet' | 'book' | 'house' | 'doc' | 'music' | 'school' | 'bag' | 'ballot';

export type AppShowcase = {
  title: string; // doit être identique au titre dans projects.ts
  aliases?: string[]; // autres titres (version anglaise)
  category?: Record<Lang, string>; // sinon, pris dans le sous-titre du projet
  kind: 'mobile' | 'web' | 'both';
  glyph: AppGlyph;
  color: string; // couleur principale de l'icône et de l'écran de lancement
  colorDeep: string; // deuxième couleur du dégradé de l'icône
  platforms: Record<Lang, string>;
  status: AppStatus;
  screenshots: string[];
};

export const appShowcase: AppShowcase[] = [
  {
    title: 'Gestion congélateur',
    kind: 'mobile',
    glyph: 'snow',
    color: '#0B6E6E',
    colorDeep: '#0B1B24',
    platforms: { fr: 'Android', en: 'Android' },
    status: 'available',
    screenshots: [],
  },
  {
    title: 'Versements motos',
    kind: 'mobile',
    glyph: 'wallet',
    color: '#2456D6',
    colorDeep: '#0B1530',
    platforms: { fr: 'Android', en: 'Android' },
    status: 'available',
    screenshots: [],
  },
  {
    title: 'Carnet de loyers',
    kind: 'mobile',
    glyph: 'book',
    color: '#F4A93B',
    colorDeep: '#B86E0E',
    platforms: { fr: 'Android', en: 'Android' },
    status: 'available',
    screenshots: [],
  },
  {
    title: 'Amani',
    kind: 'web',
    glyph: 'music',
    color: '#C2185B',
    colorDeep: '#5B0B2E',
    platforms: { fr: 'Web installable', en: 'Installable web app' },
    status: 'done',
    screenshots: ['apps/amani/accueil.webp'],
  },
  {
    title: 'KubaGest School',
    kind: 'both',
    glyph: 'school',
    color: '#5C93FF',
    colorDeep: '#2456D6',
    platforms: { fr: 'Web et mobile', en: 'Web and mobile' },
    status: 'building',
    screenshots: [],
  },
  {
    title: 'KubaGest',
    kind: 'both',
    glyph: 'bag',
    color: '#14307F',
    colorDeep: '#0B1530',
    platforms: { fr: 'Web et mobile', en: 'Web and mobile' },
    status: 'building',
    screenshots: [],
  },
  {
    title: 'KubaNdako',
    kind: 'mobile',
    glyph: 'house',
    color: '#1F8A4C',
    colorDeep: '#0E4D2A',
    platforms: { fr: 'Android', en: 'Android' },
    status: 'building',
    screenshots: [],
  },
  {
    title: 'KubaDevi',
    kind: 'web',
    glyph: 'doc',
    color: '#475569',
    colorDeep: '#1E293B',
    platforms: { fr: 'Web', en: 'Web' },
    status: 'design',
    screenshots: [],
  },
  {
    title: "Recensement & Élections Bahá'íes",
    aliases: ["Bahá'í Census & Elections"],
    category: { fr: 'Vie communautaire', en: 'Community' },
    kind: 'web',
    glyph: 'ballot',
    color: '#6D4AD8',
    colorDeep: '#2E1F66',
    platforms: { fr: 'Web', en: 'Web' },
    status: 'done',
    screenshots: [],
  },
];

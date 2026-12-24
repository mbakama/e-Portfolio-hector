import type { Repo, Lang } from '../types';

// Ne mettre ici que de vrais dépôts publics, avec leur lien.
// La section GitHub / Open Source est masquée tant que la liste est vide.
export const openSourceReposByLang: Record<Lang, Repo[]> = {
  fr: [],
  en: [],
};

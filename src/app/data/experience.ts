import type { ExperienceItem, Lang } from '../types';

export const experiencesByLang: Record<Lang, ExperienceItem[]> = {
  fr: [
    {
      company: 'Hologram Identification Service',
      role: 'Développeur Full-Stack',
      period: 'Décembre 2025 - Présent',
      highlights: [
        'Conception d\'APIs REST avec Laravel et FastAPI et de leurs interfaces Angular : contrôle fiscal, analyse de déclarations, gestion d\'exonérations.',
        'Maintenance du code existant et optimisation des requêtes SQL Server (indexation, partitionnement).',
        'Déploiement continu avec GitLab CI/CD et participation aux revues de code.',
      ],
    },
    {
      company: 'Hologram Identification Service',
      role: 'Développeur Frontend Angular',
      period: 'Juillet 2023 - Décembre 2025',
      highlights: [
        'Développement de modules Angular sur les plateformes ERP fiscales e-Recettes DRGK, e-Recettes DRGPI et ERP DGI.',
        'Implémentation de modules transverses : taxation d\'office, fiches de prise en charge, gestion utilisateurs & privilèges, authentification multi-tenant.',
        'Contribution frontend sur YokaStart (plateforme de vidéos personnalisées par des célébrités).',
        'Développement de l\'interface e-Patente pour la gestion des cartes patentes du marché central de Kinshasa.',
      ],
    },
    {
      company: 'Hologram Identification Service',
      role: 'Stagiaire Développeur Backend Laravel',
      period: 'Avril 2023 - Juillet 2023',
      highlights: [
        'Développement d\'APIs REST Laravel pour le contrôle fiscal.',
      ],
    },
  ],
  en: [
    {
      company: 'Hologram Identification Service',
      role: 'Full-Stack Developer',
      period: 'December 2025 - Present',
      highlights: [
        'Design REST APIs with Laravel and FastAPI, along with their Angular interfaces: fiscal audit, tax declaration analysis, exemption management.',
        'Maintain existing code and optimize SQL Server queries (indexing, partitioning).',
        'Continuous deployment with GitLab CI/CD and participation in code reviews.',
      ],
    },
    {
      company: 'Hologram Identification Service',
      role: 'Angular Frontend Developer',
      period: 'July 2023 - December 2025',
      highlights: [
        'Developed Angular modules across fiscal ERP platforms: e-Recettes DRGK, e-Recettes DRGPI, and ERP DGI.',
        'Implemented cross-platform modules: default taxation, charge sheets, user & privilege management, multi-tenant authentication.',
        'Frontend contributions on YokaStart, a celebrity personalized video marketplace.',
        'Built the e-Patente interface for license card management at Kinshasa\'s central market.',
      ],
    },
    {
      company: 'Hologram Identification Service',
      role: 'Laravel Backend Developer Intern',
      period: 'April 2023 - July 2023',
      highlights: [
        'Developed Laravel REST APIs for fiscal audits.',
      ],
    },
  ],
};

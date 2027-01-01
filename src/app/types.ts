export type Lang = 'fr' | 'en';

export type NavLink = { key: string; label: string };

export type TechGroup = {
  category: string;
  summary: string;
  items: string[];
};

export type FeaturedProject = {
  title: string;
  subtitle: string; // ERP name or project type
  type: 'professional' | 'personal';
  description: string;
  technologies: string[];
  modules: string[]; // list of modules worked on
  role: string; // e.g. "Full-Stack" or "Frontend"
  metrics: string;
  demoUrl?: string;
  githubUrl?: string;
  details: {
    problem: string;
    solution: string;
    architecture: string;
    formLogic: string;
    apiStructure: string;
    sqlOptimization: string;
  };
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  highlights: string[];
};

export type Repo = {
  name: string;
  description: string;
  url: string;
};

export type ServiceItem = { title: string; text: string };

export type I18nText = {
  navLinks: NavLink[];
  contactCta: string;
  heroHello: string;
  heroName: string;
  heroIntroBefore: string;
  heroHighlight1: string;
  heroIntroMiddle: string;
  heroHighlight2: string;
  heroIntroAfter: string;
  sayHello: string;
  statSince: string;
  statPro: string;
  statPerso: string;
  portraitAlt: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  myProjects: string;
  downloadCv: string;
  skillsTitle: string;
  skillsP1: string;
  skillsP2: string;
  projectsTitle: string;
  projectsSubtitle: string;
  kindProfessional: string;
  kindPersonal: string;
  caseStudy: string;
  closeCase: string;
  moreProjects: string;
  lessProjects: string;
  liveDemo: string;
  github: string;
  modulesLabel: string;
  roleLabel: string;
  result: string;
  detailsProblem: string;
  detailsSolution: string;
  detailsArchitecture: string;
  detailsFormLogic: string;
  detailsApiStructure: string;
  detailsSqlOptimization: string;
  appsTitle: string;
  appsSubtitle: string;
  appsFilterLabel: string;
  appsFilterAll: string;
  appsFilterMobile: string;
  appsFilterWeb: string;
  appsFeatured: string;
  appsAll: string;
  appsView: string;
  appsStatusAvailable: string;
  appsStatusBuilding: string;
  appsStatusDesign: string;
  appsStatusDone: string;
  appsLabelStatus: string;
  appsLabelPlatform: string;
  appsLabelStack: string;
  appsLabelDeveloper: string;
  appsPreview: string;
  appsFeatures: string;
  ctaTitle: string;
  ctaTitle2: string;
  ctaText: string;
  ctaButton: string;
  experienceTitle: string;
  experienceSubtitle: string;
  servicesTitle: string;
  servicesText: string;
  services: ServiceItem[];
  openSourceTitle: string;
  openSourceSubtitle: string;
  contactTitle: string;
  contactText: string;
  contactFormIntro: string;
  contactAddressLabel: string;
  contactAddress: string;
  contactEmailLabel: string;
  contactLinkedinLabel: string;
  contactNoEmail: string;
  contactName: string;
  contactEmail: string;
  contactSubject: string;
  contactMessage: string;
  sendMessage: string;
  footerRights: string;
  footerCredit: string;
  footerLicense: string;
};

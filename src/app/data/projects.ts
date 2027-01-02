import type { FeaturedProject, Lang } from '../types';

export const projectsByLang: Record<Lang, FeaturedProject[]> = {
  fr: [
    // Professional projects
    {
      title: 'e-Recettes DRGK',
      subtitle: 'Direction des Recettes de Kinshasa — Ville-Province',
      type: 'professional',
      description:
        'Plateforme ERP fiscale complète pour la gestion des recettes, déclarations, contrôles et recouvrement des impôts régionaux.',
      technologies: ['Angular', 'Laravel', 'SQL Server', 'Redis', 'Docker'],
      modules: [
        'Analyse de déclarations',
        'Contrôle fiscal (Full-Stack)',
        'Répertoire des contribuables',
        'Gestion immobilière',
        'Exonérations fiscales',
        'Gestion des vignettes',
        'Taxation d\'office',
        'Fiches de prise en charge',
        'Gestion utilisateurs & privilèges',
        'Comptes télédéclaration',
        'Authentification multi-tenant',
        'Recoupement fiscal',
      ],
      role: 'Full-Stack (Contrôle fiscal) · Frontend (autres modules)',
      metrics: 'Plateforme utilisée par 200+ agents fiscaux pour gérer 15 000+ contribuables.',
      demoUrl: 'https://erp-dgrk-dev.apps.kubedev.hologram.cd/#/',
      details: {
        problem:
          'Les processus fiscaux étaient fragmentés entre plusieurs outils, causant des erreurs de saisie, des doublons et des délais de traitement importants.',
        solution:
          'ERP centralisé avec modules métier interconnectés, workflows automatisés et traçabilité complète des opérations fiscales.',
        architecture:
          'Frontend Angular modulaire, API Laravel RESTful, workers Redis pour les traitements asynchrones, SQL Server pour la persistance.',
        formLogic:
          'Formulaires dynamiques adaptés au type de déclaration, validation croisée entre modules, règles fiscales paramétrables.',
        apiStructure:
          'API REST avec authentification JWT, ACL par rôle et contexte fiscal, endpoints versionnés et documentation OpenAPI.',
        sqlOptimization:
          'Indexation sur les colonnes de recherche fréquentes, requêtes paginées, vues indexées pour les rapports de synthèse.',
      },
    },
    {
      title: 'e-Recettes DRGPI',
      subtitle: 'Direction des Recettes de la Province de l\'Ituri',
      type: 'professional',
      description:
        'Plateforme ERP fiscale pour la gestion des télédéclarations, taxation d\'office et administration des agents fiscaux.',
      technologies: ['Angular', 'Laravel', 'SQL Server', 'Redis'],
      modules: [
        'Comptes télédéclaration',
        'Authentification ERP & télédéclaration',
        'Taxation d\'office',
        'Fiches de prise en charge',
        'Gestion utilisateurs & privilèges',
        'Répertoire des contribuables',
        'Gestion du personnel',
      ],
      role: 'Frontend Angular',
      metrics: 'Gestion de 8 000+ comptes télédéclaration et 120+ agents fiscaux.',
      details: {
        problem:
          'Les agents devaient jongler entre plusieurs interfaces pour gérer les télédéclarations et les dossiers de taxation d\'office.',
        solution:
          'Interface unifiée avec navigation contextuelle, tableau de bord centralisé et accès rapide aux dossiers en cours.',
        architecture:
          'Frontend Angular avec state management NgRx, API Laravel backend, cache Redis pour les sessions.',
        formLogic:
          'Formulaires réactifs avec validation temps réel, sauvegarde automatique des brouillons, historique des modifications.',
        apiStructure:
          'Endpoints REST pour la gestion des comptes, webhooks pour les notifications de télédéclaration, logs d\'audit.',
        sqlOptimization:
          'Index composites sur les recherches multi-critères, partitionnement des tables d\'historique par année fiscale.',
      },
    },
    {
      title: 'ERP DGI',
      subtitle: 'Direction Générale des Impôts — République Démocratique du Congo',
      type: 'professional',
      description:
        'Système ERP national pour la gestion des exonérations, contrôles fiscaux, mises en demeure et taxation d\'office.',
      technologies: ['Angular', 'Laravel', 'SQL Server', 'Elasticsearch'],
      modules: [
        'Exonérations fiscales',
        'Analyse de déclarations',
        'Contrôle fiscal',
        'Redressement fiscal',
        'Défaillants en déclaration (mise en demeure de déclarer)',
        'Mises en demeure de payer',
        'Fiches de prise en charge',
        'Taxation d\'office',
      ],
      role: 'Full-Stack Angular · Laravel',
      metrics: 'Déployé à l\'échelle nationale, utilisé par 500+ agents de la DGI.',
      demoUrl: 'https://erp-dgi-dev.apps.kubedev.hologram.cd/#/',
      details: {
        problem:
          'Les processus de contrôle fiscal et de recouvrement étaient manuels, entraînant des retards et un manque de traçabilité.',
        solution:
          'Workflows automatisés avec étapes de validation, notifications automatiques et tableaux de bord de suivi en temps réel.',
        architecture:
          'Frontend Angular, API Laravel, Elasticsearch pour la recherche full-text sur les déclarations et contribuables.',
        formLogic:
          'Formulaires multi-étapes pour les contrôles fiscaux, validation conditionnelle selon le type d\'exonération.',
        apiStructure:
          'API REST avec gestion des états de dossier, endpoints de recherche avancée, export de rapports PDF/Excel.',
        sqlOptimization:
          'Requêtes optimisées pour les recherches de contribuables, index sur les dates de MEP, agrégations pour les statistiques.',
      },
    },
    {
      title: 'YokaStart',
      subtitle: 'Plateforme de vidéos personnalisées par des célébrités',
      type: 'professional',
      description:
        'Marketplace permettant aux fans de commander des vidéos personnalisées (anniversaires, félicitations, etc.) auprès de leurs célébrités préférées.',
      technologies: ['Angular', 'NestJS', 'PostgreSQL', 'Stripe'],
      modules: [
        'Catalogue des célébrités',
        'Formulaire de commande personnalisée',
        'Paiement en ligne (Stripe)',
        'Tableau de bord fan',
        'Interface de livraison vidéo',
      ],
      role: 'Frontend Angular',
      metrics: 'Plateforme en production avec 50+ célébrités inscrites.',
      details: {
        problem:
          'Les fans n\'avaient pas de moyen simple et sécurisé pour obtenir des vidéos personnalisées de leurs idoles.',
        solution:
          'Marketplace avec sélection de célébrité, formulaire de requête détaillé, paiement sécurisé et livraison vidéo dans l\'interface.',
        architecture:
          'Frontend Angular, API NestJS, intégration Stripe pour les paiements, stockage vidéo sur cloud.',
        formLogic:
          'Formulaire de commande avec champs dynamiques selon la célébrité, prévisualisation du message, validation du paiement.',
        apiStructure:
          'API REST avec gestion des commandes, webhooks Stripe pour les confirmations de paiement, notifications email.',
        sqlOptimization:
          'Index sur les recherches de célébrités par catégorie, requêtes paginées pour le catalogue, cache des profils populaires.',
      },
    },
    {
      title: 'e-Patente',
      subtitle: 'Gestion des cartes patentes du Marché Central de Kinshasa',
      type: 'professional',
      description:
        'Système de gestion des cartes patentes pour l\'attribution et le renouvellement des étalages au marché central de Kinshasa.',
      technologies: ['Laravel', 'Blade', 'MySQL', 'Bootstrap'],
      modules: [
        'Vente de cartes patentes',
        'Renouvellement annuel',
        'Fiches de recensement des commerçants',
        'Gestion des étalages',
        'Rapports de revenus',
      ],
      role: 'Frontend Blade (Laravel monolithique)',
      metrics: 'Gestion de 3 000+ cartes patentes actives.',
      demoUrl: 'https://patente.hologram.cd/login',
      details: {
        problem:
          'L\'attribution des étalages était manuelle et papier, causant des pertes de données et des conflits d\'attribution.',
        solution:
          'Système centralisé avec enregistrement numérique, suivi des renouvellements et génération automatique des cartes.',
        architecture:
          'Application Laravel monolithique avec vues Blade, MySQL pour la persistance, génération de PDF pour les cartes.',
        formLogic:
          'Formulaires de vente et renouvellement avec validation des données commerçant, calcul automatique des frais annuels.',
        apiStructure:
          'Routes Laravel pour la gestion CRUD des patentes, middleware d\'authentification, logs des transactions.',
        sqlOptimization:
          'Index sur les dates d\'expiration pour les alertes de renouvellement, requêtes groupées pour les rapports mensuels.',
      },
    },
    // Personal project
    {
      title: 'Recensement & Élections Bahá\'íes',
      subtitle: 'Projet personnel',
      type: 'personal',
      description:
        'Plateforme complète de gestion du recensement des membres et d\'organisation des élections au sein de la communauté Bahá\'íe.',
      technologies: ['Angular', 'NestJS', 'PostgreSQL', 'Docker'],
      modules: [
        'Recensement des membres',
        'Gestion des unités locales (quartiers, secteurs)',
        'Processus électoral (éligibilité, scrutin)',
        'Gestion des bulletins de correspondance',
        'Calcul et publication des résultats',
        'Rapports statistiques',
      ],
      role: 'Full-Stack (conception et développement complet)',
      metrics: 'Utilisé pour gérer 2 000+ membres et 5 cycles électoraux.',
      details: {
        problem:
          'Le recensement manuel était incomplet et sujet aux doublons — un même membre pouvait être enregistré plusieurs fois ou pas du tout, rendant impossible d\'avoir une liste fiable des membres éligibles. Pour les élections, le défi principal était la gestion des bulletins de correspondance — des membres géographiquement éloignés devaient pouvoir voter sans être physiquement présents.',
        solution:
          'Recensement centralisé avec détection automatique des doublons et profils uniques par membre. Couverture complète grâce à une gestion hiérarchique par quartier et secteur. Système de bulletins de correspondance numérique permettant aux membres distants de soumettre leur vote de manière sécurisée et traçable.',
        architecture:
          'Frontend Angular avec routing modulaire, API NestJS avec authentification JWT, PostgreSQL pour la persistance, déploiement Docker.',
        formLogic:
          'Formulaires de recensement avec validation des données membres, interface de vote sécurisée avec confirmation, gestion du statut des bulletins de correspondance (envoyé, reçu, comptabilisé).',
        apiStructure:
          'API REST avec endpoints pour le recensement, la soumission des bulletins et les résultats, ACL par rôle (admin, scrutateur, membre).',
        sqlOptimization:
          'Index sur les critères d\'éligibilité, requêtes optimisées pour le décompte des votes, vues pour les statistiques par unité locale.',
      },
    },
    {
      title: 'Amani',
      subtitle: 'Projet personnel · Plateforme de partage artistique (RDC)',
      type: 'personal',
      description:
        'Plateforme web installable (PWA) où les musiciens, slameurs et poètes bahá\'ís de RDC publient leurs œuvres (audio, vidéo, liens YouTube/Spotify, textes) et annoncent leurs événements.',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL'],
      modules: [
        'Publication d\'œuvres (audio, vidéo, YouTube/Spotify, textes)',
        'Lecteur audio intégré et compteur d\'écoutes',
        'Profils d\'artistes',
        'Événements avec filtres et export agenda',
        'Validation, modération et mise en avant par l\'admin',
        'Connexion par numéro +243 ou Google',
      ],
      role: 'Full-Stack (conception et développement)',
      metrics: 'Écoute libre pour les visiteurs, publication des artistes après validation.',
      details: {
        problem:
          'Offrir aux musiciens, slameurs et poètes bahá\'ís de RDC un espace commun pour publier leurs œuvres et annoncer leurs événements.',
        solution:
          'PWA installable avec trois profils : les visiteurs écoutent librement, les artistes publient après validation, l\'admin valide, modère, met en avant et suit le journal d\'activité.',
        architecture:
          'Frontend Next.js, React et TypeScript avec Tailwind CSS, API NestJS, PostgreSQL pour la persistance.',
        formLogic:
          'Formulaires de publication d\'œuvres (audio, vidéo, liens YouTube/Spotify, textes) et d\'événements, soumis à la validation d\'un admin ; connexion par numéro +243 ou Google.',
        apiStructure:
          'API NestJS pour les œuvres, les profils d\'artistes, les événements (filtres, export agenda), la modération et le journal d\'activité.',
        sqlOptimization:
          'Base PostgreSQL pour les œuvres, les artistes, les événements, le compteur d\'écoutes et le journal d\'activité.',
      },
    },
    {
      title: 'KubaGest School',
      subtitle: 'Projet personnel · Gestion scolaire multi-écoles (en développement)',
      type: 'personal',
      description:
        'Plateforme de gestion scolaire pour les écoles de Kinshasa et les promoteurs qui gèrent plusieurs établissements, en cours de développement.',
      technologies: ['Laravel 13', 'PHP 8.3', 'PostgreSQL', 'Angular 17', 'PrimeNG', 'Flutter'],
      modules: [
        'Inscriptions et présences',
        'Discipline',
        'Cotes, bulletins et délibérations',
        'Frais scolaires par niveau et tranches',
        'Encaissement et caisse en CDF/USD, reçus, dépenses',
        'Tableau de bord multi-écoles',
        'Rôles, permissions et journal d\'audit',
      ],
      role: 'Full-Stack (conception et développement : API REST, web, mobile)',
      metrics: 'Projet en développement.',
      details: {
        problem:
          'Les écoles de Kinshasa et les promoteurs qui gèrent plusieurs établissements ont besoin de suivre la scolarité, les frais et la caisse de chaque école dans un seul outil.',
        solution:
          'Une plateforme qui couvre la vie scolaire (inscriptions, présences, discipline, cotes, bulletins, délibérations) et les finances (frais par niveau et tranches, caisse CDF/USD, reçus, dépenses), avec un tableau de bord multi-écoles.',
        architecture:
          'API REST Laravel 13 (PHP 8.3), PostgreSQL, interface web Angular 17 avec PrimeNG, application mobile Flutter.',
        formLogic:
          'Formulaires d\'inscription, de saisie des cotes et d\'encaissement des frais par tranche, selon les rôles et permissions de chaque utilisateur.',
        apiStructure:
          'API REST avec isolation des données par école, rôles et permissions, journal d\'audit des opérations.',
        sqlOptimization:
          'Schéma PostgreSQL multi-écoles avec isolation des données par établissement et montants en CDF et en USD.',
      },
    },
    {
      title: 'KubaGest',
      subtitle: 'Projet personnel · Gestion commerciale pour boutiques et alimentations (en développement)',
      type: 'personal',
      description:
        'Logiciel de gestion pour les boutiques et alimentations de Kinshasa : le propriétaire suit les ventes, le stock, la caisse et les crédits clients, même à distance. En cours de développement.',
      technologies: ['NestJS', 'TypeORM', 'PostgreSQL', 'Angular', 'PrimeNG', 'Flutter'],
      modules: [
        'Catalogue produits, codes-barres et prix',
        'Ventes et point de vente mobile',
        'Stock au coût moyen pondéré',
        'Achats, fournisseurs et réceptions',
        'Caisse en CDF et USD, taux de change',
        'Crédits clients et rappels par SMS',
        'Tableau de bord, utilisateurs, rôles et journal d\'audit',
      ],
      role: 'Full-Stack (conception et développement : API, web, mobile)',
      metrics: 'Projet en développement.',
      details: {
        problem:
          'Les propriétaires de boutiques et d\'alimentations à Kinshasa ont besoin de contrôler les ventes, le stock, les encaissements et les écarts de caisse, même quand ils ne sont pas sur place.',
        solution:
          'Une API unique partagée par une application web et une application mobile Flutter, qui couvrent le catalogue, les ventes, le stock, les achats, la caisse, les crédits clients et le tableau de bord.',
        architecture:
          'API REST NestJS versionnée avec TypeORM et PostgreSQL, interface web Angular avec PrimeNG, application mobile Flutter, isolation des données par commerce (multi-tenant).',
        formLogic:
          'Ventes et leurs paiements, sessions de caisse par devise, réceptions de marchandises liées aux achats, crédits clients avec échéances et rappels.',
        apiStructure:
          'Endpoints REST par module (catalogue, ventes, stock, achats, caisse, crédits, tableau de bord), authentification JWT, rôles et permissions, journal d\'audit.',
        sqlOptimization:
          'Mouvements de stock et soldes séparés, valorisation au coût moyen pondéré, historique des taux USD/CDF jamais écrasé pour garder le taux de chaque opération.',
      },
    },
    {
      title: 'Gestion congélateur',
      subtitle: 'Projet personnel · Appli de vente de boissons (disponible)',
      type: 'personal',
      description:
        'Appli Android hors ligne pour un vendeur de boissons au congélateur à Kinshasa : achats par paquet, ventes, stock, crédits clients et bénéfice.',
      technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Supabase', 'React', 'Vite'],
      modules: [
        'Vente rapide (bouteille ou paquet, comptant ou crédit)',
        'Stock au coût moyen, pertes et inventaire',
        'Achats par paquet avec frais répartis',
        'Crédits clients, rappel WhatsApp ou SMS, relevé PDF',
        'Dépenses et bilans du jour, de la semaine et du mois',
        'Code PIN, empreinte ou visage',
        'Synchronisation en ligne et site d\'administration multi-boutiques',
      ],
      role: 'Full-Stack (conception et développement : mobile, base en ligne, site d\'administration)',
      metrics: 'Appli disponible, utilisable sans réseau.',
      details: {
        problem:
          'Un vendeur de boissons au congélateur doit savoir ce qu\'il a acheté et vendu, ce qu\'on lui doit et ce qu\'il gagne, sans cahier ni connexion.',
        solution:
          'Appli hors ligne avec vente en quelques touches, stock et bénéfice calculés, crédits clients suivis, et synchronisation vers un site d\'administration qui suit plusieurs boutiques.',
        architecture:
          'Expo Router et TypeScript, base SQLite locale, calculs métier dans un module séparé et testé, Supabase pour la synchronisation, site d\'administration en React construit avec Vite.',
        formLogic:
          'Vente par bouteille ou par paquet, comptant ou à crédit ; achats en francs ou en dollars avec frais répartis ; dépenses par catégorie.',
        apiStructure:
          'Synchronisation dans les deux sens : le téléphone envoie ses changements et reçoit ceux du serveur, la modification la plus récente gagne, sans doublon si l\'envoi est interrompu.',
        sqlOptimization:
          'Règles d\'accès Supabase qui limitent chaque vendeur à sa boutique, vérifiées par des tests de base de données.',
      },
    },
    {
      title: 'Versements motos',
      subtitle: 'Projet personnel · Suivi des taxis-motos (disponible)',
      type: 'personal',
      description:
        'Appli Android hors ligne pour que le propriétaire de taxis-motos à Kinshasa suive les versements journaliers de ses chauffeurs.',
      technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
      modules: [
        'Versements du jour par moto',
        'Motos, chauffeurs et affectations',
        'Contrats et historique des chauffeurs',
        'Papiers des motos (plaque, assurance, vignette, autorisation de transport) avec rappels',
        'Statistiques et courbe de la semaine',
        'Montants en francs et en dollars',
        'Reçus, partage et sauvegarde',
      ],
      role: 'Conception et développement (appli mobile)',
      metrics: 'Appli disponible, utilisable sans réseau.',
      details: {
        problem:
          'Le propriétaire de plusieurs taxis-motos doit savoir chaque jour quel chauffeur a versé, combien, et quels papiers vont expirer.',
        solution:
          'Écran du jour pour noter les versements, fiches motos et chauffeurs, rappels par notification avant l\'expiration des papiers, statistiques de la semaine.',
        architecture:
          'Expo Router et TypeScript, base SQLite locale, calculs (versements, jours travaillés, change, statistiques) dans un module séparé et testé.',
        formLogic:
          'Saisie des versements par jour, affectation d\'une moto à un chauffeur avec son tarif, papiers avec date d\'expiration.',
        apiStructure:
          'Pas de serveur : services locaux pour les reçus, le partage, les rappels et la sauvegarde.',
        sqlOptimization:
          'Base SQLite avec migrations ; montants en dollars comptés en cents pour éviter les erreurs d\'arrondi.',
      },
    },
    {
      title: 'Carnet de loyers',
      subtitle: 'Projet personnel · Appli pour bailleurs (disponible)',
      type: 'personal',
      description:
        'Appli mobile pour les bailleurs de Kinshasa : maisons, logements, locataires, contrats, loyers du mois, retards, reçus et rappels WhatsApp, sans réseau.',
      technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
      modules: [
        'Tableau du mois (attendu, reçu, reste, retards)',
        'Paiements notés à la main, partiels et avances',
        'Retards avec échéance et tolérance',
        'Reçus numérotés et rappels WhatsApp',
        'Biens, logements, locataires et contrats',
        'Export Excel (CSV) et sauvegarde',
      ],
      role: 'Conception et développement (appli mobile)',
      metrics: 'Appli disponible, utilisable sans réseau.',
      details: {
        problem:
          'Un bailleur qui a plusieurs maisons doit savoir d\'un coup d\'œil qui a payé, qui est en retard et combien de garanties il détient.',
        solution:
          'Tableau du mois avec courbes, paiements imputés d\'abord au mois impayé le plus ancien, reçus numérotés et rappels WhatsApp prêts à envoyer.',
        architecture:
          'Expo Router et TypeScript, base SQLite locale, calculs de loyers, retards, reçus et rappels dans des fonctions pures testées.',
        formLogic:
          'Paiement avec moyen (espèces, M-Pesa, Airtel Money, Orange Money, Afrimoney, banque), référence et note ; numéro congolais contrôlé dès la saisie ; contrats en dollars ou en francs.',
        apiStructure:
          'Pas de serveur : tout est enregistré sur le téléphone, avec export CSV et sauvegarde dans un fichier.',
        sqlOptimization:
          'Chaque enregistrement est complet ou annulé, jamais à moitié écrit ; identifiants prêts pour une future synchronisation.',
      },
    },
    {
      title: 'KubaNdako',
      subtitle: 'Projet personnel · Location de maisons à Kinshasa (en développement)',
      type: 'personal',
      description:
        'Appli qui réunit commissionnaires et locataires à Kinshasa : le locataire choisit une ville et voit les maisons sur une carte, repère vert pour libre et rouge pour prise, avec photos et vidéo. En cours de développement.',
      technologies: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'react-native-maps'],
      modules: [
        'Carte des maisons libres et prises',
        'Regroupement des repères au zoom et filtres',
        'Fiche de maison avec photos et vidéo',
        'Publication d\'annonces (photos et courte vidéo obligatoires)',
        'Favoris',
        'Connexion par code SMS',
      ],
      role: 'Full-Stack (conception et développement : mobile et base Supabase)',
      metrics: 'Projet en développement.',
      details: {
        problem:
          'Donner aux locataires de Kinshasa une vue claire des maisons à louer proposées par les commissionnaires, avec photos et vidéo.',
        solution:
          'Carte des communes avec repères colorés et bulles de regroupement, filtres, fiche détaillée, et publication d\'annonces avec photos et vidéo obligatoires.',
        architecture:
          'Expo Router et TypeScript, carte react-native-maps avec supercluster, Supabase (base, authentification, fonctions), règles métier dans un module séparé.',
        formLogic:
          'Création d\'annonce avec photos et vidéo obligatoires ; connexion par numéro de téléphone et code SMS.',
        apiStructure:
          'Supabase : migrations, règles d\'accès et fonctions serveur ; données de démonstration quand le serveur n\'est pas configuré.',
        sqlOptimization:
          'Schéma PostgreSQL géré par migrations Supabase ; regroupement des repères côté appli avec supercluster.',
      },
    },
    {
      title: 'KubaDevi',
      subtitle: 'Projet personnel · Devis pour freelances (en conception)',
      type: 'personal',
      description:
        'Application web de devis pour les freelances de RDC, en conception : on peut déjà créer un devis, le retrouver dans la liste et ouvrir sa fiche.',
      technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
      modules: [
        'Création de devis',
        'Liste et fiche des devis',
        'Numérotation à la suite (DEV-001, DEV-002…)',
        'Tableau de bord',
        'Partage par WhatsApp (prévu)',
        'Acompte par Mobile Money (prévu)',
      ],
      role: 'Conception et développement (web)',
      metrics: 'Projet en conception.',
      details: {
        problem:
          'Aider les freelances de RDC à préparer et envoyer leurs devis rapidement.',
        solution:
          'Création du devis, numérotation automatique et suivi dans un tableau de bord ; partage par WhatsApp et acompte par Mobile Money prévus.',
        architecture:
          'Next.js (App Router), React et TypeScript, Tailwind CSS et composants shadcn/ui ; base Supabase prévue.',
        formLogic:
          'Formulaire de devis avec le client et les lignes de prestation.',
        apiStructure:
          'Pour l\'instant, les devis restent dans le navigateur ; le branchement à Supabase est à venir.',
        sqlOptimization:
          'Tables prévues : profils, clients, devis et lignes de devis.',
      },
    },
  ],
  en: [
    // Professional projects
    {
      title: 'e-Recettes DRGK',
      subtitle: 'Kinshasa Revenue Directorate — City-Province',
      type: 'professional',
      description:
        'Comprehensive fiscal ERP platform for revenue management, tax declarations, audits, and regional tax collection.',
      technologies: ['Angular', 'Laravel', 'SQL Server', 'Redis', 'Docker'],
      modules: [
        'Tax declaration analysis',
        'Fiscal audit (Full-Stack)',
        'Taxpayer registry',
        'Property management',
        'Tax exemptions',
        'Vehicle sticker management',
        'Default taxation',
        'Charge sheets',
        'User & privilege management',
        'E-filing accounts',
        'Multi-tenant authentication',
        'Fiscal cross-checking',
      ],
      role: 'Full-Stack (Fiscal audit) · Frontend (other modules)',
      metrics: 'Platform used by 200+ tax agents managing 15,000+ taxpayers.',
      demoUrl: 'https://erp-dgrk-dev.apps.kubedev.hologram.cd/#/',
      details: {
        problem:
          'Tax processes were fragmented across multiple tools, causing data entry errors, duplicates, and significant processing delays.',
        solution:
          'Centralized ERP with interconnected business modules, automated workflows, and full traceability of fiscal operations.',
        architecture:
          'Modular Angular frontend, RESTful Laravel API, Redis workers for async processing, SQL Server for persistence.',
        formLogic:
          'Dynamic forms adapted to declaration type, cross-module validation, configurable tax rules.',
        apiStructure:
          'REST API with JWT authentication, role and fiscal context ACL, versioned endpoints, and OpenAPI documentation.',
        sqlOptimization:
          'Indexing on frequently searched columns, paginated queries, indexed views for summary reports.',
      },
    },
    {
      title: 'e-Recettes DRGPI',
      subtitle: 'Ituri Province Revenue Directorate',
      type: 'professional',
      description:
        'Fiscal ERP platform for e-filing management, default taxation, and tax agent administration.',
      technologies: ['Angular', 'Laravel', 'SQL Server', 'Redis'],
      modules: [
        'E-filing accounts',
        'ERP & e-filing authentication',
        'Default taxation',
        'Charge sheets',
        'User & privilege management',
        'Taxpayer registry',
        'Staff management',
      ],
      role: 'Frontend Angular',
      metrics: 'Managing 8,000+ e-filing accounts and 120+ tax agents.',
      details: {
        problem:
          'Agents had to juggle multiple interfaces to manage e-filings and default taxation cases.',
        solution:
          'Unified interface with contextual navigation, centralized dashboard, and quick access to ongoing cases.',
        architecture:
          'Angular frontend with NgRx state management, Laravel backend API, Redis cache for sessions.',
        formLogic:
          'Reactive forms with real-time validation, auto-save drafts, modification history.',
        apiStructure:
          'REST endpoints for account management, webhooks for e-filing notifications, audit logs.',
        sqlOptimization:
          'Composite indexes on multi-criteria searches, historical table partitioning by fiscal year.',
      },
    },
    {
      title: 'ERP DGI',
      subtitle: 'General Tax Directorate — Democratic Republic of Congo',
      type: 'professional',
      description:
        'National ERP system for managing tax exemptions, fiscal audits, payment notices, and default taxation.',
      technologies: ['Angular', 'Laravel', 'SQL Server', 'Elasticsearch'],
      modules: [
        'Tax exemptions',
        'Tax declaration analysis',
        'Fiscal audit',
        'Tax reassessment',
        'Non-filers (notice to file)',
        'Payment notices (MEP)',
        'Charge sheets',
        'Default taxation',
      ],
      role: 'Full-Stack Angular · Laravel',
      metrics: 'Deployed nationwide, used by 500+ DGI agents.',
      demoUrl: 'https://erp-dgi-dev.apps.kubedev.hologram.cd/#/',
      details: {
        problem:
          'Fiscal audit and collection processes were manual, leading to delays and lack of traceability.',
        solution:
          'Automated workflows with validation steps, automatic notifications, and real-time tracking dashboards.',
        architecture:
          'Angular frontend, Laravel API, Elasticsearch for full-text search on declarations and taxpayers.',
        formLogic:
          'Multi-step forms for fiscal audits, conditional validation based on exemption type.',
        apiStructure:
          'REST API with case state management, advanced search endpoints, PDF/Excel report exports.',
        sqlOptimization:
          'Optimized queries for taxpayer searches, indexes on MEP dates, aggregations for statistics.',
      },
    },
    {
      title: 'YokaStart',
      subtitle: 'Celebrity personalized video platform',
      type: 'professional',
      description:
        'Marketplace allowing fans to order personalized videos (birthdays, congratulations, etc.) from their favorite celebrities.',
      technologies: ['Angular', 'NestJS', 'PostgreSQL', 'Stripe'],
      modules: [
        'Celebrity catalog',
        'Custom order form',
        'Online payment (Stripe)',
        'Fan dashboard',
        'Video delivery interface',
      ],
      role: 'Frontend Angular',
      metrics: 'Platform in production with 50+ registered celebrities.',
      details: {
        problem:
          'Fans had no simple and secure way to get personalized videos from their idols.',
        solution:
          'Marketplace with celebrity selection, detailed request form, secure payment, and in-app video delivery.',
        architecture:
          'Angular frontend, NestJS API, Stripe integration for payments, cloud video storage.',
        formLogic:
          'Order form with dynamic fields per celebrity, message preview, payment validation.',
        apiStructure:
          'REST API with order management, Stripe webhooks for payment confirmations, email notifications.',
        sqlOptimization:
          'Indexes on celebrity searches by category, paginated catalog queries, popular profile caching.',
      },
    },
    {
      title: 'e-Patente',
      subtitle: 'Kinshasa Central Market license card management',
      type: 'professional',
      description:
        'License card management system for stall allocation and renewal at Kinshasa\'s central market.',
      technologies: ['Laravel', 'Blade', 'MySQL', 'Bootstrap'],
      modules: [
        'License card sales',
        'Annual renewal',
        'Merchant census forms',
        'Stall management',
        'Revenue reports',
      ],
      role: 'Frontend Blade (Laravel monolith)',
      metrics: 'Managing 3,000+ active license cards.',
      demoUrl: 'https://patente.hologram.cd/login',
      details: {
        problem:
          'Stall allocation was manual and paper-based, causing data loss and allocation conflicts.',
        solution:
          'Centralized system with digital registration, renewal tracking, and automatic card generation.',
        architecture:
          'Laravel monolithic application with Blade views, MySQL for persistence, PDF generation for cards.',
        formLogic:
          'Sale and renewal forms with merchant data validation, automatic annual fee calculation.',
        apiStructure:
          'Laravel routes for license CRUD management, authentication middleware, transaction logs.',
        sqlOptimization:
          'Indexes on expiration dates for renewal alerts, grouped queries for monthly reports.',
      },
    },
    // Personal project
    {
      title: 'Bahá\'í Census & Elections',
      subtitle: 'Personal project',
      type: 'personal',
      description:
        'Comprehensive platform for managing member census and organizing elections within the Bahá\'í community.',
      technologies: ['Angular', 'NestJS', 'PostgreSQL', 'Docker'],
      modules: [
        'Member census',
        'Local unit management (neighborhoods, sectors)',
        'Electoral process (eligibility, voting)',
        'Correspondence ballot management',
        'Result calculation and publication',
        'Statistical reports',
      ],
      role: 'Full-Stack (complete design and development)',
      metrics: 'Used to manage 2,000+ members and 5 electoral cycles.',
      details: {
        problem:
          'The manual census was incomplete and prone to duplicates — the same member could be registered multiple times or not at all, making it impossible to maintain a reliable list of eligible members. For elections, the main challenge was managing correspondence ballots — geographically distant members needed to vote without being physically present.',
        solution:
          'Centralized census with automatic duplicate detection and unique member profiles. Full coverage through hierarchical management by neighborhood and sector. Digital correspondence ballot system allowing remote members to submit their vote securely and traceably.',
        architecture:
          'Angular frontend with modular routing, NestJS API with JWT authentication, PostgreSQL for persistence, Docker deployment.',
        formLogic:
          'Census forms with member data validation, secure voting interface with confirmation, correspondence ballot status tracking (sent, received, counted).',
        apiStructure:
          'REST API with endpoints for census, ballot submission, and results, role-based ACL (admin, scrutineer, member).',
        sqlOptimization:
          'Indexes on eligibility criteria, optimized queries for vote counting, views for statistics by local unit.',
      },
    },
    {
      title: 'Amani',
      subtitle: 'Personal project · Artistic sharing platform (DRC)',
      type: 'personal',
      description:
        'Installable web platform (PWA) where Bahá\'í musicians, slam artists and poets in the DRC publish their works (audio, video, YouTube/Spotify links, texts) and announce their events.',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL'],
      modules: [
        'Publishing works (audio, video, YouTube/Spotify, texts)',
        'Built-in audio player and play counter',
        'Artist profiles',
        'Events with filters and calendar export',
        'Admin validation, moderation and featuring',
        'Sign-in with a +243 number or Google',
      ],
      role: 'Full-Stack (design and development)',
      metrics: 'Free listening for visitors, artists publish after validation.',
      details: {
        problem:
          'Give Bahá\'í musicians, slam artists and poets in the DRC a shared space to publish their works and announce their events.',
        solution:
          'Installable PWA with three profiles: visitors listen freely, artists publish after validation, and the admin validates, moderates, features content and follows the activity log.',
        architecture:
          'Next.js, React and TypeScript frontend with Tailwind CSS, NestJS API, PostgreSQL for persistence.',
        formLogic:
          'Forms to publish works (audio, video, YouTube/Spotify links, texts) and events, subject to admin validation; sign-in with a +243 number or Google.',
        apiStructure:
          'NestJS API for works, artist profiles, events (filters, calendar export), moderation and the activity log.',
        sqlOptimization:
          'PostgreSQL database for works, artists, events, the play counter and the activity log.',
      },
    },
    {
      title: 'KubaGest School',
      subtitle: 'Personal project · Multi-school management (in development)',
      type: 'personal',
      description:
        'School management platform for schools in Kinshasa and for promoters who run several schools, currently in development.',
      technologies: ['Laravel 13', 'PHP 8.3', 'PostgreSQL', 'Angular 17', 'PrimeNG', 'Flutter'],
      modules: [
        'Enrollment and attendance',
        'Discipline',
        'Grades, report cards and deliberations',
        'School fees by level and installments',
        'Payments and cash desk in CDF/USD, receipts, expenses',
        'Multi-school dashboard',
        'Roles, permissions and audit log',
      ],
      role: 'Full-Stack (design and development: REST API, web, mobile)',
      metrics: 'Project in development.',
      details: {
        problem:
          'Schools in Kinshasa and promoters who run several schools need to track each school\'s students, fees and cash desk in a single tool.',
        solution:
          'A platform covering school life (enrollment, attendance, discipline, grades, report cards, deliberations) and finances (fees by level and installments, CDF/USD cash desk, receipts, expenses), with a multi-school dashboard.',
        architecture:
          'Laravel 13 REST API (PHP 8.3), PostgreSQL, Angular 17 web app with PrimeNG, Flutter mobile app.',
        formLogic:
          'Forms for enrollment, grade entry and fee collection by installment, following each user\'s roles and permissions.',
        apiStructure:
          'REST API with per-school data isolation, roles and permissions, and an audit log of operations.',
        sqlOptimization:
          'Multi-school PostgreSQL schema with per-school data isolation and amounts in CDF and USD.',
      },
    },
    {
      title: 'KubaGest',
      subtitle: 'Personal project · Retail management for shops and grocery stores (in development)',
      type: 'personal',
      description:
        'Management software for shops and grocery stores in Kinshasa: owners track sales, stock, the cash desk and customer credit, even remotely. Currently in development.',
      technologies: ['NestJS', 'TypeORM', 'PostgreSQL', 'Angular', 'PrimeNG', 'Flutter'],
      modules: [
        'Product catalog, barcodes and prices',
        'Sales and mobile point of sale',
        'Stock at weighted average cost',
        'Purchasing, suppliers and goods receipts',
        'Cash desk in CDF and USD, exchange rates',
        'Customer credit and SMS reminders',
        'Dashboard, users, roles and audit log',
      ],
      role: 'Full-Stack (design and development: API, web, mobile)',
      metrics: 'Project in development.',
      details: {
        problem:
          'Shop and grocery store owners in Kinshasa need to keep control of sales, stock, payments and cash discrepancies, even when they are not on site.',
        solution:
          'A single API shared by a web app and a Flutter mobile app, covering the catalog, sales, stock, purchasing, the cash desk, customer credit and the dashboard.',
        architecture:
          'Versioned NestJS REST API with TypeORM and PostgreSQL, Angular web app with PrimeNG, Flutter mobile app, per-business data isolation (multi-tenant).',
        formLogic:
          'Sales and their payments, cash sessions per currency, goods receipts linked to purchases, customer credit with due dates and reminders.',
        apiStructure:
          'REST endpoints per module (catalog, sales, stock, purchasing, cash, credit, dashboard), JWT authentication, roles and permissions, audit log.',
        sqlOptimization:
          'Separate stock movements and balances, weighted average cost valuation, and a USD/CDF rate history that is never overwritten so each transaction keeps its rate.',
      },
    },
    {
      title: 'Gestion congélateur',
      subtitle: 'Personal project · Drinks sales app (available)',
      type: 'personal',
      description:
        'Offline Android app for a freezer drinks seller in Kinshasa: pack purchases, sales, stock, customer credit and profit.',
      technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Supabase', 'React', 'Vite'],
      modules: [
        'Quick sale (bottle or pack, cash or credit)',
        'Stock at average cost, losses and inventory',
        'Pack purchases with shared costs',
        'Customer credit, WhatsApp or SMS reminder, PDF statement',
        'Expenses and daily, weekly and monthly reports',
        'PIN code, fingerprint or face',
        'Online sync and multi-shop admin website',
      ],
      role: 'Full-Stack (design and development: mobile, online database, admin website)',
      metrics: 'App available, works without a network.',
      details: {
        problem:
          'A freezer drinks seller needs to know what was bought and sold, what customers owe and what the business earns, without a notebook or a connection.',
        solution:
          'Offline app with sales in a few taps, computed stock and profit, tracked customer credit, and sync to an admin website that follows several shops.',
        architecture:
          'Expo Router and TypeScript, local SQLite database, business logic in a separate tested module, Supabase for sync, React admin website built with Vite.',
        formLogic:
          'Sales by bottle or pack, cash or credit; purchases in francs or dollars with shared costs; expenses by category.',
        apiStructure:
          'Two-way sync: the phone sends its changes and receives the server\'s, the latest change wins, with no duplicates if a send is interrupted.',
        sqlOptimization:
          'Supabase access rules that limit each seller to their own shop, checked by database tests.',
      },
    },
    {
      title: 'Versements motos',
      subtitle: 'Personal project · Motorbike taxi tracking (available)',
      type: 'personal',
      description:
        'Offline Android app for motorbike taxi owners in Kinshasa to track their drivers\' daily payments.',
      technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
      modules: [
        'Daily payments per motorbike',
        'Motorbikes, drivers and assignments',
        'Driver contracts and history',
        'Motorbike papers (plate, insurance, road tax, transport permit) with reminders',
        'Statistics and weekly chart',
        'Amounts in francs and dollars',
        'Receipts, sharing and backup',
      ],
      role: 'Design and development (mobile app)',
      metrics: 'App available, works without a network.',
      details: {
        problem:
          'An owner of several motorbike taxis needs to know every day which driver paid, how much, and which papers are about to expire.',
        solution:
          'A daily screen to record payments, motorbike and driver records, notification reminders before papers expire, and weekly statistics.',
        architecture:
          'Expo Router and TypeScript, local SQLite database, calculations (payments, working days, exchange, statistics) in a separate tested module.',
        formLogic:
          'Daily payment entry, assigning a motorbike to a driver with a rate, papers with an expiry date.',
        apiStructure:
          'No server: local services for receipts, sharing, reminders and backup.',
        sqlOptimization:
          'SQLite database with migrations; dollar amounts stored in cents to avoid rounding errors.',
      },
    },
    {
      title: 'Carnet de loyers',
      subtitle: 'Personal project · App for landlords (available)',
      type: 'personal',
      description:
        'Mobile app for landlords in Kinshasa: properties, units, tenants, leases, monthly rent, late payments, receipts and WhatsApp reminders, without a network.',
      technologies: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
      modules: [
        'Monthly overview (expected, received, remaining, late)',
        'Manually recorded payments, partial and in advance',
        'Late payments with due day and grace period',
        'Numbered receipts and WhatsApp reminders',
        'Properties, units, tenants and leases',
        'Excel (CSV) export and backup',
      ],
      role: 'Design and development (mobile app)',
      metrics: 'App available, works without a network.',
      details: {
        problem:
          'A landlord with several houses needs to see at a glance who has paid, who is late and how much in deposits they hold.',
        solution:
          'Monthly overview with charts, payments applied first to the oldest unpaid month, numbered receipts and ready-to-send WhatsApp reminders.',
        architecture:
          'Expo Router and TypeScript, local SQLite database, rent, late payment, receipt and reminder logic in tested pure functions.',
        formLogic:
          'Payments with method (cash, M-Pesa, Airtel Money, Orange Money, Afrimoney, bank), reference and note; Congolese phone numbers checked on entry; leases in dollars or francs.',
        apiStructure:
          'No server: everything is stored on the phone, with CSV export and file backup.',
        sqlOptimization:
          'Each record is saved completely or not at all, never half-written; IDs ready for future sync.',
      },
    },
    {
      title: 'KubaNdako',
      subtitle: 'Personal project · House rentals in Kinshasa (in development)',
      type: 'personal',
      description:
        'App connecting house agents and tenants in Kinshasa: tenants pick a city and see houses on a map, green for available and red for taken, with photos and video. Currently in development.',
      technologies: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'react-native-maps'],
      modules: [
        'Map of available and taken houses',
        'Marker clustering on zoom and filters',
        'House page with photos and video',
        'Publishing listings (photos and a short video required)',
        'Favorites',
        'Sign-in with an SMS code',
      ],
      role: 'Full-Stack (design and development: mobile and Supabase backend)',
      metrics: 'Project in development.',
      details: {
        problem:
          'Give tenants in Kinshasa a clear view of the houses for rent offered by house agents, with photos and video.',
        solution:
          'Map of districts with colored markers and clustering, filters, a detailed house page, and listings that require photos and video.',
        architecture:
          'Expo Router and TypeScript, react-native-maps with supercluster, Supabase (database, authentication, functions), business rules in a separate module.',
        formLogic:
          'Listing creation with required photos and video; sign-in with a phone number and SMS code.',
        apiStructure:
          'Supabase: migrations, access rules and server functions; demo data when no server is configured.',
        sqlOptimization:
          'PostgreSQL schema managed with Supabase migrations; marker clustering in the app with supercluster.',
      },
    },
    {
      title: 'KubaDevi',
      subtitle: 'Personal project · Quotes for freelancers (in design)',
      type: 'personal',
      description:
        'Web app for freelancers in the DRC to prepare quotes, in design: you can already create a quote, find it in the list and open it.',
      technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
      modules: [
        'Quote creation',
        'Quote list and detail page',
        'Sequential numbering (DEV-001, DEV-002…)',
        'Dashboard',
        'WhatsApp sharing (planned)',
        'Mobile Money deposit (planned)',
      ],
      role: 'Design and development (web)',
      metrics: 'Project in design.',
      details: {
        problem:
          'Help freelancers in the DRC prepare and send their quotes quickly.',
        solution:
          'Quote creation, automatic numbering and tracking in a dashboard; WhatsApp sharing and Mobile Money deposits planned.',
        architecture:
          'Next.js (App Router), React and TypeScript, Tailwind CSS and shadcn/ui components; Supabase database planned.',
        formLogic:
          'Quote form with the client and service lines.',
        apiStructure:
          'For now, quotes stay in the browser; the Supabase connection is still to come.',
        sqlOptimization:
          'Planned tables: profiles, clients, quotes and quote lines.',
      },
    },
  ],
};

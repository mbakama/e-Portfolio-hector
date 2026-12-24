# Portfolio d'Hector

Site personnel d'Hector, développeur Full-Stack à Kinshasa (Angular, Laravel, NestJS), spécialisé dans les plateformes ERP et fiscales. Le site est en français et en anglais.

## Contenu

Les textes et les données se trouvent dans `src/app/data/` :

- `profile.ts` : e-mail, LinkedIn, GitHub et lien du CV. Un champ vide masque le lien correspondant.
- `projects.ts` : projets professionnels et personnels (`demoUrl` et `githubUrl` sont facultatifs).
- `experience.ts` : parcours professionnel.
- `tech-groups.ts` : compétences.
- `open-source.ts` : dépôts publics à mettre en avant. La section est masquée tant que la liste est vide.
- `i18n.ts` : libellés de l'interface en français et en anglais.

## Lancer le projet

```bash
npm install
npm start        # http://localhost:4200
npm run build    # sortie dans dist/
npm test
```

Stack : Angular 21, Tailwind CSS 4, Vitest.

# Cycle de l’Eau — Exploration interactive

Application éducative interactive permettant de découvrir et comprendre les **18 étapes du cycle de l’eau** grâce à un schéma animé avec info-bulles, un simulateur météo en direct, des statistiques mondiales, un glossaire scientifique et un défi ludique.

---

## Fonctionnalités principales

- **Schéma interactif & info-bulles** : 18 repères cliquables/survolables (*évaporation*, *condensation*, *évapotranspiration*, *sublimation*, *précipitation*, *infiltration*, *nappes souterraines*, *source*, etc.) avec filtres par milieu (*Atmosphère*, *Surface*, *Souterrain*), parcours guidé et **mode plein écran**.
- **Simulateur météo en direct** : curseurs de température solaire (`5 °C` à `40 °C`) et d’humidité (`15 %` à `100 %`) agissant immédiatement sur les animations (nuages, pluie, éclairs, vapeur, fonte des neiges).
- **Statistiques mondiales (Recharts)** : répartition eau salée / eau douce, graphique interactif des usages par secteur (*Agriculture*, *Industrie*, *Domestique*), courbe d’évolution *Évaporation vs Précipitations* reliée aux curseurs, repères de consommation journalière et temps de séjour.
- **Glossaire scientifique** : 17 définitions clés avec recherche, filtres par catégorie et lien direct vers l’illustration.
- **Défi ludique (Quiz)** : questions interactives jouables directement sur la carte ou par choix multiples.

---

## Déploiement sur La Forge des communs numériques éducatifs (`forge.apps.education.fr`)

Cette application est **100 % statique** (aucun serveur ni clé API requis) et prête pour un hébergement via **GitLab Pages** :

1. Créez un nouveau projet sur [forge.apps.education.fr](https://forge.apps.education.fr/).
2. Importez ou poussez l’ensemble des fichiers de ce dépôt sur la branche principale (`main` ou `master`).
3. Le fichier `.gitlab-ci.yml` déclenche automatiquement le job **`pages`**, qui exécute `npm install && npm run build` et publie le dossier `public/`.
4. Rendez-vous dans **Déploiement → Pages** pour récupérer l’adresse publique de votre application.
   > **Astuce :** dans **Déploiement → Pages**, vous pouvez décocher *« Utiliser un domaine unique »* afin d’obtenir une URL lisible du type `https://<identifiant>.forge.apps.education.fr/<nom-du-projet>/` (les chemins relatifs `base: './'` sont déjà configurés dans `vite.config.ts`).

---

## Développement en local

```bash
npm install
npm run dev
```

Pour générer la version de production statique (dossier `dist/`) :

```bash
npm run build
```

---

## Crédits et licence

- Application réalisée à des fins éducatives avec Google AI Studio (modèle Gemini).
- Conception et développement : **Benjamin Marchetti**.
- Licence : **Apache-2.0** (voir le fichier `LICENSE`).

# Portfolio Maxime Casal — version finale, site statique

Design : fond blanc cassé, vert profond, navigation et cartes modernes. Les photos complémentaires restent à ajouter.

## Structure

- `index.html` — accueil, réflexion, projets et convictions.
- `about.html` — mon histoire.
- `vision.html` — ma vision de la GRC.
- `projets.html` — réalisations personnelles et expériences.
- `orivane.html` — présentation d’Orivane ISRA.
- `styles.css` / `app.js` — design et interactions.
- `site-config.js` — **seul fichier à configurer** après la mise en ligne d’Orivane.
- `assets/` — portrait temporaire issu du CV, CV français le plus récent.

## Relier Orivane au portfolio

Une fois Orivane déployé sur son propre projet Vercel :

1. Ouvrir `site-config.js`.
2. Remplacer `orivaneUrl: ""` par **l’URL HTTPS exacte** de l’application, par exemple `orivaneUrl: "https://mon-app.vercel.app"` (exemple uniquement).
3. Publier/pousser uniquement le dépôt du portfolio.

Les boutons « Explorer l’application » de l’accueil, de la page projets et de la page Orivane pointeront alors automatiquement vers le site externe et s’ouvriront dans un nouvel onglet. Sans cette adresse, les boutons sont volontairement inactifs ; les pages de présentation restent accessibles.

**Aucune copie de Django, aucune base SQLite, aucun Web Worker/Pyodide ni accès d’écriture GitHub n’est inclus dans ce portfolio.** Le déploiement d’Orivane doit être géré dans son propre projet.

## Publication sur Vercel

Cette version est un site **HTML/CSS/JavaScript statique** : importer son propre dépôt dans Vercel, sans étape de build nécessaire. Les liens internes sont relatifs et les cinq pages utilisent le même style.

## Fonctionnalités

- Animations réactivées à chaque entrée dans le champ de vision, en montée comme en descente, et réduction du mouvement respectée.
- Popup de contact avec affichage de l’adresse et bouton de copie ; pas de `mailto:`.
- CV disponible depuis le header, y compris sur mobile ; plus de lien CV dans le footer.
- Texte de pied de page « Conçu pour raconter ».
- Orivane reste une application hébergée et administrée séparément.

## Note concernant les visuels

Le visuel « tableau de bord Orivane » visible dans le portfolio est une **illustration conceptuelle**, pas une capture du vrai produit. Il sera remplacé lorsqu’une capture sera disponible. Le portrait actuel est celui extrait du CV et pourra être remplacé par une photo de meilleure qualité.

## Tester en local

Ouvrir `index.html` dans un navigateur ou exécuter `python3 -m http.server 8000` puis visiter `http://localhost:8000/`.

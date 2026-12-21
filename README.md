# Portfolio professionnel de Maxime Casal

Site vitrine statique consacré à mon parcours et à mes travaux en cybersécurité, gouvernance, gestion des risques et conformité.

## Architecture

- `index.html` — présentation, travaux professionnels, projet personnel, sujets d'étude et formation.
- `projets.html` — répertoire des projets personnels.
- `parcours.html` — expériences, formation et certifications obtenues.
- `styles.css` — identité visuelle et responsive design.
- `app.js` — navigation mobile, animations et fenêtre de contact.
- `site-config.js` — URL publique du projet Orivane.
- `assets/` — portrait et CV au format PDF.

Les anciennes URL `about.html`, `vision.html` et `orivane.html` sont conservées sous forme de redirections légères afin d'éviter les liens cassés.

## Fonctionnement

Le portfolio est un site HTML, CSS et JavaScript sans étape de compilation, backend, base de données ou dépendance externe.

- Le bouton CV ouvre `assets/Maxime_Casal_CV_FR.pdf`.
- Le bouton Contact ouvre une fenêtre contenant l'adresse e-mail et le profil LinkedIn.
- Les liens Orivane ouvrent directement l'étude interactive dans un nouvel onglet.

L'URL d'Orivane est centralisée dans `site-config.js`. Le lien explicite présent dans le HTML sert de solution de repli si le fichier de configuration ne peut pas être chargé.

## Tester localement

Le site peut être ouvert directement depuis `index.html`. Pour reproduire un hébergement HTTP local :

```bash
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000/`.

## Déploiement

Le dépôt peut être importé tel quel dans Vercel. Aucune commande de build n'est nécessaire.

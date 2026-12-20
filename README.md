# Site vitrine

Site statique : création de sites simples et amélioration de sites existants pour les indépendants de Loire-Atlantique.

## Structure

```
index.html                 accueil : les deux choix, 4 prix, méthode, questions, contact, textes légaux
autres-prestations.html    ateliers de cadrage, revues, refonte et outils sur mesure
css/style.css     les styles
js/main.js        ouverture des textes légaux, présélection du choix dans le formulaire, envoi du formulaire
fonts/            Fraunces et Instrument Sans (licence SIL OFL)
```

Aucune étape de compilation : ouvrir `index.html` dans un navigateur suffit.

## Avant la mise en ligne

- Retirer `<meta name="robots" content="noindex">` des deux pages.
- Remplacer les textes entre crochets : `[NOM DE L’ACTIVITÉ]`, `[PRÉNOM NOM]`, `[EMAIL]`, `[SIRET]`, `[NOM ET ADRESSE DE L’HÉBERGEUR]`.
- Remplacer `VOTRE_ID` dans l'adresse du formulaire (Formspree).
- Remplacer `https://www.votre-domaine.fr/` par le vrai domaine.

---
name: "[NOM DE L’ACTIVITÉ]"
description: "Site d’un studio web indépendant : page blanche franche, grande grotesque, un seul bleu vif, le travail montré comme une capture produit nette."
colors:
  studio-blue: "#2747F5"
  studio-blue-deep: "#1A33CC"
  blue-mist: "#DDE3FF"
  blue-on-ink: "#8EA0FF"
  ink: "#0E1116"
  ink-hover: "#2A2F38"
  slate-muted: "#525A66"
  ink-panel-muted: "#B4BAC5"
  paper-white: "#FFFFFF"
  cool-grey: "#F4F5F7"
  hairline: "#E4E6EA"
  outline-grey: "#C9CDD4"
  error-field: "#FF8F8F"
  error-bg: "#FFE4E4"
  error-text: "#7A1212"
typography:
  display:
    fontFamily: "Hanken Grotesk, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.55rem, 4.6vw, 4.4rem)"
    fontWeight: 750
    lineHeight: 0.98
    letterSpacing: "-0.038em"
  display-page:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 6vw, 5.4rem)"
    fontWeight: 750
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 3.4vw, 2.9rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 2.3vw, 2.1rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title-sm:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  price:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 2.7vw, 2.4rem)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tnum, lnum"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 600
    lineHeight: 1.3
  small:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  focus: "6px"
  field: "12px"
  card: "14px"
  panel: "20px"
  panel-lg: "24px"
  pill: "999px"
spacing:
  gutter: "max(4.5vw, 20px)"
  container: "1240px"
  band: "clamp(72px, 9vw, 128px)"
  stack-sm: "10px"
  grid-gap: "16px"
  stack-md: "22px"
  stack-lg: "28px"
  column-gap: "64px"
components:
  button-primary:
    backgroundColor: "{colors.studio-blue}"
    textColor: "{colors.paper-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 22px 12px 26px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.studio-blue-deep}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 22px 12px 26px"
    height: "52px"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
    height: "52px"
  button-ink-hover:
    backgroundColor: "{colors.ink-hover}"
  button-on-blue:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.studio-blue}"
    rounded: "{rounded.pill}"
    height: "52px"
  button-on-blue-hover:
    backgroundColor: "{colors.blue-mist}"
  offer-panel-create:
    backgroundColor: "{colors.studio-blue}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.panel}"
    padding: "28px 32px 32px"
  offer-panel-improve:
    backgroundColor: "{colors.cool-grey}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "28px 32px 32px"
  price-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "22px 24px"
  service-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "clamp(24px, 3vw, 36px)"
  chip-link:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
    height: "42px"
  contact-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.panel-lg}"
    padding: "clamp(32px, 5vw, 72px)"
  input-on-ink:
    backgroundColor: "rgba(255,255,255,.06)"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.field}"
    padding: "13px 16px"
    height: "54px"
  step-marker:
    backgroundColor: "{colors.studio-blue}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
    size: "40px"
---

# Design System: [NOM DE L’ACTIVITÉ]

## Overview

**Creative North Star: « La vitrine du studio »**

Le site d’un studio web indépendant, au standard du genre et exécuté avec rigueur. Une page blanche franche, de grandes phrases en grotesque serrée, un seul bleu vif qui désigne ce qu’on peut faire, et le travail montré comme une capture produit nette : un site d’exemple complet (ordinateur + téléphone) posé sur un panneau gris. Le site prouve le savoir-faire par sa propre finition, pas par des affirmations.

La densité est aérée mais pas creuse : des bandes de section généreuses, des panneaux arrondis qui regroupent l’information (les deux choix, les prix, le contact), des filets fins qui structurent les listes. La profondeur reste douce : les surfaces sont plates au repos, seules les cartes de prix et de prestations se soulèvent au survol, et la capture d’exemple porte une ombre longue de « produit posé ».

Rejeté explicitement (choix du 2026-12-20) : le déguisement d’ambiance (papier, outils, chaleur pêche / corail / Fraunces de la version précédente) et toute décoration sans rôle.

**Key Characteristics:**
- Fond blanc, encre presque noire, un seul bleu vif réservé aux actions principales et au panneau « Créer ».
- Une seule famille, Hanken Grotesk auto-hébergée, de 400 à 800 ; titres serrés en approche négative.
- Panneaux arrondis 20 px, boutons et étiquettes en pilule, cartes blanches sur panneaux colorés.
- Ombres douces, longues, décalées vers le bas ; jamais d’ombre dure.
- Flèches SVG maison dans les boutons, qui avancent de 3 px au survol.
- Les prix sont des chiffres de premier plan, en graisse 750 et chiffres tabulaires.

## Colors

Une palette froide et sobre : blanc, gris clair, encre, et un bleu électrique unique qui fait tout le travail d’orientation.

### Primary
- **Bleu studio** (#2747F5) : actions principales (bouton plein, bouton « Me contacter »), fond du panneau « Créer », pastilles d’étape 1-2-3, chiffres des prix sur fond blanc, choix coché dans le formulaire, sélection de texte, contour de focus, soulignés de liens.
- **Bleu profond** (#1A33CC) : survol du bouton plein, uniquement.
- **Brume bleue** (#DDE3FF) : texte secondaire posé sur le bleu studio, et survol du bouton blanc dans le panneau « Créer ».
- **Bleu sur encre** (#8EA0FF) : la version claire du bleu sur le panneau contact noir (soulignés de liens, focus, curseur de saisie).

### Neutral
- **Encre** (#0E1116) : texte principal, panneau contact, bouton du panneau « Améliorer », cadre du téléphone, filets forts en tête de liste (méthode, questions).
- **Encre survol** (#2A2F38) : survol du bouton encre.
- **Ardoise** (#525A66) : texte secondaire, chapeaux, descriptions de prix, liens de navigation au repos.
- **Gris clair sur encre** (#B4BAC5) : texte secondaire sur le panneau contact.
- **Blanc** (#FFFFFF) : fond de page, cartes de prix et de prestations.
- **Gris froid** (#F4F5F7) : blocs secondaires (panneau « Améliorer », bandes grises, scène de la capture, pastille des questions).
- **Filet** (#E4E6EA) : séparateurs fins, bordures de cartes de prestation.
- **Contour gris** (#C9CDD4) : bordure du bouton fantôme, des étiquettes pilule et des mentions « Sur devis ».

### Erreur
- **Champ invalide** (#FF8F8F), **fond d’erreur** (#FFE4E4) et **texte d’erreur** (#7A1212) : uniquement pour les états d’erreur du formulaire.

### Palette du site d’exemple (hors système)
La capture montre un client fictif (une menuiserie) avec sa propre identité : crème #FBF8F3, brun #2A2119, sable #EFE4D3, bois #DCC6A6, beige #EBDDC8, taupe #6B5D4F. Ces valeurs appartiennent à l’exemple et ne doivent jamais servir à l’interface du studio.

### Named Rules
**The One Blue Rule.** Le bleu studio n’existe qu’en un seul usage : ce qu’on peut faire (actions principales, choix coché, focus) et le panneau « Créer ». Aucune étiquette, badge ou décoration ne le porte. Un deuxième élément bleu qui n’est pas une action dilue l’orientation.

**The Borrowed Palette Rule.** Les couleurs chaudes du site d’exemple restent dans la capture. Elles démontrent qu’un site fait ici a sa propre identité ; elles ne remontent jamais dans l’interface.

## Typography

**Display Font:** Hanken Grotesk (avec system-ui, -apple-system, Segoe UI, Roboto, sans-serif)
**Body Font:** Hanken Grotesk (même pile)

**Character:** Une seule grotesque variable, auto-hébergée, utilisée sur toute sa plage de graisses. Les titres sont serrés et denses (approche de -0.025 à -0.04 em, interlignage proche de 1), le texte courant reste ouvert et lisible.

### Hierarchy
- **Display** (750, clamp(2.55rem, 4.6vw, 4.4rem), 0.98) : titre du premier écran, sur trois lignes. Sur téléphone, clamp(2.2rem, 10.4vw, 2.9rem).
- **Display de page** (750, clamp(2.8rem, 6vw, 5.4rem), 0.98) : titre d’une page secondaire sans capture à côté.
- **Headline** (700, clamp(2.1rem, 3.4vw, 2.9rem), 1) : titres de section.
- **Title** (700, clamp(1.7rem, 2.3vw, 2.1rem)) : titres des deux panneaux d’offre ; **Title-sm** (700, 1.45 à 1.5rem) pour les étapes et les prestations.
- **Price** (750, clamp(1.9rem, 2.7vw, 2.4rem), 1, chiffres tabulaires et alignés) : montants. En bleu studio sur une carte blanche du panneau « Créer » et sur les prestations ; en encre dans le panneau « Améliorer ».
- **Body** (400, 1.0625rem, 1.6 ; 1rem sous 640 px) : texte courant, limité entre 38 et 66 caractères par ligne selon le bloc.
- **Lead** (400, 1.125rem à 1.2rem, ardoise) : chapeaux de section et sous-titre du premier écran, 40 à 50 caractères.
- **Label** (600, 0.98rem, 1.3) : libellés de formulaire, boutons (600, 1rem), questions dépliables (600, 1.12rem).
- **Small** (400, 0.92rem à 0.97rem, ardoise) : mentions de paiement, pied de page, notes.

### Named Rules
**The Tight Headline Rule.** Tout titre a une approche négative (de -0.025 em à -0.04 em) et un interlignage entre 0.98 et 1.15, avec `text-wrap: balance`. Un titre à approche nulle sort du système.

**The Numbers Lead Rule.** Un prix est toujours affiché à la taille Price, graisse 750, chiffres tabulaires, sans retour à la ligne. « Sur devis » n’est pas un chiffre : il prend la forme d’une pilule à contour gris, en 600 / 0.95rem.

## Layout

Conteneur centré de 1240 px, marges latérales `max(4.5vw, 20px)`. Les sections sont des bandes pleine largeur avec un rembourrage vertical clamp(72px, 9vw, 128px) ; une bande sur deux peut passer au gris froid. Les en-têtes de section sont une grille à deux colonnes égales (titre à gauche, chapeau à droite, alignés en bas, écart 64 px).

Grilles récurrentes : deux panneaux d’offre côte à côte (écart 16 px) ; trois étapes en colonnes, chacune sous un filet encre ; questions en grille 1 : 1.8 avec le titre collant à gauche ; contact en 1 : 1.4 ; premier écran en 1 : 1.08 (texte, puis capture).

Le premier écran doit laisser voir le début de la rangée des prix (999 € / 99 €) à 1440 × 900 : son rembourrage vertical est volontairement court (clamp(16px, 2vw, 28px)).

Points de rupture : 1100 px (la navigation passe sur sa propre ligne), 960 px (toutes les grilles à une colonne, étapes en liste avec pastille à gauche), 720 px (offres, prestations et paires de champs empilées), 640 px (navigation mobile, boutons pleine largeur, panneau contact resserré à 12 px des bords), 380 px (logo et bouton réduits).

## Elevation & Depth

Système hybride, plat par défaut. La structure vient des aplats (blanc, gris froid, bleu, encre) et des filets ; l’ombre ne sert qu’à deux choses : poser la capture d’exemple comme un objet, et répondre au survol des cartes.

### Shadow Vocabulary
- **Soulèvement** (`box-shadow: 0 18px 36px -18px rgba(14,17,22,.28), 0 2px 6px -2px rgba(14,17,22,.08)`) : cartes de prix et de prestations au survol, avec une translation de -3 px.
- **Produit posé** (`box-shadow: 0 30px 60px -28px rgba(14,17,22,.35), 0 2px 8px -2px rgba(14,17,22,.08)`) : fenêtre de navigateur de la capture.
- **Téléphone** (`box-shadow: 0 28px 50px -20px rgba(14,17,22,.5)`) : téléphone de la capture.
- **Focus de champ** (`box-shadow: 0 0 0 3px rgba(39,71,245,.45)`) : champ actif sur le panneau contact.

### Named Rules
**The Rest Is Flat Rule.** Au repos, aucune carte ni panneau de l’interface ne porte d’ombre. L’ombre apparaît au survol, ou sur l’objet montré (la capture).

**The Soft Drop Rule.** Toute ombre est longue, floue, à étalement négatif et décalée vers le bas, teintée de l’encre. Jamais d’ombre dure ni décalée en diagonale.

## Shapes

Des coins franchement arrondis, en trois niveaux : panneaux 20 px (24 px pour le grand panneau contact), cartes internes 14 px, champs 12 px. Tout ce qui est cliquable et court (boutons, étiquettes, choix du formulaire, « Sur devis ») est en pilule complète. Les pastilles d’étape et les boutons de dépliage des questions sont des cercles (40 px et 34 px). Les filets sont fins : 1 px gris (#E4E6EA) pour séparer, 1 px encre pour ouvrir une liste importante. Le focus clavier est un contour bleu de 2 px décalé de 3 px, coins 6 px.

Les icônes sont des traits SVG maison (épaisseur 1.9, extrémités arrondies) ; les illustrations du site d’exemple sont des dessins au trait de menuiserie (trait #2A2119 de 1.3 non mis à l’échelle, aplats bois #DCC6A6), jamais des motifs CSS.

## Components

### Buttons
Pilules franches, confiantes, avec une flèche qui avance.
- **Shape:** pilule complète (999px), hauteur minimale 52 px (44 px pour le bouton de l’en-tête), bordure 1.5 px de la couleur du fond.
- **Primary:** fond bleu studio, texte blanc 600 / 1rem, rembourrage 12px 22px 12px 26px, flèche SVG 18 px à droite.
- **Hover / Focus:** fond bleu profond, flèche décalée de 3 px vers la droite (0.3s, `cubic-bezier(.16,1,.3,1)`) ; enfoncement de 1 px à l’appui ; focus en contour bleu 2 px.
- **Ghost:** fond transparent, contour gris #C9CDD4, texte encre ; au survol le contour passe à l’encre.
- **Variantes de panneau:** dans le panneau « Créer », bouton blanc à texte bleu (survol brume bleue, focus blanc) ; dans le panneau « Améliorer », bouton encre (survol #2A2F38).
- **Disabled:** opacité 0.55, curseur d’attente, flèche immobile.

### Chips
- **Style:** pilule blanche, contour #C9CDD4, texte encre 600 / 0.95rem, hauteur 42 px ; au survol le contour passe à l’encre. Sert de lien d’orientation en face de chaque situation.
- **Choix du formulaire:** pilule transparente à contour blanc 24 % sur le panneau encre ; cochée, elle passe au bleu studio, texte blanc 600.

### Cards / Containers
- **Panneaux d’offre:** coins 20 px, « Créer » en bleu studio, « Améliorer » en gris froid ; rembourrage 28px 32px 32px ; le bouton se cale en bas.
- **Cartes de prix:** blanches, coins 14 px, rembourrage 22px 24px, nom à gauche et prix à droite sur une ligne de base commune, description en dessous ; soulèvement au survol.
- **Cartes de prestation:** blanches, filet 1 px (#E4E6EA, blanc sur bande grise), coins 20 px, prix en bleu en haut à droite, fiche en liste de définitions séparée par des filets.
- **Panneau contact:** encre, coins 24 px (20 px sur téléphone), texte blanc.

### Inputs / Fields
- **Style:** sur le panneau encre uniquement : fond blanc 6 %, contour blanc 18 %, coins 12 px, hauteur minimale 54 px, texte blanc 400 / 1.05rem.
- **Focus:** contour bleu sur encre (#8EA0FF), fond blanc 9 %, halo bleu 3 px.
- **Error:** contour #FF8F8F (`:user-invalid`) ; message d’erreur en bloc #FFE4E4 / #7A1212, coins 12 px. Message de succès en bloc blanc, texte encre 600.

### Navigation
- **Style:** logo texte en 800 / 1.2rem, approche -0.03em ; quatre liens ardoise 500 / 0.97rem, encre au survol, sans soulignement ; bouton pilule bleu « Me contacter » à droite.
- **Sous 1100 px:** les liens passent sur une ligne propre sous le logo.
- **Sous 640 px:** une seule rangée défilable horizontalement, cibles de 44 px, barre de défilement masquée, fondu sur le bord droit (masque à 82 %) qui signale la suite.

### Questions dépliables
Liste sous un filet encre, chaque question séparée par un filet gris ; question en 600 / 1.12rem ; à droite un cercle gris de 34 px portant un plus dessiné en dégradés de 1.5 px, qui devient un moins à l’ouverture.

### Capture du site d’exemple (signature)
Une fenêtre de navigateur (barre blanche, trois points, adresse en pilule) contenant un site vitrine fictif complet, et un téléphone à cadre encre posé devant, sur une scène gris froid à coins 20 px. Tout est dimensionné en unités de conteneur pour rester net à toute largeur. À l’arrivée, le téléphone glisse en place (1.1s, `cubic-bezier(.16,1,.3,1)`, départ décalé de 22 % / 18 % et incliné de 5°) ; désactivé en mouvement réduit. La légende sous la capture dit toujours qu’il s’agit d’un exemple.

## Do's and Don'ts

### Do:
- **Do** réserver le bleu studio (#2747F5) aux actions principales, au choix coché, au focus et au panneau « Créer ».
- **Do** afficher chaque prix en graisse 750, chiffres tabulaires, dès le premier écran.
- **Do** utiliser des pilules (999px) pour tout ce qui est cliquable et court, et des coins de 20 px pour les panneaux.
- **Do** garder les surfaces plates au repos et réserver l’ombre « soulèvement » au survol des cartes, avec une translation de -3 px.
- **Do** dessiner les icônes et les illustrations en SVG au trait, maison.
- **Do** couper le glissement du téléphone, les soulèvements et les flèches animées sous `prefers-reduced-motion`.
- **Do** garder des cibles tactiles d’au moins 44 px.

### Don't:
- **Don't** poser le bleu sur une étiquette, un badge ou une décoration : un seul bleu, un seul sens.
- **Don't** réintroduire l’ambiance chaleureuse abandonnée (fond pêche, corail, aubergine, Fraunces) ni un déguisement papier / outils.
- **Don't** utiliser les couleurs du site d’exemple (crème, brun, sable, bois) en dehors de la capture.
- **Don't** ajouter une deuxième famille de caractères ni une police d’affichage système.
- **Don't** mettre d’ombre dure ou décalée en diagonale.
- **Don't** remplacer les illustrations du site d’exemple par des rayures ou des motifs CSS.

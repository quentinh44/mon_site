---
name: "[NOM DE L’ACTIVITÉ]"
description: "Site d’un consultant web indépendant : un atelier chaleureux, fond crème, terre cuite et olive, formes d’argile et grands arrondis, le travail montré comme une pièce posée sur un établi."
colors:
  cream: "#F3E6D4"
  paper: "#FFF8EE"
  sand: "#EAD5BA"
  clay: "#E9A77E"
  ink: "#2B1B12"
  ink-muted: "#6B5444"
  hairline: "rgba(43,27,18,.16)"
  terracotta: "#A9411B"
  terracotta-deep: "#8A3416"
  on-terracotta: "#FFE6D3"
  olive: "#5E6B3A"
  olive-deep: "#4A552C"
  on-olive: "#EFE8D2"
  on-ink: "#D9C6B4"
  ember: "#F0A27A"
  error-field: "#FF9B85"
  error-bg: "#FFDCD2"
  error-text: "#7A1F0E"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.6rem, 4.6vw, 4.2rem)"
    fontWeight: 760
    lineHeight: 0.97
    letterSpacing: "-0.04em"
  display-page:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.8rem, 6vw, 5.4rem)"
    fontWeight: 760
    lineHeight: 0.97
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(2.1rem, 3.4vw, 2.8rem)"
    fontWeight: 720
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 720
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  quote:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.3rem, 2.3vw, 1.9rem)"
    fontWeight: 680
    lineHeight: 1.2
    letterSpacing: "-0.028em"
  price:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(1.9rem, 2.7vw, 2.4rem)"
    fontWeight: 760
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\", \"lnum\""
  lead:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.005em"
  fine:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  field: "16px"
  card: "20px"
  panel: "32px"
  band: "clamp(32px, 5vw, 64px)"
  contact: "clamp(32px, 4vw, 48px)"
  pill: "999px"
spacing:
  gutter: "max(4.5vw, 20px)"
  container: "1240px"
  band-y: "clamp(72px, 9vw, 128px)"
  band-y-tight: "clamp(56px, 7vw, 96px)"
  grid-gap: "18px"
  route-gap: "24px"
  card-pad: "28px"
  form-gap: "22px"
components:
  button-primary:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px 12px 28px"
    height: "54px"
  button-primary-hover:
    backgroundColor: "{colors.terracotta-deep}"
    textColor: "{colors.paper}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 24px 12px 28px"
    height: "54px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-on-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "54px"
  button-on-panel-hover:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink}"
  offer-panel-create:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.paper}"
    rounded: "{rounded.panel}"
    padding: "24px 32px 32px"
  offer-panel-improve:
    backgroundColor: "{colors.olive}"
    textColor: "{colors.paper}"
    rounded: "{rounded.panel}"
    padding: "24px 32px 32px"
  price-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px 24px"
  paper-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "28px"
  tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
    height: "44px"
  tag-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  contact-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.contact}"
    padding: "clamp(32px, 5vw, 72px)"
  input-on-ink:
    backgroundColor: "rgba(255,248,238,.07)"
    textColor: "{colors.paper}"
    rounded: "{rounded.field}"
    padding: "13px 18px"
    height: "54px"
  choice-pill-checked:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
    height: "44px"
---

# Design System: [NOM DE L’ACTIVITÉ]

## Overview

**Creative North Star: "L’atelier d’argile"**

Le site est un atelier chaleureux : un fond crème, des aplats de terre cuite et d’olive, de grandes formes organiques et des arrondis généreux. Le savoir-faire se montre comme une pièce posée sur un établi : le site d’exemple (une menuiserie, ordinateur et téléphone) repose sur une grande forme d’argile qui change lentement de contour. Tout est mat, doux et accueillant ; rien n’est blanc clinique, rien n’est bleu « tech ».

La densité est calme : de larges bandes de section, deux grands panneaux de couleur pour les deux choix, des cartes papier posées dessus. Une seule famille de caractères, Bricolage Grotesque, porte tout le système, lourde et serrée dans les titres, ouverte et lisible dans le texte. La profondeur vient des aplats de couleur empilés (crème, sable, papier) et d’ombres douces tombant vers le bas, jamais de contours durs.

Ce système remplace la direction blanche « studio » (blanc, bleu unique, Hanken Grotesk), abandonnée. Il est issu de la direction « A · Argile », choisie le 2026-12-20 parmi trois maquettes chaleureuses (`.impeccable/mocks/warm/a-argile.html`). Un écart assumé avec la maquette : la terre cuite est livrée en #A9411B au lieu de #C2502A, pour tenir 4,5:1 sur le texte secondaire du panneau « Créer » et sur les liens terre cuite posés sur la crème.

**Key Characteristics:**
- Fond crème chaud, cartes papier plus claires, bandes sable aux coins très arrondis.
- Deux couleurs d’action et de choix : terre cuite (créer, agir) et olive (améliorer).
- Formes d’argile organiques et cercles pleins en arrière-plan, jamais sous la navigation.
- Bricolage Grotesque seule, titres à 720–760 avec interlettrage négatif.
- Boutons et étiquettes en pilule, panneaux à 32 px, cartes à 20 px.
- Ombres douces et brunes, décalées vers le bas, uniquement en réponse au survol ou pour soulever l’exemple.
- Typographie française : espace fine insécable avant ? : ! ; et à l’intérieur des guillemets « ».

## Colors

Une palette de terre : crème et sable pour le sol, encre brun foncé pour le texte, terre cuite et olive pour les deux voies, argile pour la matière décorative.

### Primary
- **Terre cuite** (terracotta): couleur d’action unique. Boutons principaux, pilule « Me contacter », panneau « Créer », prix du panneau Créer, pastille de l’étape 1, liens accentués (« Voir les autres prestations »), choix coché du formulaire, soulignés de liens, anneau de focus, sélection de texte.
- **Terre cuite profonde** (terracotta-deep): survol des boutons terre cuite.
- **Crème sur terre cuite** (on-terracotta): texte secondaire sur le panneau Créer (« Vous n’avez pas encore de site », ce qui est compris).

### Secondary
- **Olive** (olive): la seconde voie. Panneau « Améliorer », prix du panneau Améliorer, pastille de l’étape 2, prix des cartes posées sur une bande sable.
- **Olive profonde** (olive-deep): réserve pour un survol sur olive.
- **Crème sur olive** (on-olive): texte secondaire sur le panneau Améliorer.

### Tertiary
- **Argile** (clay): matière décorative. La grande forme organique sous le site d’exemple, la petite forme de l’en-tête de page secondaire, le survol des boutons plus/moins des questions.
- **Braise** (ember): l’accent sur fond encre. Soulignés de liens, anneau de focus, contour et halo du champ actif dans le panneau de contact.

### Neutral
- **Crème** (cream): fond de toutes les pages, couleur de thème du navigateur.
- **Papier** (paper): cartes de prix, cartes d’étape, cartes de prestation, étiquettes, texte sur les panneaux de couleur et sur l’encre.
- **Sable** (sand): bandes de section mises en avant, grand cercle du premier écran, pastilles plus/moins des questions, survol du bouton papier.
- **Encre** (ink): texte principal, contour du bouton fantôme et des étiquettes, panneau de contact, pastille de l’étape 3, filet haut de la liste des questions.
- **Encre adoucie** (ink-muted): texte secondaire, chapeaux, descriptions de prix, navigation au repos, mentions fines.
- **Filet** (hairline): séparateurs de listes, de questions, de pied de page et des définitions.
- **Encre claire** (on-ink): texte secondaire dans le panneau de contact.
- **Erreurs** (error-field, error-bg, error-text): contour de champ invalide sur encre, et message d’échec d’envoi.

### Named Rules
**La règle des deux voies.** Terre cuite = créer et agir ; olive = améliorer. Une nouvelle surface ne crée pas une troisième couleur de choix ; un élément neutre reste encre, papier ou sable.

**La règle du 4,5.** La terre cuite reste à #A9411B ou plus foncée. Tout texte secondaire posé sur un panneau de couleur utilise sa couleur « sur » dédiée (on-terracotta, on-olive, on-ink), jamais le papier atténué par opacité.

## Typography

**Display Font:** Bricolage Grotesque (avec system-ui, -apple-system, Segoe UI, Roboto, sans-serif)
**Body Font:** Bricolage Grotesque, même pile
**Label/Mono Font:** aucune autre famille

**Character:** Une grotesque d’atelier, un peu irrégulière, auto-hébergée en un seul fichier variable (graisses 200 à 800, `font-display: swap`, sous-ensemble latin). Lourde et serrée dans les titres, elle reste simple et lisible pour un public peu à l’aise avec l’informatique.

### Hierarchy
- **Display** (760, clamp 2.6–4.2rem, 0.97): le titre du premier écran, sur trois lignes environ. Variante de page (display-page, jusqu’à 5.4rem) pour le titre d’une page secondaire.
- **Headline** (720, clamp 2.1–2.8rem, 1): titres de section (« Que voulez-vous faire ? », « Vos questions »). Les titres de groupe de prestations suivent la même échelle (clamp 1.9–2.8rem).
- **Title** (720, 1.45–1.5rem, 1.15): titres d’étape et de carte de prestation. Les titres des panneaux de choix montent à clamp 1.8–2.2rem.
- **Quote** (680, clamp 1.3–1.9rem, 1.2): les phrases de clients dans « Vous vous reconnaissez ? », entre guillemets français avec espace insécable.
- **Price** (760, clamp 1.9–2.4rem, 1, chiffres tabulaires et alignés): les prix. « Sur devis » passe en étiquette pilule 650 à 0.95rem.
- **Lead** (400, 1.125rem, 1.6, encre adoucie, 50ch max): chapeaux de section.
- **Body** (400, 1.0625rem, 1.6; 1rem sous 640 px): texte courant, 38 à 66ch selon le bloc.
- **Label** (650, 1rem, 1.2): boutons, noms de prix (1.18rem), questions (1.12rem), libellés de formulaire (600, 0.98rem).
- **Fine** (400, 0.92rem, encre adoucie, 76ch max): conditions de paiement, légende, pied de page.

### Named Rules
**La règle du poids.** Tous les titres h1–h4 sont entre 680 et 760, interlettrage de −0.025 à −0.04em, `text-wrap: balance`. Pas de titre léger, pas de capitales espacées.

**La règle de la typographie française.** Espace fine insécable avant ? : ! ; et à l’intérieur des « », espace insécable entre un nombre et son unité (999 €, 48 h, 1 399 €).

## Layout

Conteneur centré de 1240 px, marges latérales `max(4.5vw, 20px)`. Chaque section est une bande au rythme vertical clamp 72–128 px ; une bande « ruled » resserre le haut (clamp 56–96 px). Les bandes mises en avant sont sable, rentrées de clamp 8–20 px par rapport aux bords et très arrondies, comme une plaque posée sur la crème.

Les en-têtes de section sont une grille à deux colonnes égales (titre à gauche, chapeau à droite, alignés en bas). Le premier écran est une grille 1.1fr / 1fr : texte à gauche, exemple sur argile à droite. Les choix sont deux panneaux côte à côte (gouttière 18 px), les étapes trois colonnes (24 px), les questions une grille 1fr / 1.8fr avec le titre collant, le contact 1fr / 1.4fr, les prestations deux colonnes.

Points de rupture : 1100 px (la navigation passe sur sa propre ligne), 960 px (toutes les grilles à deux colonnes passent en une, les étapes deviennent des lignes pastille + texte), 720 px (panneaux, cartes et paires de champs en une colonne), 640 px (navigation défilante horizontale avec fondu à droite, boutons pleine largeur, panneau de contact à 8 px des bords), 380 px (logo et bouton d’en-tête réduits).

### Named Rules
**La règle de la nouvelle ligne.** Le nom de l’activité est de longueur inconnue : l’en-tête est en `flex-wrap` et la navigation passe sur une ligne à part plutôt que de tronquer le nom.

## Elevation & Depth

Système hybride, surtout tonal : crème au sol, sable pour les bandes et les cercles, papier pour les cartes, encre pour le panneau de contact. Les ombres sont rares, douces, brunes et tombent vers le bas, jamais noires ni décalées en dur. Elles servent deux rôles : soulever une carte au survol, et détacher le site d’exemple de sa forme d’argile.

### Shadow Vocabulary
- **Soulèvement** (`box-shadow: 0 22px 40px -22px rgba(30,20,14,.45), 0 2px 6px -2px rgba(30,20,14,.12)`): cartes de prix et cartes de prestation au survol, avec une montée de 3 px.
- **Pièce exposée** (`box-shadow: 0 40px 70px -30px rgba(30,20,14,.55), 0 2px 8px -2px rgba(30,20,14,.12)`): la fenêtre de navigateur du site d’exemple.
- **Téléphone** (`box-shadow: 0 30px 50px -20px rgba(30,20,14,.6)`): le téléphone du site d’exemple.
- **Halo de champ** (`box-shadow: 0 0 0 3px rgba(240,162,122,.35)`): champ actif dans le panneau de contact.

### Named Rules
**La règle du plat au repos.** Les cartes sont plates au repos ; l’ombre de soulèvement n’apparaît qu’au survol. Seule la pièce exposée (l’exemple) porte une ombre permanente.

**La règle de l’ombre brune.** Toute ombre utilise rgba(30,20,14,…). Pas d’ombre grise neutre, pas d’ombre décalée sans flou.

## Shapes

Tout est arrondi, rien n’est pointu. Trois rayons structurent le système : 32 px pour les panneaux et les grandes cartes, 20 px pour les cartes de prix, 16 px pour les champs, la fenêtre d’exemple et les messages. Boutons, étiquettes, choix et « Sur devis » sont des pilules (999 px). Les bandes sable et le panneau de contact ont un rayon fluide (clamp 32–64 px et 32–48 px).

La forme signature est l’argile : un contour organique asymétrique (`border-radius: 46% 54% 42% 58% / 52% 40% 60% 48%`) qui glisse lentement vers un autre contour en 18 s, en aller-retour. Elle vit sous le site d’exemple et, en petit, sur le côté droit de l’en-tête des pages secondaires, toujours sous le contenu de la page. Le grand cercle sable du premier écran sort à gauche de l’écran, en bas.

Les pastilles d’étape et les boutons plus/moins des questions sont des cercles pleins (48 px et 36 px). Les flèches sont des SVG maison à trait arrondi de 2 px. Les illustrations du site d’exemple sont des dessins au trait (1.3 px, `non-scaling-stroke`) avec des aplats sable.

### Named Rules
**La règle de l’argile sous le contenu.** La forme d’argile est toujours derrière une pièce ou à l’écart du texte ; elle ne passe jamais sous la navigation ni sous un titre.

## Components

### Buttons
Des pilules pleines et franches, avec une flèche qui avance au survol.
- **Shape:** pilule (999 px), hauteur minimale 54 px, contour de 2 px de la couleur du fond.
- **Primary:** terre cuite, texte papier, 650 à 1rem, flèche SVG de 18 px à droite. Survol : terre cuite profonde, flèche décalée de 3 px. Appui : descend de 1 px. Désactivé : opacité 0.55, curseur d’attente.
- **Ghost:** transparent, contour et texte encre ; au survol se remplit d’encre, texte papier.
- **Sur panneau de couleur:** papier, texte encre ; survol sable. Aligné en bas du panneau, pleine largeur sous 640 px.
- **En-tête:** même pilule terre cuite, hauteur 46 px.
- **Transitions:** 0.25 s sur `cubic-bezier(.16,1,.3,1)` pour la couleur, 0.3 s pour la flèche.

### Chips
- **Étiquette de besoin:** pilule papier, contour encre de 1.5 px, 650 à 0.95rem, hauteur 44 px ; survol rempli d’encre.
- **Choix du formulaire:** pilule à contour papier translucide sur encre ; cochée, terre cuite pleine, texte papier 650. Focus : anneau braise.
- **« Sur devis »:** pilule à contour courant de 1.5 px à la place d’un prix.

### Cards / Containers
- **Panneaux de choix:** terre cuite (Créer) ou olive (Améliorer), rayon 32 px, texte papier, texte secondaire en couleur « sur ». Ils portent les cartes de prix, ce qui est compris, et un bouton papier.
- **Cartes de prix:** papier, rayon 20 px, padding 20 × 24 px ; nom à gauche, prix à droite en couleur du panneau, description sur toute la largeur. Survol : montée de 3 px et ombre de soulèvement.
- **Cartes papier:** étapes et prestations, papier, rayon 32 px, padding 28 px (clamp 24–36 px pour les prestations). Les prestations listent « Vous recevez / Délai de remise / Bon à savoir » en lignes de définition séparées par des filets.
- **Panneau de contact:** encre, rayon clamp 32–48 px, padding clamp 32–72 px. Pas de décor dedans.

### Inputs / Fields
- **Style:** sur encre uniquement. Fond papier à 7 %, contour papier à 20 %, rayon 16 px, hauteur 54 px, texte papier 1.05rem. Survol : contour à 38 %.
- **Focus:** contour braise, fond papier à 10 %, halo braise de 3 px.
- **Error:** contour #FF9B85 après interaction (`:user-invalid`) ; message d’échec sur fond error-bg, texte error-text.

### Navigation
Nom de l’activité à gauche (800, 1.2rem), quatre liens en encre adoucie (500, 0.98rem) qui passent en encre au survol, pilule terre cuite « Me contacter » à droite. Sous 1100 px, les liens passent sur leur propre ligne ; sous 640 px, ils deviennent une bande défilante horizontale avec cibles de 44 px et fondu à droite. Lien d’évitement « Aller au contenu » en pilule encre.

### Questions (signature)
Liste de `details` sous un filet encre de 1.5 px, séparées par des filets fins. La question est en 650, avec à droite un cercle sable de 36 px portant un plus (ou un moins quand elle est ouverte) dessiné en CSS ; au survol, le cercle passe en argile.

### Pastilles d’étape (signature)
Cercles pleins de 48 px numérotés en 760, chiffres tabulaires : terre cuite, olive, puis encre. Sous 960 px, la pastille passe à gauche du titre et du texte.

### Site d’exemple sur argile (signature)
Une fenêtre de navigateur et un téléphone dessinés en HTML/CSS (unités `cqw`), posés sur la forme d’argile. Le téléphone glisse en place à l’arrivée (1.2 s, rotation finale de 4°), l’argile change de contour en continu ; les deux s’arrêtent avec `prefers-reduced-motion`. La palette interne de l’exemple (blanc cassé, brun, beige) appartient au site montré, pas au système : ne pas la réutiliser ailleurs. La légende dit toujours « Exemple ».

### Onglets Créer | Améliorer (téléphone)
Sous 720 px, le JS transforme les deux panneaux en onglets : une pilule papier de 5 px de marge intérieure, deux boutons de 48 px de haut ; l’onglet actif prend la couleur de son panneau (terre cuite pour Créer, olive pour Améliorer). Rôles `tablist` / `tab` / `tabpanel`, flèches gauche-droite, Début et Fin ; un lien vers `#creer` ou `#ameliorer` ouvre le bon onglet. Sans JS, ou au-dessus de 720 px, les deux panneaux restent côte à côte.

### Avant / après (signature)
Un cadre aux coins de 20 à 32 px, en `cqw`, qui superpose un site vieilli (bandeau bleu, liens soulignés, Times : volontairement daté, palette propre à l’illustration) et la version refaite ; la séparation suit `--pos`, pilotée par un `input type="range"` invisible qui couvre le cadre (clavier et tactile natifs). Poignée : filet papier de 3 px et rond terre cuite de 52 px (44 px sur téléphone). Sur téléphone, `--k` agrandit le texte de l’illustration. Légende obligatoire : « Exemple fictif ».

### Bandeau de contact
Une pilule encre fixée en bas de l’écran (largeur max 760 px) : « Un projet ? », un champ et le bouton terre cuite « Continuer ». Elle apparaît une fois le premier écran passé et disparaît quand la partie contact arrive ; elle glisse depuis le bas (0.55 s), sans animation si `prefers-reduced-motion`. « Continuer » recopie la phrase dans « Votre projet », descend au formulaire et place le curseur dans « Votre nom ». Sur téléphone, le libellé est masqué visuellement mais reste lu.

## Do's and Don'ts

### Do:
- **Do** poser chaque section sur la crème (#F3E6D4) et réserver le sable aux bandes mises en avant, rentrées et arrondies (clamp 32–64 px).
- **Do** utiliser la terre cuite (#A9411B) pour toute action principale, et l’olive (#5E6B3A) seulement pour la voie « améliorer » et ses prix.
- **Do** donner au texte secondaire sur un panneau de couleur sa couleur dédiée (on-terracotta, on-olive, on-ink) et vérifier 4,5:1.
- **Do** garder les cartes plates au repos et ne les soulever qu’au survol (3 px, ombre brune rgba(30,20,14,…)).
- **Do** écrire les prix en 760 avec chiffres tabulaires et une espace insécable avant « € ».
- **Do** mettre une espace fine insécable avant ? : ! ; et à l’intérieur des « ».
- **Do** dessiner flèches et pictogrammes en SVG à trait arrondi de 2 px.
- **Do** couper toute animation décorative (argile, téléphone, soulèvement) sous `prefers-reduced-motion`.

### Don't:
- **Don't** revenir au blanc pur, au bleu « tech » ou à Hanken Grotesk : cette direction est abandonnée.
- **Don't** éclaircir la terre cuite vers #C2502A : elle tombe à 3,8:1 sur la crème.
- **Don't** ajouter une troisième couleur de choix ou un dégradé décoratif.
- **Don't** placer la forme d’argile sous l’en-tête, la navigation ou un titre.
- **Don't** décorer le panneau de contact (pas de halo ni de lueur radiale) : l’encre pleine suffit.
- **Don't** utiliser des ombres noires, grises ou décalées sans flou.
- **Don't** introduire une seconde famille de caractères ni des titres légers ou en capitales espacées.
- **Don't** réutiliser les couleurs internes du site d’exemple comme couleurs du système.

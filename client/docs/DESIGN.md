---
name: Maggy’s Creation
description: Boutique de bijoux colorés faits main en Aveyron. Proposition A, retenue par la cliente.
colors:
  suede: "#e8ddcb"
  suede-shade: "#ddcfb7"
  linen: "#f3ede3"
  walnut: "#6a4129"
  walnut-deep: "#3b2416"
  ink: "#2a1d14"
  sage: "#94a986"
  sage-deep: "#4f6143"
  sage-ink: "#233021"
  gold: "#c4993f"
  bark: "#8b6a4f"
  brick: "#9c3324"
  footer-muted: "#b8a88f"
typography:
  display:
    fontFamily: "Young Serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(3rem, 5.5vw, 5.4rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Young Serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.6rem, 4.6vw, 4rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline-product:
    fontFamily: "Young Serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.4rem, 3.6vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline-section:
    fontFamily: "Young Serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  lead-display:
    fontFamily: "Young Serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.4rem, 2.2vw, 1.9rem)"
    fontWeight: 400
    lineHeight: 1.32
  title-l:
    fontFamily: "Young Serif, Georgia, 'Times New Roman', serif"
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 1.2
  title-m:
    fontFamily: "Young Serif, Georgia, 'Times New Roman', serif"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.2
  title-s:
    fontFamily: "Young Serif, Georgia, 'Times New Roman', serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.2
  lead:
    fontFamily: "Jost, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Jost, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  input:
    fontFamily: "Jost, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "Jost, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Jost, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Jost, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.15em"
rounded:
  xs: "6px"
  s: "14px"
  m: "20px"
  l: "28px"
  pill: "999px"
spacing:
  space-4: "4px"
  space-8: "8px"
  space-12: "12px"
  space-16: "16px"
  space-20: "20px"
  space-24: "24px"
  space-28: "28px"
  space-32: "32px"
  space-40: "40px"
  space-48: "48px"
  space-56: "56px"
  space-64: "64px"
  space-72: "72px"
  space-96: "96px"
  section: "clamp(80px, 10vw, 136px)"
  gutter: "clamp(20px, 4vw, 56px)"
components:
  button-primary:
    backgroundColor: "{colors.walnut-deep}"
    textColor: "{colors.linen}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "54px"
  button-primary-hover:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.linen}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "46px"
  button-light:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.walnut-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "54px"
  icon-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
  input:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.ink}"
    rounded: "{rounded.s}"
    padding: "0 18px"
    height: "52px"
  product-card-media:
    backgroundColor: "{colors.suede-shade}"
    rounded: "{rounded.m}"
  badge:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "7px 12px 7px 10px"
  summary-panel:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.ink}"
    rounded: "{rounded.l}"
    padding: "clamp(24px, 3vw, 36px)"
  story-band:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.sage-ink}"
  site-footer:
    backgroundColor: "{colors.walnut-deep}"
    textColor: "{colors.suede}"
---

# Design System: Maggy’s Creation

## Overview

**Creative North Star: "La table de présentation"**

La boutique est une table chaleureuse où chaque bijou est posé sur sa coupelle en noyer, sur une suédine beige, à la lumière du jour. L’interface s’efface dans les tons de la table (suédine, lin, noyer) et laisse la couleur aux pièces : pierres naturelles, perles acryliques, argile polymère, acier doré. C’est la proposition A, présentée en octobre 2026 et retenue par la cliente, prolongée à toutes les pages de la boutique.

Le système est calme et assez aéré, avec un seul geste spectaculaire : le plateau détouré posé en biais sur l’accueil, qui se pose au chargement et dérive au défilement. Le reste repose sur des photos homogènes (même coupelle, même fond, même lumière, portrait 4:5), des titres en sérif rétro et des capitales espacées qui reprennent le lettrage du logo. Le damier du logo n’est jamais un fond : il borde le pied de page et vit dans le logo rond utilisé comme un sceau.

Rejets confirmés par la cliente : écritures manuscrites, logos aquarelle, grands aplats roses ou violets saturés, pavés de texte, photos disparates.

Implémentation : le thème `src/themes/maggys/` de la boutique (voir « Dans la boutique », en fin de document). La référence statique d’origine (gabarits HTML de toutes les pages) est conservée par Studio Maestro avec le dossier de conception.

**Key Characteristics:**
- Fond suédine, surfaces en lin, actions en noyer foncé ; la couleur vive vient des photos.
- Objets posés avec une ombre réelle, interface à plat.
- Young Serif pour les titres, Jost pour les textes et les libellés en capitales espacées.
- Familles de bijoux découpées dans quatre formes organiques fixes.
- Damier en bordure et logo rond en sceau, jamais en motif de fond.

## Colors

Une palette de matières (suédine, lin, noyer) où le sauge demandé par la cliente est rare et l’or réservé au décor.

### Primary
- **Noyer foncé** (#3b2416): bouton principal, bouton « + », choix sélectionné, pied de page. Lin dessus à 12,4:1.
- **Noyer** (#6a4129): survol des actions, texte secondaire (matières, aides, légendes), anneau de focus. 6,5:1 sur suédine.

### Secondary
- **Sauge** (#94a986): la couleur du logo. Bande « Notre histoire », cases du damier, pastille du panier, sélection de texte. Jamais en texte (1,9:1 sur suédine).
- **Sauge foncé** (#4f6143): succès, remises de carte cadeau, point « en stock ». 5,0:1 sur suédine.
- **Encre sauge** (#233021): tout texte posé sur le sauge (5,5:1).

### Tertiary
- **Or** (#c4993f): l’étoile des fermoirs (étiquette « Coup de cœur », stock faible). Décoratif sur fond clair (2,0:1), lisible sur noyer foncé (5,5:1).

### Neutral
- **Suédine** (#e8ddcb): fond de toutes les pages.
- **Lin** (#f3ede3): surfaces posées (bande des nouveautés, récapitulatifs, panneaux de formulaire, étiquettes) et fond des champs.
- **Suédine ombrée** (#ddcfb7): puits d’image en attente, scène de la galerie produit, bouton désactivé.
- **Encre** (#2a1d14): texte principal (12,2:1 sur suédine).
- **Écorce** (#8b6a4f): bords des champs, cases et cartes d’options (3,7:1 sur suédine, au-dessus du seuil de 3:1).
- **Brique** (#9c3324): erreurs uniquement (5,4:1 sur suédine).
- **Mention de pied** (#b8a88f): petits textes sur le noyer foncé (6,2:1).
- Les filets décoratifs sont du noyer à 22 % d’opacité (14 % sous l’en-tête).

### Named Rules
**La règle des bijoux seuls.** Aucune couleur vive dans l’interface : si un écran semble terne, la réponse est une meilleure photo, jamais une couleur ajoutée.

**La règle du sauge rare.** Le sauge occupe une seule bande par page (l’histoire) plus le damier et de petits repères. Jamais de texte clair posé dessus.

**La règle de l’or décoratif.** L’or ne porte jamais de texte sur fond clair ; il dessine l’étoile, rien d’autre.

## Typography

**Display Font:** Young Serif (avec Georgia)
**Body Font:** Jost (avec Helvetica Neue, Arial)

**Character:** un sérif rond et rétro, proche du lettrage « MAGGY’S » du logo, face à un sans géométrique dont les capitales espacées rappellent « CREATION ». Les deux polices sont sous licence OFL et servies par la boutique (WOFF2, sous-ensemble latin).

### Hierarchy
- **Display** (400, clamp(3rem, 5.5vw, 5.4rem), 0.98): « Un bijou, une évidence. » sur l’accueil et la page d’attente, nulle part ailleurs.
- **Headline** (400, clamp(2.6rem, 4.6vw, 4rem), 1): titre de page (collection, panier, commande, histoire, contact, pages légales).
- **Headline produit** (400, clamp(2.4rem, 3.6vw, 3.4rem), 1.02): nom du bijou sur sa fiche.
- **Headline section** (400, clamp(2rem, 3.4vw, 3rem), 1.08): titres de section (« Les nouveautés », « Nos matières »).
- **Lead display** (400, clamp(1.4rem, 2.2vw, 1.9rem), 1.32): chapô de « Notre histoire ».
- **Title L / M / S** (400, 1.6 / 1.35 / 1.15rem, 1.2): titres de panneaux et familles / noms de bijoux en grille, au panier, termes des matières / titres du pied de page, accordéons.
- **Body** (400, 1.0625rem soit 17 px, 16 px sous 760 px, 1.6): texte courant, 34 rem de large au plus.
- **Input** (400, 1rem soit 16 px, 1.6): texte saisi dans les champs, pour éviter le zoom automatique des téléphones.
- **Body small** (400, 0.9rem, 1.6): matières, options, aides, fil d’Ariane.
- **Caption** (400, 0.82rem): mentions du pied de page, étiquettes. Plancher de taille.
- **Label** (500, 0.8rem, +0.15em, capitales): navigation et boutons seulement.

### Named Rules
**La règle de la graisse unique.** Young Serif n’a qu’une graisse et pas d’italique : jamais de gras ni d’italique simulés (`font-synthesis: none`). La hiérarchie vient de la taille.

**La règle des capitales courtes.** Les capitales espacées sont réservées aux libellés de deux ou trois mots. Jamais une phrase en capitales.

## Layout

Contenu centré dans 1320 px au plus, marges latérales fluides de 20 à 56 px. Chaque bande de page a 80 à 136 px de marge verticale ; 36 à 56 px séparent une ligne de titre de son contenu. Les bandes alternent suédine, lin (nouveautés, suggestions) et une seule bande sauge (histoire), sans cadre ni carte autour.

Grilles : produits en 4 colonnes (gouttières 16 à 28 px, 48 px entre les rangées), 3 sous 1100 px, 2 sous 760 px ; familles en 4 colonnes, une sur deux décalée de 42 px vers le bas ; bandes partagées en 5/6 ; fiche produit en 7/5 avec les informations collantes ; panier, commande et confirmation en 7/4 avec le récapitulatif collant. En-tête collant de 104 px (76 px sur téléphone) en trois colonnes : familles, wordmark centré, outils. Sous 1100 px les familles passent dans un menu latéral ; sous 760 px tout passe en une colonne et la photo précède le texte.

Échelle d’espacement nommée par sa valeur en pixels (4 à 96). Toujours plus d’espace au-dessus d’un titre qu’en dessous.

## Elevation & Depth

Hybride et strict : les objets réels portent une ombre portée douce et décalée vers le bas, l’interface reste à plat et se détache par la teinte (lin sur suédine). Les cartes produit, récapitulatifs, champs et panneaux n’ont aucune ombre.

### Shadow Vocabulary
- **Objet posé** (`filter: drop-shadow(0 34px 38px rgb(59 36 22 / 0.26)) drop-shadow(0 8px 10px rgb(59 36 22 / 0.18))`): plateaux détourés de l’accueil, des matières, de la galerie et de la page d’attente. L’ombre est portée par la photo elle-même, jamais par un bloc qui contient un élément animé ou déplacé au défilement : le navigateur la recalculerait à chaque image.
- **Forme découpée** (`filter: drop-shadow(0 20px 22px rgb(59 36 22 / 0.2)) drop-shadow(0 4px 6px rgb(59 36 22 / 0.12))`): photos de familles et en-tête de collection.
- **Flottant** (`box-shadow: 0 18px 40px rgb(42 29 20 / 0.22)`): notification d’ajout, panneau de recherche.
- **Étiquette posée** (`box-shadow: 0 12px 26px rgb(42 29 20 / 0.18)`): légende posée sur un plateau.
- **Sceau** (`box-shadow: 0 16px 30px rgb(35 48 33 / 0.3)`).

### Named Rules
**La règle des objets posés.** Une ombre signifie « cet objet est posé sur la table ». Un élément d’interface qui n’est pas un objet ni un élément temporaire n’a pas d’ombre.

## Shapes

Angles doux et formes de galets. Rayons : 6 px (cases), 14 px (champs, vignettes, photos Instagram, étiquettes posées), 20 px (photos produit, cartes d’options), 28 px (scène de galerie, récapitulatifs, panneaux), pilule (boutons, quantité, étiquettes de carte), arche 200/200/20/20 px (photo d’histoire). Quatre formes organiques en masque SVG, une par famille : goutte (colliers), galet (bracelets), œuf (boucles d’oreilles), navette (bagues). Inclinaisons fixes : −9° pour le plateau d’accueil et la carte cadeau, 7° pour un plateau posé à côté d’un texte, −12° pour le sceau.

**La règle d’une famille, une forme.** Une famille garde sa forme partout (accueil, en-tête de collection, listes réduites) ; on n’invente pas de cinquième forme décorative.

## Components

### Buttons
- **Shape:** pilule (999px), 54px de haut, 46px en petite taille.
- **Primary:** noyer foncé, texte lin en libellé capitales espacées, 28px de marge horizontale, flèche à droite.
- **Hover / Focus:** passage au noyer et soulèvement de 1px, la flèche avance de 3px ; anneau de focus noyer de 2px décalé de 3px.
- **Outline:** fond transparent, bord écorce, texte encre (Appliquer, Chercher). **Light:** lin sur fond sombre. **Block:** pleine largeur dans les récapitulatifs et le paiement.
- **Disabled / Loading:** suédine ombrée et texte noyer ; un cercle tournant et un texte qui dit ce qui se passe (« Paiement en cours »).

### Links and icon buttons
- **Lien fléché:** texte en graisse 500 suivi d’une flèche qui avance au survol, pour la navigation secondaire.
- **Lien texte:** souligné, noyer, pour les actions mineures (Retirer).
- **Bouton icône:** cercle de 44px, voile noyer à 8 % au survol, toujours un libellé accessible. Pastille sauge pour le nombre d’articles du panier.

### Chips (étiquettes et options)
- **Étiquette produit:** pilule lin posée sur la photo, 13px graisse 500 : « Coup de cœur » avec l’étoile dorée, ou « Épuisé ». Une seule par carte.
- **Pastille de pierre:** disque de 40px avec un modelé intérieur, anneau noyer foncé quand choisie, estompée quand épuisée.
- **Étiquette d’option:** pilule bordée d’écorce ; choisie, elle passe en noyer foncé et texte lin.

### Cards / Containers
- **Carte produit:** sans cadre. Photo 4:5 aux angles de 20px sur suédine ombrée, zoom à 104,5 % au survol, nom en Title M, matière en Body small noyer, prix en chiffres tabulaires. Bouton « + » noyer foncé de 46px en bas à droite pour les bijoux sans déclinaison seulement (visible au survol et au clavier, toujours visible sur écran tactile ; absent des suggestions d’une fiche produit). Épuisé : photo désaturée.
- **Panneaux (récapitulatif, formulaire):** lin, angles de 28px, aucune ombre, 24 à 36px de marge intérieure.

### Inputs / Fields
- **Style:** fond lin, bord écorce de 1px, angles de 14px, 52px de haut, texte de 16px, libellé visible au-dessus en Body small graisse 500.
- **Focus:** bord noyer foncé plus un halo noyer de 3px à 18 %.
- **Error / Disabled:** bord brique, message en brique avec une icône, relié au champ ; champ désactivé en suédine ombrée.
- **Cases et radios:** carré de 22px (rond pour le radio) bordé d’écorce, rempli de noyer foncé une fois coché.

### Navigation
- **En-tête:** suédine à 94 % avec un léger flou, filet noyer à 14 %. Familles en libellés capitales espacées à gauche avec un soulignement qui se trace au survol et reste sur la page en cours ; wordmark de 132px au centre ; « Notre histoire », recherche et panier à droite. Pas d’icône de compte.
- **Menu mobile:** tiroir qui se déploie depuis la gauche, familles en Title L séparées par des filets, liens de la marque, bordure damier de 16px en pied. Le thème choisit la largeur d’écran où les liens passent dans le tiroir d’après la longueur du menu (`palierDuMenu`, `liens.ts`).
- **Recherche:** panneau qui descend du haut, champ pilule et raccourcis par famille.
- **Pied de page:** bordure damier de 32px puis noyer foncé ; logo rond, Boutique, La marque, Informations (cinq pages légales) ; mention « Site réalisé par Studio Maestro » en bas à droite.

### Plateau posé
Le plateau détouré (cut-out transparent) est incliné à −9° avec l’ombre d’objet, se pose en 1,4s au chargement et dérive de 4° au défilement. Sans détourage, une photo découpée en goutte prend la même place. Dans la boutique, le plateau de l’ouverture est photographié entier et plus élancé que celui du design system (656 × 1600, redressé au détourage pour que l’inclinaison reste celle du système) : il se pose dans 92 % de la hauteur de l’ouverture au lieu de glisser sous l’en-tête, et sur téléphone l’ouverture lui donne 420px de haut. La photo est seule sur le plateau : le point d’intérêt du design system (étoile, onde et bulle) n’est pas repris, et ses règles restent dans `styles/components.css`, copie conforme, sans rien qui les emploie.

### Familles
Photo découpée dans la forme de sa famille avec l’ombre de forme, nom centré en Young Serif suivi d’une flèche ; au survol la forme se soulève de 8px et pivote de −1,5°. Variante réduite de 120px pour les états vides.

### Panier et commande
- **Ligne de panier:** vignette 4:5 de 112px, nom, déclinaison, Retirer, quantité en pilule, prix aligné à droite.
- **Code carte cadeau:** champ « Code promo ou carte cadeau » et bouton Appliquer dans le récapitulatif, affichés dès qu’un code est actif ; la remise apparaît en sauge foncé avec un lien « Retirer le code ».
- **Options de livraison:** cartes lin bordées d’écorce, radio à gauche, prix à droite ; la carte choisie prend un bord noyer foncé doublé. Point relais : recherche par code postal et liste (nom, distance, adresse, horaires), ligne choisie sur fond lin.
- **Paiement:** phrase d’acceptation des CGV puis bouton pleine largeur ; le paiement par carte se fait sur la page hébergée de Stripe, seul écran de l’achat que la boutique ne dessine pas.

### Retours d’état
Alertes en fond teinté (brique ou sauge à faible opacité, lin pour l’information) avec bord fin ; un ajout au panier ouvre le tiroir du panier, qui en tient lieu de confirmation ; états vides en une phrase suivie d’une action.

### Carte cadeau
Dessinée en code : une carte lin aux proportions d’une carte bancaire, logo rond à gauche, « Carte cadeau » en Young Serif et le montant, liseré damier en bas, posée à −9° sur la suédine ombrée.

## Do's and Don'ts

### Do:
- **Do** poser chaque bijou sur le même fond : coupelle en noyer, suédine beige, lumière du jour, portrait 4:5.
- **Do** utiliser le noyer foncé (#3b2416) pour une seule action pleine par écran ou panneau.
- **Do** garder le sauge (#94a986) pour la bande histoire, le damier et les petits repères, avec du texte en encre sauge (#233021).
- **Do** donner aux bords de champs et d’options l’écorce (#8b6a4f) pour tenir le contraste de 3:1.
- **Do** écrire des titres de section courts dans la même voix (« Nos créations », « Les nouveautés », « Nos matières », « Notre histoire »).
- **Do** respecter la typographie française (espaces insécables avant ; ! ? : et avant €, guillemets «  », apostrophe courbe).
- **Do** couper toutes les animations quand le système demande moins de mouvement.

### Don't:
- **Don't** nommer le concept (coupelle, damier) dans un texte du site, un texte alternatif, un libellé ARIA ou un titre de page.
- **Don't** mettre le damier en fond, derrière un texte ou en motif de remplissage.
- **Don't** écrire en sauge ou en or sur un fond clair, ni poser du texte clair sur le sauge.
- **Don't** ajouter une ombre aux cartes produit, champs, panneaux ou récapitulatifs.
- **Don't** simuler un gras ou un italique de Young Serif.
- **Don't** laisser une animation tourner sans fin : après son arrivée, la page se repose (cinq secondes de mouvement au plus). La suite navigateur du socle attend ce repos.
- **Don't** utiliser une écriture manuscrite, un aplat rose ou violet saturé, ou un pavé de texte (anti-références de la cliente).
- **Don't** présenter un contenu d’exemple comme réel : les produits, prix, textes et photos de `imports/` sont provisoires, la cliente saisit les siens. Jamais d’avis, de chiffre ou de délai inventé.

## Dans la boutique

Le design system est porté dans le thème `src/themes/maggys/`, que le socle ne modifie jamais.

| Fichier | Rôle |
| --- | --- |
| `tokens.css` | Polices, palette, rôles sémantiques, échelles, formes, ombres, mouvements ; correspondance avec les jetons du socle (`--color-brand`, `--color-line`…) pour que ses pages prennent les couleurs de la boutique. |
| `styles/base.css` | Socle du document : titres, sélection, focus, bandes de page. |
| `styles/components.css` | Les composants du design system, portés tels quels. |
| `styles/boutique.css` | Ce que la boutique ajoute : en-tête et tiroirs, liste, fiche produit, pages de texte, et l’habillage des pages que le socle dessine (catégorie, recherche, panier, commande, confirmation, 404). |
| `Header.astro`, `Footer.astro` | En-tête à trois colonnes, tiroir du menu, panneau de recherche ; pied de page à damier. |
| `Catalog.astro` | L’accueil (ouverture, familles, nouveautés, matières, histoire, Instagram) et la liste de tous les bijoux. |
| `ProductCard.astro`, `ProductDetail.astro` | La carte d’un bijou et sa fiche (galerie, pastilles de pierre, volets, suggestions, carte cadeau dessinée). |
| `ContentPage.astro`, `pages/histoire.astro`, `pages/contact.astro` | Pages de texte avec sommaire, et les deux modèles de page « Notre histoire » et « Contact » (`pageModels.ts`). |
| `texts.ts`, `lire.ts` | Les textes que la cliente modifie dans Admin → Textes du thème, et leur lecture typographiée. |
| `etiquettes.ts`, `pierres.ts`, `liens.ts` | Le sens des étiquettes d’un produit, les teintes des pierres et des couleurs, le rangement des liens des menus. |

Images et polices statiques : `public/maggys/` et `public/fonts/`. Icône du site, le logo rond : `public/favicon.svg`, `public/favicon.ico` et `public/apple-touch-icon.png`.

### Ce que dessine le socle

Le socle garde la main sur certains écrans ; le thème les habille aux couleurs, typographies et composants du système sans en changer la structure. Écarts assumés avec les gabarits d’origine :

- **Page d’une famille** (`/categories/…`) : titre, description et grille, sans photo découpée ni compteur en tête.
- **Liste de tous les bijoux** : son titre est celui du socle (« Tous les produits »).
- **Commande** : une colonne en étapes (adresse, livraison, point relais) au lieu de deux colonnes avec récapitulatif collant ; paiement par carte sur la page de Stripe.
- **Fiche produit** : pas de sélecteur de quantité (elle se règle dans le panier).
- **Ajout au panier** : le tiroir du panier s’ouvre, sans notification flottante.
- **Adresse inconnue** d’une page, d’un produit ou d’une famille : réponse en texte seul du socle ; la page 404 habillée sert les autres adresses.

### Vérifier un changement

    npm run theme:check                # frontière du thème
    npm run test:storefront-contract   # contrat des gabarits
    npm run test:browser               # mise en page, clavier, états, signature

Après un changement voulu de mise en page, la signature de référence se régénère avec `THEME=maggys UPDATE_SIGNATURE=1 npm run test:browser -- design-signature` (`client/signatures/maggys.json`).

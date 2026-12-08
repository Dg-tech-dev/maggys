# Maggy’s Creation · la boutique

Boutique de bijoux faits main, construite par Studio Maestro sur le socle
Minshop. Ce dossier et les fichiers listés plus bas appartiennent à la
boutique ; tout le reste du dépôt est le socle, qui se met à niveau sans
qu'on y touche (`npm run shopctl -- core status`).

## Ce qui appartient à la boutique

| Chemin | Rôle |
| --- | --- |
| `client/client.yaml` | Le manifeste : identité, commerce, hébergement, thème. |
| `client/docs/DESIGN.md` | Le design system, tel que le thème le porte, et ses écarts assumés. |
| `client/guide/` | Les chapitres du guide que la cliente lit dans Admin → Guide. |
| `client/scripts/` | Le chargeur des contenus d'exemple et l'outil de typographie. |
| `client/signatures/maggys.json` | La signature de mise en page que vérifie la suite navigateur. |
| `src/themes/maggys/` | Le thème : gabarits, styles, textes modifiables, modèles de page. |
| `src/store.config.ts` | Les options construites : points relais, optimisation des photos à l'import. |
| `public/maggys/`, `public/fonts/` | Les images fixes du thème (plateaux, logo rond, photos de l'accueil) et les polices. |
| `public/favicon.*`, `public/apple-touch-icon*.png` | L'icône du site : le logo rond, le même que celui de la page d'attente. |
| `public/_redirects` | Les anciennes adresses du domaine, redirigées vers leur page dans la boutique. |
| `imports/` | Les contenus d'exemple : catalogue, pages, réglages, menus, livraison. |

## Lancer la boutique en local

    npm ci
    CI=1 npm run db:migrate
    npm run --silent shopctl -- catalog import ./imports/catalog.csv --create-categories
    npm run dev                      # http://localhost:4321, arrêt : npx astro dev stop
    node client/scripts/charger-contenus.mjs

L'administration locale est sur `/admin`, sans mot de passe. Pour essayer ce
qui dépend du coffre (clés Stripe, Resend, Boxtal, formulaire de contact),
`npm run provision:local -- --no-build` crée les deux secrets locaux dans
`.dev.vars`, fichier ignoré par Git.

## Contenus d'exemple

Les contenus provisoires vivent dans `imports/` : le catalogue (`catalog.csv`,
`images/`), les pages (`pages/`), et les réglages, catégories, menus et frais
de port (`site/site.json`). La boutique n'en lit rien : on les charge, avec les
commandes ci-dessus.

Le chargeur passe par l'administration, met à jour sans dupliquer, et remplace
ce que porte la boutique par ce que disent les fichiers : ne plus le lancer une
fois les vrais contenus saisis. Hors d'une boutique locale, il exige
`--remplacer`, l'adresse dans `BASE_URL` et un jeton de `shopctl admin token`
dans `MINSHOP_ADMIN_TOKEN`. Format des pages, typographie
(`node client/scripts/typographie.mjs`) et chargement déployé :
`imports/pages/README.md`. Clés de `site.json` : `imports/site/README.md`.

Tout y est fictif : noms, prix, stocks, poids, textes et tarifs de livraison.
« Notre histoire » est en faux texte, et les pages légales sont des gabarits
où chaque donnée propre à la boutique attend sous un `[À COMPLÉTER]`.

## Ce que la cliente modifie elle-même

Dans l'administration : les produits et leurs photos, les catégories, les
pages, les menus, les textes de l'accueil et du pied de page (Textes du
thème), le produit mis en avant, les codes promo et les cartes cadeaux, la
livraison. Le guide intégré (Admin → Guide) l'explique écran par écran ; ses
chapitres propres à cette boutique sont dans `client/guide/`.

Seules les photos fixes de l'accueil (plateau d'ouverture, matières, bande de
l'histoire, vignettes Instagram) demandent une intervention : elles sont dans
`public/maggys/`.

## Vérifier un changement

    npm run verify          # format, manifeste, propriété des fichiers, tests, types, build, intégration
    npm run test:browser    # mise en page, clavier, états, signature du thème

Les règles du design et la façon de régénérer la signature sont dans
`client/docs/DESIGN.md`.

## Avant la mise en ligne

La marche à suivre est celle du socle, `docs/operations/mise-en-ligne.md` :
ressources, mot de passe de l'administration posé avant le premier déploiement
(`npm run shopctl -- admin password`), déploiement, certification et recette.
Ce qui est propre à cette boutique :

- dans Admin → Réglages : les clés Stripe, la clé Resend et l'expéditeur des
  e-mails, le destinataire des alertes de commande et celui du formulaire de
  contact (la page « Contact » se désigne ensuite), les clés Boxtal pour le
  tarif en point relais, l'adresse du script Umami et l'identifiant du site ;
- les pages légales à compléter : en production, l'administration garde en
  brouillon une page qui porte encore un `[À COMPLÉTER]`, et la case
  d'acceptation des conditions générales de vente n'apparaît à la commande
  qu'une fois celles-ci publiées ;
- les contenus d'exemple à remplacer par ceux de la cliente ;
- la TVA : la cliente y est assujettie, au taux de 20 % que porte le
  manifeste. Reste la validation écrite de son expert-comptable, que
  `commerce.invoiceStrategy` enregistre : tant qu'il vaut
  `pending-validation`, la boutique ne vend pas ;
- la commande réelle en point relais prévue par la campagne du socle
  (`docs/certification/points-relais-commandes.md`, partie B) ;
- le domaine. Tant que la cliente saisit ses contenus, la page d'attente
  reste sur `maggys-creation.fr` : la boutique ne peut pas y répondre avant
  l'ouverture. Et sur le compte mutualisé elle arrive par un CNAME (ADR 0019),
  ce qu'un domaine nu n'accepte pas dans une zone DNS classique comme celle
  d'OVH : à l'ouverture, soit elle répond sur `www.maggys-creation.fr` et le
  domaine nu y redirige, soit la zone DNS passe chez un fournisseur qui
  aplatit le CNAME à la racine. `cloudflare.productionDomain` suit ce choix.
  L'ancienne adresse `/mentions-legales/` de la page d'attente est déjà
  redirigée vers la page « Mentions légales » (`public/_redirects`) : garder
  à cette page son adresse `/pages/mentions-legales`.

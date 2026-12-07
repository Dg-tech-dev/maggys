# Pages d'exemple

Les sept pages de la boutique, une par fichier, et leurs photos dans `photos/`.
Ce sont des contenus provisoires, à remplacer par ceux de la boutique :
« Notre histoire » est en faux texte, et les cinq pages légales sont des
gabarits où chaque donnée propre à la boutique attend sous un `[À COMPLÉTER]`.
Comme le reste de `imports/`, rien ici n'est lu par la boutique :
`client/scripts/charger-contenus.mjs` l'écrit dans l'administration.

| Fichier | Page | Modèle |
| --- | --- | --- |
| `notre-histoire.md` | `/pages/notre-histoire` | **Notre histoire** (`histoire`) |
| `contact.md` | `/pages/contact` | **Contact** (`contact`) |
| `livraison-et-retours.md` | `/pages/livraison-et-retours` | Basique |
| `droit-de-retractation.md` | `/pages/droit-de-retractation` | Basique |
| `conditions-generales-de-vente.md` | `/pages/conditions-generales-de-vente` | Basique |
| `mentions-legales.md` | `/pages/mentions-legales` | Basique |
| `politique-de-confidentialite.md` | `/pages/politique-de-confidentialite` | Basique |

En production, l'administration garde en brouillon une page qui porte encore un
`[À COMPLÉTER` : les pages légales ne s'y publient qu'une fois complétées, et
leur encadré du haut retiré. Tant que les conditions générales de vente ne sont
pas publiées, la case d'acceptation n'apparaît pas à la commande.

## Format d'un fichier

    ---
    title: Contact
    slug: contact
    model: contact
    published: oui
    seo_description: Une phrase pour les moteurs de recherche, 160 caractères au plus.
    ---

    Le corps de la page, en Markdown, jusqu'à la première zone.

    <!-- zone: accroche -->
    Le texte de la zone « accroche » du modèle.

    <!-- zone: chapitres.1.titre -->
    Le champ « titre » de la première entrée de la liste « chapitres ».

- **En-tête.** `title` est obligatoire. `slug` vaut par défaut le nom du
  fichier. `model` est la clé d'un modèle de `src/themes/maggys/pageModels.ts` ;
  absent, la page est en modèle Basique. `published: oui` publie la page, toute
  autre valeur la laisse ou la remet en brouillon. S'y ajoutent `layout`
  (`standard`, `editorial` ou `wide`), `seo_title` et `seo_description`.
- **Corps.** La page affiche déjà son titre : le corps ne commence pas par un
  `# Titre`. Dans une page Basique, chaque `##` entre au sommaire.
- **Zones.** Une zone se nomme par sa clé, le champ d'une liste par
  `liste.numéro.champ` ; les numéros donnent l'ordre des entrées.
- **Photos.** `![description](photos/fichier.webp)`, chemin relatif au fichier.
  Le chargeur envoie la photo dans la médiathèque et écrit son adresse à la
  place. La description est ce que lit un lecteur d'écran : elle ne se laisse
  pas vide.
- **Une photo retouchée prend un nouveau nom de fichier.** Le chargeur
  reconnaît à son nom une photo déjà envoyée, et ne la renvoie pas. Pour la
  même raison, un nom de fichier ne sert qu'une fois dans tout `imports/`.

## Espaces insécables

Le français veut une espace fine insécable avant « : ; ! ? », et une espace
insécable dans les guillemets et entre un nombre et son unité. Elles ne se
voient pas dans un éditeur et se perdent facilement. Après avoir modifié un
texte de `imports/`, une commande les repose :

    node client/scripts/typographie.mjs            # catalog.csv, pages/*.md, site/site.json
    node client/scripts/typographie.mjs --check    # dit ce qui manque, sans rien écrire

## Charger les contenus

En local, sur une base neuve :

    CI=1 npm run db:migrate
    npm run --silent shopctl -- catalog import ./imports/catalog.csv --create-categories
    npm run dev                                    # dans un autre terminal
    node client/scripts/charger-contenus.mjs

Le catalogue d'abord : les menus et le produit mis en avant désignent des
produits et des catégories. Le chargeur écrit ensuite les pages, puis ce que
décrit `../site/site.json` : les catégories (nom, description, photo, ordre),
les deux menus, les réglages et la grille de livraison. Tout passe par
l'administration, ses formulaires et son API, donc par ses contrôles. Relancé,
il met à jour sans rien dupliquer. En local, il termine aussi l'assistant de
première installation, sans quoi la vitrine y renvoie chaque visiteur.

    node client/scripts/charger-contenus.mjs pages menus    # ces parties seulement

Les parties sont `pages`, `categories`, `menus`, `settings` et `shipping`.

**Le chargeur remplace ce que porte la boutique par ce que disent les
fichiers** : une page corrigée dans l'administration retrouve son texte
d'exemple, un lien ajouté à la main dans un menu est retiré. Une fois les vrais
contenus saisis, il ne se lance plus sur cette boutique. Hors d'une boutique
locale, il ne fait rien sans `--remplacer`.

Dans un environnement déployé, la boutique et les accès se donnent par
l'environnement, jamais en argument :

    npm run --silent shopctl -- catalog import ./imports/catalog.csv --create-categories --remote --env staging
    npm run shopctl -- admin token --env staging    # un jeton à usage unique, valable quinze minutes
    export BASE_URL=https://adresse-de-la-boutique
    read -rs MINSHOP_ADMIN_TOKEN && export MINSHOP_ADMIN_TOKEN    # coller le jeton, puis Entrée
    node client/scripts/charger-contenus.mjs --remplacer

Derrière Cloudflare Access, s'y ajoutent `CF_ACCESS_CLIENT_ID` et
`CF_ACCESS_CLIENT_SECRET`, un jeton de service. La première installation
(`/admin/setup`, où se choisit le mot de passe de l'administration) se termine
à la main avant le chargement.

Ce que le chargeur signale sans s'arrêter :

- **la page de contact** n'est désignée dans les réglages qu'une fois l'envoi
  d'e-mails réglé et un destinataire saisi ; d'ici là la page s'affiche, sans
  formulaire ;
- **une page restée en brouillon**, en production, tant qu'elle porte un
  `[À COMPLÉTER`.

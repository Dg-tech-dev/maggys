# Réglages d'exemple

`site.json` porte ce que la boutique règle hors du catalogue et des pages.
`client/scripts/charger-contenus.mjs` l'écrit dans l'administration (usage :
`../pages/README.md`). Les chemins d'images sont relatifs à ce dossier.

| Clé | Dans l'administration | Contenu |
| --- | --- | --- |
| `settings.storeName`, `settings.timeZone` | Réglages | le nom affiché et le fuseau horaire, toujours ensemble |
| `settings.logo` | Médias, puis Réglages | le logo de l'en-tête, `maggys-creation-logo.png` |
| `settings.homeSeo` | Réglages | `title` et `description` de l'accueil pour les moteurs de recherche, 160 caractères au plus pour la description |
| `settings.featuredProduct` | Réglages | le slug du produit mis en avant, un réglage du socle que ce thème n'affiche pas |
| `settings.features` | Réglages | les interrupteurs de la vitrine, par leur clé d'administration et à `true` ou `false` : `buy_now_enabled` (le bouton « Acheter maintenant », éteint : la fiche n'a qu'un bouton, « Ajouter au panier ») et `cart_enabled` (le panier) |
| `settings.contact.page` | Réglages | le slug de la page de contact ; `to` (destinataire) et `reasons` (liste de motifs) sont facultatifs, et ce que porte la boutique est gardé quand ils manquent |
| `categories[]` | Catégories | `slug`, `name`, `description` (300 caractères au plus), `image`, et l'ordre d'affichage : celui du fichier |
| `menus.header`, `menus.footer` | Navigation | les liens dans l'ordre, chacun `{ "category": "<slug>" }`, `{ "product": "<slug>" }` ou `{ "page": "<slug>" }`, avec un `label` facultatif pour changer son texte |
| `shipping` | Livraison | les zones, leurs pays, le seuil de livraison offerte (`freeOver`) et leurs tarifs fixes (`amount`, en euros) |

Un tarif qui porte `relayOffer` est un tarif en point relais : la valeur est une
offre Boxtal (`MONR-CpourToi` pour Mondial Relay). La boutique construit les
points relais (`features.relayPoints` dans `src/store.config.ts`) ; le tarif
n'est proposé à la commande qu'une fois les clés Boxtal au coffre (Admin →
Réglages). D'ici là, seul le tarif à domicile s'affiche.

La mesure d'audience (Umami) ne se règle pas ici.

Valeurs d'exemple, à confirmer : les tarifs de livraison (4,50 € en point
relais, 6,90 € à domicile, offerte dès 60 €), le titre et la description de
l'accueil.

import type { ThemeTextSlot } from '../../features/storefront/models';

/**
 * Maggy’s Creation : les textes que la cliente modifie elle-même, dans
 * Admin → Textes du thème (ADR 0027 du socle). L'écran les montre dans cet
 * ordre : l'accueil du haut vers le bas, la fiche produit, puis le pied de
 * page.
 *
 * Le socle stocke ce qu'elle écrit par-dessus ces défauts, refuse un texte
 * plus long que `maxLength`, et donne chaque clé résolue à `Header.astro` et
 * `Footer.astro` sur toutes les pages, à `Catalog.astro` sur l'accueil et à
 * `ProductDetail.astro` sur chaque fiche. Un champ vidé reprend son défaut.
 *
 * Les défauts s'écrivent comme le socle les range : un texte d'une ligne ne
 * garde aucune espace insécable, le gabarit les repose au rendu
 * (`lire.ts`). Une clé ne se renomme plus une fois que la cliente y a
 * écrit : son texte reviendrait au défaut sans un mot.
 *
 * « Notre histoire » reste en faux texte tant que la cliente n'a pas fourni
 * le sien.
 */
export const texts = [
  {
    key: 'accueil.titre',
    label: 'Accueil : grand titre',
    help: 'Le titre en haut de l’accueil. Deux courtes propositions séparées par une virgule passent à la ligne d’elles-mêmes.',
    default: 'Un bijou, une évidence.',
    maxLength: 60,
    format: 'text',
  },
  {
    key: 'accueil.accroche',
    label: 'Accueil : accroche',
    help: 'Sous le grand titre.',
    default:
      'Des bijoux colorés façonnés à la main en Aveyron : pierres naturelles, perles, argile polymère et acier inoxydable.',
    maxLength: 240,
    format: 'text',
  },
  {
    key: 'accueil.bouton',
    label: 'Accueil : bouton',
    help: 'Le bouton sous l’accroche. Il mène à tous les bijoux.',
    default: 'Découvrir les créations',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'accueil.lien',
    label: 'Accueil : lien vers l’histoire',
    help: 'À côté du bouton. Il mène à la page « Notre histoire ».',
    default: 'Notre histoire',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'creations.titre',
    label: 'Familles : titre',
    help: 'Au-dessus des familles de bijoux (vos catégories, avec leur photo).',
    default: 'Nos créations',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'creations.note',
    label: 'Familles : phrase',
    help: 'À droite du titre des familles.',
    default: 'Choisissez par où commencer.',
    maxLength: 100,
    format: 'text',
  },
  {
    key: 'nouveautes.titre',
    label: 'Nouveautés : titre',
    help: 'Au-dessus des huit bijoux les plus récents.',
    default: 'Les nouveautés',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'nouveautes.lien',
    label: 'Nouveautés : lien',
    help: 'À droite du titre. Il mène à tous les bijoux.',
    default: 'Tous les bijoux',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'matieres.titre',
    label: 'Matières : titre',
    help: 'Au-dessus de la liste des quatre matières.',
    default: 'Nos matières',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'matieres.1.nom',
    label: 'Matière 1 : nom',
    default: 'Pierres naturelles',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'matieres.1.texte',
    label: 'Matière 1 : texte',
    default:
      'Aventurine, lapis-lazuli, quartz rose, cornaline : chaque pierre a ses nuances, aucune n’est identique.',
    maxLength: 200,
    format: 'text',
  },
  {
    key: 'matieres.2.nom',
    label: 'Matière 2 : nom',
    default: 'Perles acryliques',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'matieres.2.texte',
    label: 'Matière 2 : texte',
    default: 'Facettées, marbrées ou translucides, pour des bracelets et colliers pleins de couleur.',
    maxLength: 200,
    format: 'text',
  },
  {
    key: 'matieres.3.nom',
    label: 'Matière 3 : nom',
    default: 'Argile polymère',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'matieres.3.texte',
    label: 'Matière 3 : texte',
    default: 'Modelée à la main en fleurs, cœurs et éventails.',
    maxLength: 200,
    format: 'text',
  },
  {
    key: 'matieres.4.nom',
    label: 'Matière 4 : nom',
    default: 'Acier inoxydable',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'matieres.4.texte',
    label: 'Matière 4 : texte',
    default: 'Pour les chaînes, les créoles et les bagues dorées.',
    maxLength: 200,
    format: 'text',
  },
  {
    key: 'matieres.etiquette.nom',
    label: 'Matières : étiquette de la photo, nom',
    help: 'La petite étiquette posée sur la photo du plateau : le nom du bijou qu’on y voit.',
    default: 'Boucles Éventail',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'matieres.etiquette.texte',
    label: 'Matières : étiquette de la photo, précision',
    help: 'Sous le nom, sur la même étiquette.',
    default: 'Argile polymère, trois couleurs',
    maxLength: 60,
    format: 'text',
  },
  {
    key: 'histoire.titre',
    label: 'Histoire : titre',
    help: 'Le titre de la bande verte de l’accueil.',
    default: 'Notre histoire',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'histoire.accroche',
    label: 'Histoire : accroche',
    help: 'En grand sous le titre de la bande verte.',
    default:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    maxLength: 240,
    format: 'text',
  },
  {
    key: 'histoire.texte',
    label: 'Histoire : texte',
    help: 'Sous l’accroche.',
    default:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    maxLength: 500,
    format: 'text',
  },
  {
    key: 'histoire.lien',
    label: 'Histoire : lien',
    help: 'Sous le texte. Il mène à la page « Notre histoire ».',
    default: 'Lire la suite',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'instagram.titre',
    label: 'Instagram : titre',
    help: 'Au-dessus des cinq photos, en bas de l’accueil.',
    default: 'Sur Instagram',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'instagram.compte',
    label: 'Instagram : nom du compte',
    help: 'Affiché à l’accueil et dans le pied de page.',
    default: '@maggys.creation',
    maxLength: 40,
    format: 'text',
  },
  {
    key: 'instagram.adresse',
    label: 'Instagram : adresse du compte',
    help: 'L’adresse complète, qui commence par https://. Une adresse qui ne commence pas ainsi est ignorée.',
    default: 'https://www.instagram.com/maggys.creation/',
    maxLength: 200,
    format: 'text',
  },
  {
    key: 'fiche.matieres',
    label: 'Fiche produit : « Matières »',
    help: 'Le premier volet dépliant, le même sur toutes les fiches. Les matières propres à un bijou s’écrivent dans sa description.',
    default:
      'Pierres naturelles, perles acryliques, argile polymère et acier inoxydable. Chaque bijou est façonné à la main : de légères variations de teinte et de forme sont normales, et font son charme.',
    maxLength: 800,
    format: 'markdown',
  },
  {
    key: 'fiche.entretien',
    label: 'Fiche produit : « Entretien »',
    help: 'Le deuxième volet dépliant, le même sur toutes les fiches.',
    default:
      'Évitez l’eau, le parfum et les produits ménagers. Rangez vos bijoux à l’abri de l’humidité, dans leur pochette.',
    maxLength: 800,
    format: 'markdown',
  },
  {
    key: 'fiche.livraison',
    label: 'Fiche produit : « Livraison et retours »',
    help: 'Le troisième volet dépliant, le même sur toutes les fiches.',
    default:
      'Expédition sous 2 à 4 jours ouvrés, en point relais ou à domicile. Vous disposez de 14 jours après réception pour changer d’avis : le détail est sur la page « Livraison et retours ».',
    maxLength: 800,
    format: 'markdown',
  },
  {
    key: 'carte-cadeau.fonctionnement',
    label: 'Carte cadeau : « Comment ça marche »',
    help: 'Le premier volet dépliant de la fiche de la carte cadeau.',
    default:
      'Choisissez un montant et réglez la carte comme un bijou. Vous recevez ensuite par e-mail, sous 48 heures, un code à usage unique du montant choisi. Il se saisit dans le panier, au moment de commander.',
    maxLength: 800,
    format: 'markdown',
  },
  {
    key: 'carte-cadeau.validite',
    label: 'Carte cadeau : « Validité »',
    help: 'Le second volet dépliant de la fiche de la carte cadeau.',
    default:
      'La carte est valable un an à compter de son achat, en une seule fois, sur tous les bijoux de la boutique. Elle n’est ni remboursable ni échangeable contre de l’argent.',
    maxLength: 800,
    format: 'markdown',
  },
  {
    key: 'pied.accroche',
    label: 'Pied de page : accroche',
    help: 'Sous le logo rond, en bas de chaque page.',
    default: 'Bijoux colorés faits main en Aveyron.',
    maxLength: 100,
    format: 'text',
  },
  {
    key: 'pied.boutique',
    label: 'Pied de page : titre de la colonne des bijoux',
    help: 'Au-dessus des liens du menu de pied de page qui mènent à une catégorie ou à un produit.',
    default: 'Boutique',
    maxLength: 30,
    format: 'text',
  },
  {
    key: 'pied.marque',
    label: 'Pied de page : titre de la colonne de la marque',
    help: 'Au-dessus des liens vers « Notre histoire » et « Contact ».',
    default: 'La marque',
    maxLength: 30,
    format: 'text',
  },
  {
    key: 'pied.informations',
    label: 'Pied de page : titre de la colonne des informations',
    help: 'Au-dessus des liens vers les autres pages : livraison, conditions de vente, mentions légales.',
    default: 'Informations',
    maxLength: 30,
    format: 'text',
  },
  {
    key: 'pied.signature',
    label: 'Pied de page : dernière ligne',
    help: 'Tout en bas, après l’année et le nom de la boutique.',
    default: 'Bijoux faits main en Aveyron',
    maxLength: 80,
    format: 'text',
  },
] satisfies ThemeTextSlot[];

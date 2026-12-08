import type { ThemePageModel } from '../../features/storefront/models';

/**
 * Maggy’s Creation : les modèles de page du thème (ADR 0031 du socle).
 *
 * Deux modèles, que la cliente choisit dans l'éditeur d'une page à côté de
 * « Basique », et que dessine `pages/<clé>.astro` :
 *
 *   « Notre histoire » : le titre, une accroche et une grande photo en arche,
 *   puis des chapitres où le texte et la photo alternent.
 *   « Contact » : une accroche, les coordonnées et une photo ; le formulaire du
 *   socle vient se placer à côté.
 *
 * Les pages d'information (livraison, conditions de vente, mentions légales)
 * restent en « Basique » : `ContentPage.astro` leur donne un sommaire.
 *
 * Les libellés et les aides s'affichent dans l'éditeur : ils parlent à la
 * cliente. Une clé ne se renomme plus une fois qu'une page s'en sert.
 */
export const pageModels = [
  {
    key: 'histoire',
    label: 'Notre histoire',
    help: 'Le titre, une accroche et une grande photo, puis des chapitres où le texte et la photo alternent.',
    body: {
      label: 'Texte d’ouverture',
      help: 'Quelques lignes sous l’accroche, à côté de la grande photo.',
    },
    zones: [
      {
        key: 'accroche',
        label: 'Accroche',
        help: 'Une ou deux phrases, en grand sous le titre.',
        format: 'text',
        maxLength: 300,
      },
      {
        key: 'photo',
        label: 'Grande photo',
        help: 'Une seule photo, plus haute que large. Le bouton « Image » la place ; sa description est lue à la place de la photo par les lecteurs d’écran.',
        format: 'markdown',
        maxLength: 500,
      },
      {
        key: 'chapitres',
        label: 'Chapitres',
        help: 'Un chapitre par entrée. La photo passe d’un côté à l’autre d’un chapitre au suivant.',
        itemLabel: 'Chapitre',
        maxItems: 6,
        fields: [
          { key: 'titre', label: 'Titre', format: 'text', maxLength: 80 },
          { key: 'texte', label: 'Texte', format: 'markdown', maxLength: 3000 },
          {
            key: 'photo',
            label: 'Photo',
            help: 'Une seule photo, plus haute que large.',
            format: 'markdown',
            maxLength: 500,
          },
        ],
      },
    ],
  },
  {
    key: 'contact',
    label: 'Contact',
    help: 'Une accroche, vos coordonnées et une photo. Le formulaire de contact se place à côté quand cette page est choisie dans Réglages → Contact.',
    body: {
      label: 'Texte',
      help: 'Facultatif : quelques lignes sous les coordonnées.',
    },
    zones: [
      {
        key: 'accroche',
        label: 'Accroche',
        help: 'Une phrase, sous le titre.',
        format: 'text',
        maxLength: 200,
      },
      {
        key: 'coordonnees',
        label: 'Coordonnées',
        help: 'Une liste de liens, un par ligne : votre adresse e-mail, votre compte Instagram.',
        format: 'markdown',
        maxLength: 600,
      },
      {
        key: 'photo',
        label: 'Photo',
        help: 'Une seule photo, sous les coordonnées. Masquée sur téléphone.',
        format: 'markdown',
        maxLength: 500,
      },
    ],
  },
] satisfies ThemePageModel[];

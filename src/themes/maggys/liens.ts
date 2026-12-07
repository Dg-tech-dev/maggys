import type { StorefrontLink } from '../../features/storefront/models';

/**
 * Les adresses que le thème écrit lui-même, et le tri des liens des menus.
 *
 * Le socle donne deux menus à plat (Admin → Navigation). Le design system en
 * fait trois groupes :
 *
 *   boutique      les liens vers une catégorie ou un produit ;
 *   marque        « Notre histoire », « Contact » et les liens sortants ;
 *   informations  toutes les autres pages (livraison, conditions de vente…).
 *
 * L'en-tête montre les liens de boutique à gauche du logo et les autres à sa
 * droite (boutique.css) ; le pied de page en fait ses trois colonnes.
 */

/** Tous les bijoux : la liste du catalogue. */
export const TOUS_LES_BIJOUX = '/products';

/** La page de l'histoire, vers laquelle l'accueil renvoie deux fois. Son
 *  adresse ne doit pas changer dans Admin → Pages. */
export const NOTRE_HISTOIRE = '/pages/notre-histoire';

const PAGES_DE_MARQUE = new Set([NOTRE_HISTOIRE, '/pages/contact']);

export const estBoutique = (lien: StorefrontLink): boolean =>
  lien.href.startsWith('/categories/') || lien.href.startsWith('/products');

const estMarque = (lien: StorefrontLink): boolean => PAGES_DE_MARQUE.has(lien.href) || /^https?:\/\//.test(lien.href);

export function colonnes(liens: StorefrontLink[]) {
  return {
    boutique: liens.filter(estBoutique),
    marque: liens.filter((lien) => !estBoutique(lien) && estMarque(lien)),
    informations: liens.filter((lien) => !estBoutique(lien) && !estMarque(lien)),
  };
}

/**
 * La largeur d'écran à partir de laquelle le menu tient en rangée dans
 * l'en-tête, de part et d'autre du logo : '1100', '1200', '1280', '1360',
 * '1440', ou 'tiroir' quand il ne tient à aucune (boutique.css a une règle par
 * valeur).
 *
 * Une estimation, d'après les libellés : la cliente compose son menu elle-même
 * et un lien de plus ne doit jamais venir s'écrire sur le logo. Les mesures
 * sont celles de l'en-tête : libellés en capitales de 0,8rem espacées de
 * 0,15em (10 px par signe en moyenne), écart de 2,2vw entre deux liens, logo
 * de 132 px, outils de 44 px, gouttières de 4vw et contenu de 1 320 px au plus.
 */
const PALIERS = [1100, 1200, 1280, 1360, 1440];
const SIGNE = 10;

export function palierDuMenu(liens: StorefrontLink[], entete: { outils: number; marque: string | null }): string {
  const familles = liens.filter(estBoutique);
  const pages = liens.filter((lien) => !estBoutique(lien));
  const signes = (groupe: StorefrontLink[]) => groupe.reduce((somme, lien) => somme + lien.text.length, 0);
  // Sans logo, le nom de la boutique s'écrit en Young Serif de 1,35rem.
  const centre = entete.marque === null ? 132 : entete.marque.length * 12;
  const outils = entete.outils * 44 + (entete.outils - 1) * 6;

  const tient = (ecran: number) => {
    const ecart = Math.min(34, Math.max(16, ecran * 0.022));
    const gouttiere = Math.min(56, Math.max(20, ecran * 0.04));
    const cote = (Math.min(1320, ecran - 2 * gouttiere) - centre - 48) / 2;
    const gauche = signes(familles) * SIGNE + Math.max(0, familles.length - 1) * ecart;
    const droite = signes(pages) * SIGNE + Math.max(0, pages.length - 1) * ecart + (pages.length > 0 ? 12 : 0) + outils;
    return gauche <= cote && droite <= cote;
  };
  const palier = PALIERS.find(tient);
  return palier ? String(palier) : 'tiroir';
}

/** La forme organique d'une famille, d'après son adresse ; les autres
 *  catégories prennent les quatre formes à tour de rôle. */
const FORMES = ['drop', 'pebble', 'egg', 'marquise'] as const;
const FORME_DE: Record<string, (typeof FORMES)[number]> = {
  '/categories/colliers': 'drop',
  '/categories/bracelets': 'pebble',
  '/categories/boucles-d-oreilles': 'egg',
  '/categories/bagues': 'marquise',
};

export function forme(href: string, rang: number): (typeof FORMES)[number] {
  return FORME_DE[href] ?? FORMES[rang % FORMES.length];
}

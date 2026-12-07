/**
 * Ce que le thème lit dans les étiquettes d'un produit (Admin → Produits,
 * champ « Étiquettes » ; colonne `tags` de l'import).
 *
 * Le socle ne donne aucun sens à une étiquette : c'est ici qu'elle en prend un.
 *
 *   `coup-de-coeur`  la pastille à l'étoile sur la photo de la carte ;
 *   `carte-cadeau`   la fiche dessine la carte au lieu d'une photo, et montre
 *                    ses deux volets « Comment ça marche » et « Validité » ;
 *   toute autre      une matière, affichée sous le nom du bijou dans l'ordre
 *                    de saisie : « Pierres naturelles · acier doré ».
 *
 * Une étiquette est un identifiant sans accent (`argile-polymere`). Celles de
 * la liste retrouvent ici leur écriture ; une étiquette inconnue s'affiche
 * telle quelle, les tirets en espaces (`quartz-rose` → « quartz rose »).
 */
export const COUP_DE_COEUR = 'coup-de-coeur';
export const CARTE_CADEAU = 'carte-cadeau';

const RESERVEES = new Set([COUP_DE_COEUR, CARTE_CADEAU]);

const MATIERES: Record<string, string> = {
  'pierres-naturelles': 'pierres naturelles',
  'pierre-naturelle': 'pierre naturelle',
  'perles-acryliques': 'perles acryliques',
  'perles-de-verre': 'perles de verre',
  'perles-dorees': 'perles dorées',
  'perles-facettees': 'perles facettées',
  'argile-polymere': 'argile polymère',
  'acier-inoxydable': 'acier inoxydable',
  'acier-dore': 'acier doré',
  'acier-argente': 'acier argenté',
  acrylique: 'acrylique',
  resine: 'résine',
  nacre: 'nacre',
  ecaille: 'écaille',
  email: 'émail',
  'plaque-or': 'plaqué or',
  'coton-cire': 'coton ciré',
};

/** La ligne des matières d'un produit, ou '' quand il n'en porte aucune. */
export function ligneMatieres(tags: string[]): string {
  const matieres = tags.filter((tag) => !RESERVEES.has(tag)).map((tag) => MATIERES[tag] ?? tag.replace(/-/g, ' '));
  if (matieres.length === 0) return '';
  const ligne = matieres.join(' · ');
  return ligne.charAt(0).toUpperCase() + ligne.slice(1);
}

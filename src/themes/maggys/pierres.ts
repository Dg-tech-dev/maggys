/**
 * La couleur d'une variante, lue dans son libellé.
 *
 * Quand toutes les variantes d'un bijou portent un nom de cette liste (une
 * pierre, une couleur), la fiche les montre en pastilles rondes à leur teinte,
 * comme dans le design system, et le point d'intérêt de l'accueil en montre la
 * rangée. Un libellé inconnu suffit à revenir aux pilules de texte : rien n'est
 * jamais deviné.
 *
 * Les teintes sont celles des pierres et des matières de l'atelier, posées à
 * l'œil sur la suédine ; ajouter une ligne ici suffit à faire reconnaître un
 * nouveau libellé.
 */
const TEINTES: Record<string, string> = {
  // Pierres
  aventurine: '#7fae8c',
  'lapis-lazuli': '#2b3f8f',
  'quartz-rose': '#e7c3c8',
  malachite: '#2f6b4f',
  'turquoise-africaine': '#9fb39a',
  turquoise: '#3fb0a8',
  amethyste: '#8a68ad',
  cornaline: '#c5552c',
  'oeil-de-tigre': '#9a6a2b',
  amazonite: '#7fc4b8',
  howlite: '#ece7dd',
  onyx: '#26211f',
  'pierre-de-lune': '#e4e0d8',
  jaspe: '#a44a35',
  labradorite: '#6c7c88',
  agate: '#b58c68',
  citrine: '#deae3a',
  grenat: '#7a1f2b',
  'cristal-de-roche': '#e6ecee',
  jade: '#6dad78',
  obsidienne: '#1f1c1c',
  rhodonite: '#c7768a',
  sodalite: '#3a4d8a',
  // Couleurs
  sauge: '#94a986',
  cobalt: '#2c4fa3',
  ecaille: '#8a5a33',
  prune: '#6b2f4f',
  moutarde: '#c9992e',
  blanc: '#f4efe6',
  creme: '#efe4cf',
  noir: '#2a2422',
  rose: '#e5a9b4',
  corail: '#e2725b',
  terracotta: '#b9603f',
  vert: '#5f8f5a',
  bleu: '#3f6fb5',
  dore: '#c4993f',
  argente: '#b9bcc0',
  caramel: '#b0723a',
  bordeaux: '#6d1f2c',
  orange: '#e08a3c',
  ambre: '#c7822f',
  lilas: '#b9a3d0',
  jaune: '#e3c04a',
  rouge: '#b8322c',
  beige: '#d9c6a5',
  marron: '#6f4a31',
  gris: '#9a9692',
  pastel: '#d9c9d6',
};

const cle = (libelle: string): string =>
  libelle
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** La teinte d'un libellé de variante, ou null quand il n'est pas reconnu. */
export function teinte(libelle: string): string | null {
  return TEINTES[cle(libelle)] ?? null;
}

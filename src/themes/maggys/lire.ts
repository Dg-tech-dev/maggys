import type { ThemeText } from '../../features/storefront/models';
import { texts } from './texts';

/**
 * Lire un texte du thème (texts.ts) dans un gabarit.
 *
 * Le socle donne chaque clé déclarée déjà résolue ; le défaut ne sert donc que
 * hors de la boutique (rendu d'un gabarit seul, dans les tests du socle, où
 * `texts` est vide). Un gabarit lit toujours par ici : jamais un titre vide.
 */
const defaults = new Map<string, string>(texts.map((slot) => [slot.key, slot.default]));

const FINE = ' ';
const INSECABLE = ' ';

/**
 * La typographie française qu'un texte d'une ligne perd au rangement : le
 * socle y ramène toute espace à une espace simple. Fine insécable avant
 * `; : ! ?` et dans les guillemets, insécable entre un nombre et son unité.
 */
export function typo(text: string): string {
  return text
    .replace(/ ([;:!?»])/g, `${FINE}$1`)
    .replace(/« /g, `«${FINE}`)
    .replace(/(\d) (€|%|h\b|g\b|cm\b|mm\b)/g, `$1${INSECABLE}$2`);
}

/** Une adresse écrite par la cliente ne devient un lien que si elle est en
 *  https : tout le reste (une faute de frappe, un `javascript:`) rend le défaut. */
const HTTPS = /^https:\/\/[^\s"'<>]+$/;

export function lire(record: Record<string, ThemeText> | undefined) {
  const source = record ?? {};
  const brut = (key: string): string => source[key]?.text ?? defaults.get(key) ?? '';
  return {
    /** Un texte d'une ligne, typographié. */
    texte: (key: string): string => typo(brut(key)),
    /** Un texte en Markdown, déjà rendu et assaini par le socle ; '' hors boutique. */
    html: (key: string): string => source[key]?.html ?? '',
    /** Une adresse https, ou celle par défaut. */
    adresse: (key: string): string => {
      const ecrit = brut(key).trim();
      return HTTPS.test(ecrit) ? ecrit : (defaults.get(key) ?? '');
    },
  };
}

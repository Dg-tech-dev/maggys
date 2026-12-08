#!/usr/bin/env node
/**
 * Les espaces insécables des contenus d'`imports/`.
 *
 * Un texte français veut une espace fine insécable avant « : ; ! ? », une
 * espace insécable à l'intérieur des guillemets et entre un nombre et son
 * unité (« 40 cm », « 20 € »). Ces caractères ne se voient pas, se perdent
 * dans bien des éditeurs, et un texte saisi ou généré sans eux se lit avec une
 * ponctuation rejetée en début de ligne. Ce script les pose, là où les règles
 * sont sans ambiguïté, dans les sources que la boutique charge :
 *
 *   imports/catalog.csv        le catalogue (`shopctl catalog import`)
 *   imports/pages/*.md         les pages (sauf le README)
 *   imports/site/site.json     les catégories, les menus et les réglages
 *
 * Il ne change rien d'autre, et le relancer ne change plus rien.
 *
 *   node client/scripts/typographie.mjs            corrige les fichiers
 *   node client/scripts/typographie.mjs --check    dit seulement ce qui manque (code 1)
 *   node client/scripts/typographie.mjs <fichier>  un fichier précis
 *
 * Sans dépendance : Node suffit.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

// Écrites par leur code : dans le source, rien ne les distinguerait d'une espace ordinaire.
const NARROW = String.fromCharCode(0x202f); // espace fine insécable
const NO_BREAK = String.fromCharCode(0xa0); // espace insécable
/** Une espace, quelle qu'elle soit : la bonne remplace aussi une mauvaise. */
const ANY = '[ \\u00a0\\u202f]';

/** Les unités qu'un nombre ne quitte pas. Courtes et sans équivoque. */
const UNITS = '€|%|cm|mm|km|kg|g|ml';

/**
 * Le texte, espaces insécables posées.
 *
 * `semicolon` est faux pour un CSV dont « ; » est le séparateur : une espace
 * devant lui serait celle d'une fin de cellule, pas d'une phrase.
 */
export function typography(text, { semicolon = true } = {}) {
  const marks = semicolon ? ':;!?' : ':!?';
  return (
    text
      // « mot : », jamais « | :--- | » d'un tableau ni « https:// ».
      .replace(new RegExp(`(?<=\\S)${ANY}([${marks}])(?=[\\s*_»)\\]"<]|$)`, 'gmu'), `${NARROW}$1`)
      .replace(new RegExp(`«${ANY}`, 'gu'), `«${NO_BREAK}`)
      .replace(new RegExp(`${ANY}»`, 'gu'), `${NO_BREAK}»`)
      .replace(new RegExp(`(\\d)${ANY}(${UNITS})(?![\\p{L}\\p{N}])`, 'gu'), `$1${NO_BREAK}$2`)
  );
}

/** Les sources de contenu de la boutique, chemins absolus. */
export function contentFiles(root = ROOT) {
  const pages = join(root, 'imports', 'pages');
  const pageFiles = existsSync(pages)
    ? readdirSync(pages)
        .filter((name) => name.endsWith('.md') && name !== 'README.md')
        .sort()
        .map((name) => join(pages, name))
    : [];
  return [join(root, 'imports', 'catalog.csv'), ...pageFiles, join(root, 'imports', 'site', 'site.json')].filter(
    (file) => existsSync(file),
  );
}

function main(argv) {
  const check = argv.includes('--check');
  const named = argv.filter((arg) => !arg.startsWith('--')).map((arg) => resolve(arg));
  const files = named.length > 0 ? named : contentFiles();
  let pending = 0;
  for (const file of files) {
    const before = readFileSync(file, 'utf8');
    // L'en-tête dit le séparateur d'un CSV, comme pour l'import.
    const semicolon = !(extname(file) === '.csv' && before.split('\n', 1)[0].includes(';'));
    const after = typography(before, { semicolon });
    if (after === before) continue;
    pending += 1;
    // Une espace en remplace une autre : les deux textes ont la même longueur.
    let changes = 0;
    for (let index = 0; index < after.length; index += 1) if (after[index] !== before[index]) changes += 1;
    const name = relative(ROOT, file);
    if (check) {
      console.log(`${name} : ${changes} espace(s) à poser`);
    } else {
      writeFileSync(file, after);
      console.log(`${name} : ${changes} espace(s) posée(s)`);
    }
  }
  if (pending === 0) console.log('typographie : rien à changer');
  return check && pending > 0 ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  process.exit(main(process.argv.slice(2)));
}

#!/usr/bin/env node
/**
 * Charge dans une boutique qui tourne les contenus rangés dans `imports/` :
 * les pages, les catégories (description, photo, ordre), les deux menus, les
 * réglages et la grille de livraison. Le catalogue, lui, passe par
 * `shopctl catalog import`, à lancer avant : les menus et le produit mis en
 * avant désignent des produits et des catégories qui doivent exister.
 *
 * Tout passe par l'administration elle-même, comme le ferait un navigateur :
 * ses formulaires et son API, donc ses contrôles. Rien n'est écrit en base
 * directement. Relancé, le script met à jour ce qu'il a déjà chargé, sans
 * rien dupliquer.
 *
 * Ce que disent les fichiers REMPLACE ce que porte la boutique, y compris ce
 * qui y a été saisi à la main depuis le dernier chargement. Hors d'une
 * boutique locale, le script ne fait donc rien sans `--remplacer`.
 *
 *   node client/scripts/charger-contenus.mjs                  tout, dans l'ordre
 *   node client/scripts/charger-contenus.mjs pages menus      ces parties seulement
 *   node client/scripts/charger-contenus.mjs --remplacer      ailleurs qu'en local
 *
 * Parties : pages, categories, menus, settings, shipping.
 *
 * La boutique visée et les accès viennent de l'environnement, jamais d'un
 * argument (un argument reste dans l'historique du terminal) :
 *
 *   BASE_URL                  l'adresse de la boutique ; http://localhost:4321 par défaut
 *   MINSHOP_ADMIN_TOKEN       un jeton à usage unique de `shopctl admin token`,
 *                             inutile en local où `npm run dev` ouvre l'administration
 *   CF_ACCESS_CLIENT_ID       un jeton de service Cloudflare Access, quand la
 *   CF_ACCESS_CLIENT_SECRET   boutique est une préversion privée
 *
 * Sans dépendance : Node 22 suffit.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PAGES_DIR = join(ROOT, 'imports', 'pages');
const SITE_FILE = join(ROOT, 'imports', 'site', 'site.json');
const SECTIONS = ['pages', 'categories', 'menus', 'settings', 'shipping'];
const CONFIRM = '--remplacer';
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/** Les formats que la médiathèque accepte, et l'extension de leur clé. */
const IMAGE_TYPES = new Map([
  ['.webp', ['image/webp', 'webp']],
  ['.png', ['image/png', 'png']],
  ['.jpg', ['image/jpeg', 'jpg']],
  ['.jpeg', ['image/jpeg', 'jpg']],
  ['.gif', ['image/gif', 'gif']],
]);

const MENU_PATHS = { category: '/categories/', product: '/products/', page: '/pages/' };

/** Les interrupteurs de la vitrine que l'administration règle sans condition préalable. */
const FEATURES = new Set(['cart_enabled', 'buy_now_enabled']);

/** Ce qui arrête le chargement : un message pour qui lance le script. */
class Failure extends Error {}

const warnings = [];
const done = (message) => console.log(`  ✓ ${message}`);
const warn = (message) => {
  warnings.push(message);
  console.log(`  ! ${message}`);
};
const rel = (file) => relative(ROOT, file);

// ── L'administration ────────────────────────────────────────────────────────

function createAdmin(env) {
  let origin;
  try {
    origin = new URL(env.BASE_URL || 'http://localhost:4321').origin;
  } catch {
    throw new Failure(`BASE_URL « ${env.BASE_URL} » n'est pas une adresse.`);
  }
  const id = env.CF_ACCESS_CLIENT_ID ?? '';
  const secret = env.CF_ACCESS_CLIENT_SECRET ?? '';
  if (Boolean(id) !== Boolean(secret)) {
    throw new Failure('CF_ACCESS_CLIENT_ID et CF_ACCESS_CLIENT_SECRET vont ensemble.');
  }
  const access = id ? { 'cf-access-client-id': id, 'cf-access-client-secret': secret } : {};
  let cookie = '';

  /** Une requête, redirections non suivies : une redirection est une réponse à lire. */
  async function request(path, { method = 'GET', body, headers = {} } = {}) {
    try {
      return await fetch(new URL(path, origin), {
        method,
        body,
        redirect: 'manual',
        signal: AbortSignal.timeout(120_000),
        // `origin` : l'administration refuse un formulaire venu d'ailleurs.
        headers: { 'user-agent': 'maggys-content-loader', origin, ...access, ...(cookie && { cookie }), ...headers },
      });
    } catch (error) {
      throw new Failure(`${origin}${path} ne répond pas (${error.cause?.code ?? error.message}). La boutique tourne-t-elle ?`);
    }
  }

  async function html(path) {
    const response = await request(path);
    if (response.status !== 200) throw new Failure(`${path} a répondu ${response.status}.`);
    return response.text();
  }

  async function json(path) {
    const response = await request(path, { headers: { accept: 'application/json' } });
    if (response.status !== 200) throw new Failure(`${path} a répondu ${response.status}.`);
    return response.json();
  }

  /** Ouvre l'administration : déjà ouverte en local, par le jeton ailleurs. */
  async function signIn() {
    if ((await request('/api/admin/session')).status === 200) return;
    // Une boutique neuve n'a pas encore de mot de passe : rien ne s'y ouvre avant son choix.
    if ((await request('/admin')).headers.get('location')?.endsWith('/admin/setup')) {
      throw new Failure(
        `La première installation n'est pas terminée : ouvrez ${origin}/admin/setup, choisissez le mot de passe de l'administration, puis relancez.`,
      );
    }
    const token = env.MINSHOP_ADMIN_TOKEN ?? '';
    if (!token) {
      throw new Failure(
        "L'administration demande un accès. Créez un jeton avec « npm run shopctl -- admin token --env <environnement> » et donnez-le dans MINSHOP_ADMIN_TOKEN.",
      );
    }
    const login = await request('/admin/token', { method: 'POST', body: new URLSearchParams({ token }) });
    const session = login.headers.getSetCookie().find((line) => line.startsWith('admin_session='));
    if (!session) {
      throw new Failure(
        login.status === 429
          ? "Trop d'essais d'accès à l'administration : réessayez dans quelques minutes."
          : 'Le jeton a été refusé : il sert une seule fois, pendant quinze minutes. Créez-en un autre. ' +
            'Si la vérification anti-robot (Turnstile) est activée dans les réglages, le script ne peut pas la passer.',
      );
    }
    cookie = session.split(';')[0];
    if ((await request('/api/admin/session')).status !== 200) {
      throw new Failure("La session ouverte par le jeton n'a pas été acceptée.");
    }
  }

  return { origin, request, html, json, signIn };
}

/** Où mène une redirection de l'administration, et ce qu'elle dit. */
function redirection(response) {
  const location = response.headers.get('location');
  if (response.status !== 303 || !location) return null;
  const url = new URL(location, 'http://admin');
  return { path: url.pathname, query: url.searchParams };
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: String.fromCharCode(0xa0) };

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name) => {
    if (name[0] !== '#') return ENTITIES[name.toLowerCase()] ?? whole;
    const code = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
    return String.fromCodePoint(code);
  });
}

/** Le texte d'un morceau de HTML, sur une ligne. */
const textOf = (fragment) => decodeEntities(fragment.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

// ── La médiathèque ──────────────────────────────────────────────────────────

function createMedia(admin) {
  let library = null;

  async function load() {
    const items = [];
    for (;;) {
      const page = await admin.json(`/api/admin/media?limit=48&offset=${items.length}`);
      items.push(...page.media);
      if (page.media.length === 0 || items.length >= page.total) return items;
    }
  }

  async function upload(file, bytes, type) {
    const body = new FormData();
    body.append('files', new File([bytes], basename(file), { type }));
    const response = await admin.request('/api/admin/media', {
      method: 'POST',
      body,
      headers: { accept: 'application/json' },
    });
    const answer = await response.json().catch(() => ({}));
    if (response.status !== 200 || !answer.media?.[0]) {
      throw new Failure(`${rel(file)} : la médiathèque a refusé la photo (${answer.error ?? response.status}).`);
    }
    return answer.media[0];
  }

  /**
   * La photo dans la médiathèque, envoyée si elle n'y est pas.
   *
   * Elle y est déjà quand l'import du catalogue l'a envoyée (sa clé est alors
   * l'empreinte du fichier, comme la calcule `shopctl catalog`), ou quand un
   * chargement précédent l'a envoyée sous ce nom de fichier. Une clé ne se
   * réutilise jamais : une photo retouchée prend un nouveau nom de fichier.
   */
  async function ensure(file) {
    const kind = IMAGE_TYPES.get(extname(file).toLowerCase());
    if (!kind) throw new Failure(`${rel(file)} : format d'image non accepté (JPEG, PNG, WebP ou GIF).`);
    if (!existsSync(file)) throw new Failure(`${rel(file)} : la photo est introuvable.`);
    const bytes = readFileSync(file);
    const key = `media/${createHash('sha256').update(bytes).digest('hex').slice(0, 20)}.${kind[1]}`;
    library ??= await load();
    const known =
      library.find((item) => item.imageKey === key) ?? library.find((item) => item.originalName === basename(file));
    if (known) return known;
    const sent = await upload(file, bytes, kind[0]);
    library.push(sent);
    done(`photo envoyée : ${rel(file)}`);
    return sent;
  }

  /** Les photos locales d'un texte Markdown, remplacées par leur adresse dans la boutique. */
  async function inMarkdown(markdown, directory) {
    let result = '';
    let last = 0;
    for (const match of markdown.matchAll(/!\[([^\]]*)\]\(([^)\s]+)\)/g)) {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(match[2])) continue;
      const item = await ensure(resolve(directory, match[2]));
      result += `${markdown.slice(last, match.index)}![${match[1]}](${item.url})`;
      last = match.index + match[0].length;
    }
    return result + markdown.slice(last);
  }

  return { ensure, inMarkdown };
}

// ── Les pages ───────────────────────────────────────────────────────────────

const PAGE_KEYS = new Set(['title', 'slug', 'model', 'published', 'layout', 'seo_title', 'seo_description']);
const ZONE_MARKER = /^<!--\s*zone:\s*([A-Za-z0-9]+(?:\.\d+\.[A-Za-z0-9]+)?)\s*-->[ \t]*$/m;

/** Un fichier de page : son en-tête, son corps, puis ses zones (voir imports/pages/README.md). */
export function readPageFile(file) {
  const source = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(file, 'utf8').replace(/\r\n/g, '\n'));
  if (!source) throw new Failure(`${rel(file)} : l'en-tête entre deux lignes « --- » manque.`);
  const meta = {};
  for (const line of source[1].split('\n').filter((entry) => entry.trim())) {
    const at = line.indexOf(':');
    const key = line.slice(0, Math.max(at, 0)).trim();
    if (!PAGE_KEYS.has(key)) throw new Failure(`${rel(file)} : ligne d'en-tête inconnue, « ${line} ».`);
    meta[key] = line.slice(at + 1).trim();
  }
  if (!meta.title) throw new Failure(`${rel(file)} : l'en-tête n'a pas de « title ».`);

  const [body, ...rest] = source[2].split(ZONE_MARKER);
  const zones = {};
  const lists = {};
  for (let index = 0; index < rest.length; index += 2) {
    const [zone, number, field] = rest[index].split('.');
    const text = rest[index + 1].trim();
    if (number === undefined) zones[zone] = text;
    else ((lists[zone] ??= {})[number] ??= {})[field] = text;
  }
  return {
    file,
    title: meta.title,
    slug: meta.slug || basename(file, '.md'),
    model: meta.model ?? '',
    layout: meta.layout || 'standard',
    published: meta.published === 'oui',
    seoTitle: meta.seo_title ?? '',
    seoDescription: meta.seo_description ?? '',
    body: body.trim(),
    zones,
    // Les entrées d'une liste, dans l'ordre de leurs numéros.
    lists: Object.fromEntries(
      Object.entries(lists).map(([zone, entries]) => [
        zone,
        Object.keys(entries)
          .sort((a, b) => Number(a) - Number(b))
          .map((number) => entries[number]),
      ]),
    ),
  };
}

function pageFiles() {
  return readdirSync(PAGES_DIR)
    .filter((name) => name.endsWith('.md') && name !== 'README.md')
    .sort()
    .map((name) => readPageFile(join(PAGES_DIR, name)));
}

/** Les pages de la boutique par adresse, lues dans Admin → Pages. */
async function listPages(admin) {
  const pages = new Map();
  for (const row of (await admin.html('/admin/pages')).split(/<tr\b/).slice(1)) {
    const id = /\/admin\/pages\/(page_[A-Za-z0-9]+)\/edit/.exec(row)?.[1];
    const slug = />\s*\/pages\/([a-z0-9-]+)\s*<\/td>/.exec(row)?.[1];
    // Le lien « Voir » n'existe que pour une page publiée.
    if (id && slug) pages.set(slug, { id, published: row.includes(`href="/pages/${slug}"`) });
  }
  return pages;
}

async function createPage(admin, page) {
  const response = await admin.request('/api/admin/pages', {
    method: 'POST',
    body: new URLSearchParams({ title: page.title, slug: page.slug }),
  });
  const id = /\/admin\/pages\/(page_[A-Za-z0-9]+)\/edit/.exec(redirection(response)?.path ?? '')?.[1];
  if (!id) throw new Failure(`${rel(page.file)} : la page n'a pas pu être créée (${response.status}).`);
  return { id, published: false };
}

function pageForm(page, texts, published) {
  const form = new URLSearchParams({
    title: page.title,
    slug: page.slug,
    body_markdown: texts.body,
    layout: page.layout,
    model: page.model,
    seo_title: page.seoTitle,
    seo_description: page.seoDescription,
  });
  if (published) form.set('published', '1');
  for (const [zone, text] of Object.entries(texts.zones)) form.set(`zone.${zone}`, text);
  for (const [zone, entries] of Object.entries(texts.lists)) {
    entries.forEach((entry, index) => {
      for (const [field, text] of Object.entries(entry)) form.set(`zone.${zone}.${index}.${field}`, text);
    });
  }
  return form;
}

/** Enregistre la page ; rend l'avertissement de l'administration, ou ''. */
async function savePage(admin, page, id, form) {
  const answer = redirection(await admin.request(`/api/admin/pages/${id}`, { method: 'POST', body: form }));
  if (!answer) throw new Failure(`${rel(page.file)} : l'enregistrement a échoué.`);
  const error = answer.query.get('error');
  if (error) throw new Failure(`${rel(page.file)} : ${error}`);
  return answer.query.get('warning') ?? '';
}

async function pageTexts(media, page) {
  const directory = dirname(page.file);
  const zones = {};
  for (const [zone, text] of Object.entries(page.zones)) zones[zone] = await media.inMarkdown(text, directory);
  const lists = {};
  for (const [zone, entries] of Object.entries(page.lists)) {
    lists[zone] = [];
    for (const entry of entries) {
      const resolved = {};
      for (const [field, text] of Object.entries(entry)) resolved[field] = await media.inMarkdown(text, directory);
      lists[zone].push(resolved);
    }
  }
  return { body: await media.inMarkdown(page.body, directory), zones, lists };
}

async function loadPages(admin, media) {
  const pages = pageFiles();
  const existing = await listPages(admin);
  for (const page of pages) {
    const texts = await pageTexts(media, page);
    const stored = existing.get(page.slug) ?? (await createPage(admin, page));
    // L'éditeur ne lit les zones d'un modèle qu'une fois ce modèle enregistré :
    // le premier enregistrement le pose, sans publier une page encore vide.
    if (page.model) await savePage(admin, page, stored.id, pageForm(page, texts, stored.published));
    const warning = await savePage(admin, page, stored.id, pageForm(page, texts, page.published));
    if (warning) warn(`/pages/${page.slug} : ${warning}`);
    else done(`/pages/${page.slug} : ${existing.has(page.slug) ? 'mise à jour' : 'créée'}`);
  }
  // En production, l'administration garde en brouillon une page qui porte encore un « [À COMPLÉTER ».
  const after = await listPages(admin);
  const drafts = pages.filter((page) => page.published && !after.get(page.slug)?.published);
  if (drafts.length > 0) warn(`restées en brouillon : ${drafts.map((page) => `/pages/${page.slug}`).join(', ')}`);
}

// ── Le fichier du site ──────────────────────────────────────────────────────

function readSite() {
  try {
    return JSON.parse(readFileSync(SITE_FILE, 'utf8'));
  } catch (error) {
    throw new Failure(`${rel(SITE_FILE)} : ${error.message}`);
  }
}

// ── Les catégories ──────────────────────────────────────────────────────────

/** Les catégories dans l'ordre d'Admin → Catégories : identifiant, adresse, premier niveau ou non. */
async function listCategories(admin) {
  const rows = (await admin.html('/admin/categories')).split(/<tr\s+id="(?=cat_)/).slice(1);
  return rows.map((row) => {
    const cells = [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((cell) => textOf(cell[1]));
    return {
      id: /^(cat_[A-Za-z0-9]+)"/.exec(row)?.[1],
      slug: cells[1],
      // Le nom d'une sous-catégorie est décalé vers la droite, pas celui d'une catégorie de premier niveau.
      topLevel: Number(/padding-left:(\d+)px/.exec(row)?.[1] ?? 0) === 0,
    };
  });
}

async function saveCategory(admin, media, category, id) {
  const image = category.image ? await media.ensure(resolve(dirname(SITE_FILE), category.image)) : null;
  const form = new URLSearchParams({
    name: category.name,
    slug: category.slug,
    parent_id: '',
    description: category.description ?? '',
    image_key: image?.imageKey ?? '',
    seo_title: category.seoTitle ?? '',
    seo_description: category.seoDescription ?? '',
  });
  const path = id ? `/api/admin/categories/${id}` : '/api/admin/categories';
  const answer = redirection(await admin.request(path, { method: 'POST', body: form }));
  const error = answer ? answer.query.get('error') : 'réponse inattendue';
  if (error) throw new Failure(`Catégorie « ${category.name} » : ${error}`);
}

/** Range les catégories du fichier en tête, dans son ordre, une flèche à la fois. */
async function orderCategories(admin, wanted) {
  const topLevel = async () => (await listCategories(admin)).filter((category) => category.topLevel);
  let current = await topLevel();
  for (let rank = 0; rank < wanted.length; rank += 1) {
    const at = current.findIndex((category) => category.slug === wanted[rank]);
    for (let steps = at - rank; steps > 0; steps -= 1) {
      await admin.request(`/api/admin/categories/${current[at].id}`, {
        method: 'POST',
        body: new URLSearchParams({ _action: 'move', direction: 'up' }),
      });
    }
    current = await topLevel();
    if (current[rank]?.slug !== wanted[rank]) {
      throw new Failure(`L'ordre des catégories n'a pas pu être posé (${wanted[rank]}).`);
    }
  }
}

async function loadCategories(admin, media) {
  const wanted = readSite().categories ?? [];
  const existing = new Map((await listCategories(admin)).map((category) => [category.slug, category.id]));
  for (const category of wanted) {
    await saveCategory(admin, media, category, existing.get(category.slug));
    done(`/categories/${category.slug} : ${existing.has(category.slug) ? 'mise à jour' : 'créée'}`);
  }
  await orderCategories(
    admin,
    wanted.map((category) => category.slug),
  );
  done(`ordre : ${wanted.map((category) => category.name).join(', ')}`);
}

// ── Les menus ───────────────────────────────────────────────────────────────

/** Les deux menus tels qu'Admin → Navigation les montre : identifiant, adresse, texte imposé. */
async function listMenus(admin) {
  const menus = { header: [], footer: [] };
  for (const part of (await admin.html('/admin/navigation')).split('data-menu-list="').slice(1)) {
    const location = /^(header|footer)"/.exec(part)?.[1];
    if (!location) continue;
    for (const item of part.split('data-menu-item="').slice(1)) {
      const texts = [...item.matchAll(/>([^<>]+)</g)].map((match) => decodeEntities(match[1]).trim());
      const labelField = /<input\b[^>]*\sname="label"[^>]*>/.exec(item)?.[0] ?? '';
      menus[location].push({
        id: /^(nav_[A-Za-z0-9]+)"/.exec(item)?.[1],
        // Absente quand la cible n'est plus disponible : le lien est alors à retirer.
        href: texts.find((text) => /^\/(?:categories|products|pages)\/[^\s]+$/.test(text)) ?? '',
        // Vide quand le lien porte le nom de sa cible.
        label: decodeEntities(/\svalue="([^"]*)"/.exec(labelField)?.[1] ?? ''),
      });
    }
  }
  return menus;
}

/** L'identifiant public de la cible d'un lien, et son adresse dans la boutique. */
async function menuTarget(admin, entry, ids) {
  const type = Object.keys(MENU_PATHS).find((key) => entry[key]);
  if (!type) throw new Failure(`Lien de menu sans cible : ${JSON.stringify(entry)}`);
  const slug = entry[type];
  const href = `${MENU_PATHS[type]}${slug}`;
  if (type === 'product') {
    const response = await admin.request(`/api/products/${slug}`);
    if (response.status !== 200) return { type, href, id: null };
    return { type, href, id: (await response.json()).id };
  }
  return { type, href, id: ids[type].get(slug) ?? null };
}

const postMenu = (admin, fields) =>
  admin.request('/api/admin/navigation', {
    method: 'POST',
    body: new URLSearchParams(fields),
    // L'administration répond alors 204, ou 400 et son message, sans redirection.
    headers: { 'x-partial': '1' },
  });

async function loadMenu(admin, location, entries, ids) {
  const targets = [];
  for (const entry of entries) targets.push({ ...(await menuTarget(admin, entry, ids)), label: entry.label });
  const wantedHrefs = new Set(targets.map((target) => target.href));

  const seen = new Set();
  for (const item of (await listMenus(admin))[location]) {
    if (wantedHrefs.has(item.href) && !seen.has(item.href)) seen.add(item.href);
    else await postMenu(admin, { _action: 'remove', id: item.id });
  }
  for (const target of targets.filter((entry) => !seen.has(entry.href))) {
    const fields = { _action: 'add', location, target_type: target.type, target_id: target.id ?? '' };
    const response = target.id ? await postMenu(admin, fields) : null;
    if (response?.status !== 204) {
      warn(`${location} : ${target.href} n'a pas pu être ajouté (${response ? await response.text() : 'cible introuvable'}).`);
    }
  }

  const byHref = new Map((await listMenus(admin))[location].map((item) => [item.href, item]));
  const order = targets.map((target) => byHref.get(target.href)).filter(Boolean);
  const body = new URLSearchParams({ _action: 'reorder', location });
  for (const item of order) body.append('order', item.id);
  if (order.length > 0 && (await postMenu(admin, body)).status !== 204) {
    throw new Failure(`${location} : l'ordre du menu n'a pas pu être posé.`);
  }
  for (const target of targets) {
    const item = byHref.get(target.href);
    const label = target.label ?? '';
    if (item && item.label !== label) await postMenu(admin, { _action: 'label', id: item.id, label });
  }
  done(`${location} : ${order.length} lien(s) sur ${targets.length}`);
}

async function loadMenus(admin) {
  const ids = {
    category: new Map((await listCategories(admin)).map((category) => [category.slug, category.id])),
    page: new Map([...(await listPages(admin))].map(([slug, page]) => [slug, page.id])),
  };
  for (const [location, entries] of Object.entries(readSite().menus ?? {})) {
    if (!(location in { header: 1, footer: 1 })) throw new Failure(`Menu inconnu : ${location}`);
    await loadMenu(admin, location, entries, ids);
  }
}

// ── Les réglages ────────────────────────────────────────────────────────────

/** Poste une section d'Admin → Réglages ; rend le refus de l'administration, ou ''. */
async function postSetting(admin, action, fields) {
  const response = await admin.request('/admin/settings', {
    method: 'POST',
    body: new URLSearchParams({ _action: action, ...fields }),
    // L'administration répond alors 204, ou 400 et la raison du refus.
    headers: { 'x-requested-with': 'fetch' },
  });
  if (response.status === 204) return '';
  return (await response.text()).slice(0, 300) || `réponse ${response.status}`;
}

async function saveSetting(admin, label, action, fields) {
  const refusal = await postSetting(admin, action, fields);
  if (refusal) throw new Failure(`Réglages, ${label} : ${refusal}`);
  done(label);
}

/**
 * Un interrupteur de la vitrine. Le formulaire porte l'état voulu, pas une
 * bascule : relancé, le chargeur ne le retourne pas.
 */
async function saveFeature(admin, feature, on) {
  // L'administration ignore sans rien dire un interrupteur qu'elle ne connaît pas.
  if (!FEATURES.has(feature) || typeof on !== 'boolean') {
    throw new Failure(`Réglages : « features.${feature} » se règle à true ou false, parmi ${[...FEATURES].join(', ')}.`);
  }
  const fields = { feature, enabled: on ? '1' : '0' };
  await saveSetting(admin, `${feature} : ${on ? 'activé' : 'désactivé'}`, 'toggle_feature', fields);
}

/** Le formulaire de contact : sa page, sans toucher au destinataire ni aux motifs déjà saisis. */
async function saveContact(admin, contact) {
  const page = (await listPages(admin)).get(contact.page);
  if (!page) throw new Failure(`Réglages, contact : la page « ${contact.page} » n'existe pas.`);
  const screen = await admin.html('/admin/settings');
  const currentTo = /name="contact_to"\s+value(?:="([^"]*)")?/.exec(screen)?.[1] ?? '';
  const currentReasons = /<textarea[^>]*name="contact_reasons"[^>]*>([\s\S]*?)<\/textarea>/.exec(screen)?.[1] ?? '';
  const refusal = await postSetting(admin, 'save_contact', {
    contact_page: page.id,
    contact_to: contact.to ?? decodeEntities(currentTo),
    contact_reasons: contact.reasons ? contact.reasons.join('\n') : decodeEntities(currentReasons),
  });
  // Attendu tant que l'envoi d'e-mails n'est pas réglé : le formulaire n'aurait pas de destinataire.
  if (refusal) warn(`page de contact non désignée : ${refusal}`);
  else done(`page de contact : /pages/${contact.page}`);
}

/**
 * Termine l'assistant de première installation s'il ne l'est pas : jusque-là, la
 * vitrine y renvoie chaque visiteur. Sans mot de passe, il n'aboutit qu'en local
 * ou derrière Cloudflare Access ; ailleurs, le mot de passe se choisit à la main.
 */
async function finishSetup(admin, settings) {
  const home = await admin.request('/admin');
  if (!home.headers.get('location')?.endsWith('/admin/setup')) return;
  const response = await admin.request('/admin/setup', {
    method: 'POST',
    body: new URLSearchParams({ store_name: settings.storeName, time_zone: settings.timeZone }),
  });
  if (redirection(response)?.query.get('msg') === 'setup-complete') done('première installation terminée');
  else warn("première installation à terminer : ouvrez /admin/setup pour choisir le mot de passe de l'administration.");
}

async function loadSettings(admin, media) {
  const settings = readSite().settings ?? {};
  if (settings.storeName) {
    if (!settings.timeZone) throw new Failure('Réglages : « storeName » va avec « timeZone ».');
    await finishSetup(admin, settings);
    await saveSetting(admin, `nom de la boutique : ${settings.storeName}`, 'save_store', {
      store_name: settings.storeName,
      time_zone: settings.timeZone,
    });
  }
  if (settings.logo) {
    const logo = await media.ensure(resolve(dirname(SITE_FILE), settings.logo));
    await saveSetting(admin, `logo : ${settings.logo}`, 'save_logo', { logo_image_key: logo.imageKey });
  }
  if (settings.homeSeo) {
    await saveSetting(admin, "référencement de l'accueil", 'save_home_seo', {
      seo_title: settings.homeSeo.title ?? '',
      seo_description: settings.homeSeo.description ?? '',
    });
  }
  if (settings.featuredProduct) {
    const response = await admin.request(`/api/products/${settings.featuredProduct}`);
    if (response.status !== 200) throw new Failure(`Réglages : le produit « ${settings.featuredProduct} » n'existe pas.`);
    await saveSetting(admin, `produit mis en avant : ${settings.featuredProduct}`, 'save_featured', {
      featured_product: (await response.json()).id,
    });
  }
  for (const [feature, on] of Object.entries(settings.features ?? {})) await saveFeature(admin, feature, on);
  if (settings.contact?.page) await saveContact(admin, settings.contact);
}

// ── La livraison ────────────────────────────────────────────────────────────

/** Le formulaire d'Admin → Livraison pour la grille du fichier : tarifs fixes, en relais ou non. */
export function shippingForm(shipping, revision, packageWeight) {
  const form = new URLSearchParams({ _action: 'save', revision, package_weight: packageWeight });
  if (shipping.enabled !== false) form.set('enabled', '1');
  const zoneTokens = shipping.zones.map((_, index) => `z${index + 1}`);
  form.set('zone_order', zoneTokens.join(','));
  shipping.zones.forEach((zone, zoneIndex) => {
    const prefix = `zone[${zoneTokens[zoneIndex]}]`;
    const rateTokens = zone.rates.map((_, index) => `${zoneTokens[zoneIndex]}_r${index + 1}`);
    form.set(`${prefix}[name]`, zone.name);
    for (const country of zone.countries) form.append(`${prefix}[countries][]`, country);
    form.set(`${prefix}[free_over]`, String(zone.freeOver ?? ''));
    form.set(`${prefix}[rate_order]`, rateTokens.join(','));
    zone.rates.forEach((rate, rateIndex) => {
      const field = (name) => `${prefix}[rate][${rateTokens[rateIndex]}][${name}]`;
      form.set(field('label'), rate.label);
      form.set(field('mode'), rate.relayOffer ? 'relay' : 'flat');
      form.set(field('relay_offer'), rate.relayOffer ?? '');
      form.set(field('relay_pricing'), 'flat');
      form.set(field('amount'), String(rate.amount));
      form.set(field('free_over'), String(rate.freeOver ?? ''));
      form.set(field('instructions'), rate.instructions ?? '');
    });
  });
  return form;
}

/** Ce qu'Admin → Livraison écrit en rouge ou en orange quand il réaffiche un formulaire refusé. */
export function shippingRefusals(screen) {
  const notes = screen.matchAll(/<p\b[^>]*class="[^"]*text-(?:red-700|red-800|amber-900)[^"]*"[^>]*>([\s\S]*?)<\/p>/g);
  return [...new Set([...notes].map((note) => textOf(note[1])).filter(Boolean))];
}

async function loadShipping(admin) {
  const shipping = readSite().shipping;
  if (!shipping) return;
  const screen = await admin.html('/admin/shipping');
  const revision = /name="revision"\s+value="(\d+)"/.exec(screen)?.[1];
  if (revision === undefined) throw new Failure("Livraison : le formulaire de l'administration n'a pas été reconnu.");
  // Le poids de l'emballage n'est pas dans le fichier : celui de la boutique est gardé.
  const packageWeight = /name="package_weight"[^>]*?\svalue="([^"]*)"/.exec(screen)?.[1] ?? '';
  const response = await admin.request('/admin/shipping', {
    method: 'POST',
    body: shippingForm(shipping, revision, packageWeight),
  });
  if (redirection(response)?.query.get('saved') !== '1') {
    const refusals = response.status === 200 ? shippingRefusals(await response.text()) : [];
    throw new Failure(`Livraison : la grille a été refusée. ${refusals.join(' ') || `Réponse ${response.status}.`}`);
  }
  const rates = shipping.zones.flatMap((zone) => zone.rates.map((rate) => rate.label));
  done(`grille enregistrée : ${rates.join(', ')}`);
}

// ── Le lancement ────────────────────────────────────────────────────────────

const TITLES = {
  pages: 'Pages',
  categories: 'Catégories',
  menus: 'Menus',
  settings: 'Réglages',
  shipping: 'Livraison',
};

/** Hors d'une boutique locale, le remplacement se confirme : il écrase ce qui a été saisi à la main. */
function confirmTarget(origin, confirmed) {
  if (confirmed || LOCAL_HOSTS.has(new URL(origin).hostname)) return;
  throw new Failure(
    `${origin} n'est pas une boutique locale : le chargement y remplace les pages, les catégories, les menus, les réglages et la livraison par ce que porte imports/. Ajoutez ${CONFIRM} pour le confirmer.`,
  );
}

async function main(argv, env) {
  const names = argv.filter((arg) => arg !== CONFIRM);
  const unknown = names.filter((name) => !SECTIONS.includes(name));
  if (unknown.length > 0) {
    console.error(`Partie inconnue : ${unknown.join(', ')}. Parties : ${SECTIONS.join(', ')}.`);
    return 2;
  }
  const admin = createAdmin(env);
  confirmTarget(admin.origin, argv.includes(CONFIRM));
  const media = createMedia(admin);
  const loaders = {
    pages: () => loadPages(admin, media),
    categories: () => loadCategories(admin, media),
    menus: () => loadMenus(admin),
    settings: () => loadSettings(admin, media),
    shipping: () => loadShipping(admin),
  };
  console.log(`Boutique : ${admin.origin}`);
  await admin.signIn();
  for (const section of SECTIONS.filter((name) => names.length === 0 || names.includes(name))) {
    console.log(TITLES[section]);
    await loaders[section]();
  }
  const ending = warnings.length === 0 ? '' : `, ${warnings.length} point(s) à reprendre`;
  console.log(`Chargement terminé${ending}.`);
  return 0;
}

// Importé (par un test), le fichier ne charge rien.
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    process.exitCode = await main(process.argv.slice(2), process.env);
  } catch (error) {
    if (!(error instanceof Failure)) throw error;
    console.error(`\n✗ ${error.message}`);
    process.exitCode = 1;
  }
}

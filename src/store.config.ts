import type { DeepPartial, SiteConfig } from './config';

/**
 * YOUR store's settings — the one config file you edit. List ONLY what you
 * change; everything else inherits the defaults in `config.ts`. These values
 * are deep-merged on top of those defaults (arrays replace wholesale).
 *
 * Upstream (the template) never edits this file, so pulling template updates
 * won't conflict with your settings. See `store.config.example.ts` for the
 * build-time customization surface. Common overrides:
 *
 *   currency: 'usd',
 *   images: { maxWidth: 1000 },
 *
 * Operational switches and integrations belong in Admin → Settings.
 */
export const storeOverrides: DeepPartial<SiteConfig> = {
  // Livraison en point relais : la grille d'Admin → Livraison propose des tarifs
  // en relais, et la commande fait choisir un point. Un tarif en relais n'est
  // proposé à l'acheteur qu'une fois les clés Boxtal saisies dans Réglages.
  features: { relayPoints: true },

  // La cliente importe ses photos elle-même, souvent depuis son téléphone :
  // chaque image est réduite et convertie en WebP à l'import. Admin → Réglages
  // → Général garde la main sur ce choix, environnement par environnement.
  images: { optimizeOnUpload: true },
};

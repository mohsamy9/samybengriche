import raw from './data.json';

export * from './contact';

// Ce qui ne dépend pas de la langue
export const SITE_URL = 'https://samybengriche.vercel.app';
export const ROCS_URL = 'https://www.rocs-studio.fr/';
export const PLACES = ['ROCS STUDIO', 'Renault', 'Wavestone', 'Saas.group', 'EPITA', 'Groupe IONIS'];

// Projets montrés en images, dans cet ordre ; les autres passent en liste
export const FEATURED_IDS = ['zoglu', 'pms', 'ero', 'ping', '42sh'];

// Outils du bandeau défilant
export const tools = (raw.tools as {name: string; icon: string | null}[])
  .filter((t) => t.icon)
  .map((t) => ({name: t.name, icon: '/' + t.icon}));

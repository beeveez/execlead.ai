import catalog from '@/lib/knowledgeCenterCatalog.json';

// Public snapshot for startup and offline fallback. Published records take precedence.
export const {
  ARTICLES, AUDIENCES, NAV_GROUPS, TRUST_CATEGORIES,
  ENTERPRISE_FAQ_SLUGS, INVESTOR_FAQ_SLUGS, MEDIA_FAQ_SLUGS,
} = catalog;
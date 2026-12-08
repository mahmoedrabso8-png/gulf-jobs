import { GOV_MILITARY } from './enrichment/gov-military.mjs';
import { EMPLOYERS } from './enrichment/employers.mjs';
import { CAREER_HR } from './enrichment/career-hr.mjs';
import { LABOR_VISAS } from './enrichment/labor-visas.mjs';

export const ARTICLE_ENRICHMENT = {
  ...GOV_MILITARY,
  ...EMPLOYERS,
  ...CAREER_HR,
  ...LABOR_VISAS,
};

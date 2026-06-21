import { defaultDeals, defaultFirms, defaultReports, defaultSiteContent } from '../data/defaultData.js';

export const KEYS = {
  firms: 'pfx_minimal_firms_v3',
  deals: 'pfx_minimal_deals_v3',
  reports: 'pfx_minimal_reports_v3',
  site: 'pfx_minimal_site_content_v3',
  admin: 'pfx_minimal_admin_auth_v1',
};

const read = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const seedStorage = () => {
  if (typeof window === 'undefined') return;
  if (!window.localStorage.getItem(KEYS.firms)) write(KEYS.firms, defaultFirms);
  if (!window.localStorage.getItem(KEYS.deals)) write(KEYS.deals, defaultDeals);
  if (!window.localStorage.getItem(KEYS.reports)) write(KEYS.reports, defaultReports);
  if (!window.localStorage.getItem(KEYS.site)) write(KEYS.site, defaultSiteContent);
};

export const getFirms = () => read(KEYS.firms, defaultFirms);
export const saveFirms = (firms) => write(KEYS.firms, firms);

export const getDeals = () => read(KEYS.deals, defaultDeals);
export const saveDeals = (deals) => write(KEYS.deals, deals);

export const getReports = () => read(KEYS.reports, defaultReports);
export const saveReports = (reports) => write(KEYS.reports, reports);

export const getSiteContent = () => {
  const content = read(KEYS.site, defaultSiteContent);
  const merged = { ...defaultSiteContent, ...content };
  if (merged.heroTitle === 'Xray what’s inside prop firms at one place.') {
    merged.heroTitle = defaultSiteContent.heroTitle;
    write(KEYS.site, merged);
  }
  return merged;
};
export const saveSiteContent = (content) => write(KEYS.site, content);

export const isAdminLoggedIn = () => read(KEYS.admin, false);
export const setAdminLoggedIn = (value) => write(KEYS.admin, value);

export const makeSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

export const scoreTone = (score) => {
  const value = Number(score || 0);
  if (value >= 80) return 'good';
  if (value >= 60) return 'medium';
  return 'high';
};

export const riskFromScore = (score) => {
  const value = Number(score || 0);
  if (value >= 80) return 'Low';
  if (value >= 60) return 'Medium';
  return 'High';
};

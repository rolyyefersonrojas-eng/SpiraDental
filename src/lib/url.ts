export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export const asset = (path: string): string => {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith(BASE + '/')) return path;
  return `${BASE}/${path.replace(/^\//, '')}`;
};

export const link = (path: string): string => {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('#')) return path;
  return `${BASE}/${path.replace(/^\//, '')}`;
};
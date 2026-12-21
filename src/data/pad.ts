/** Zet de basis uit astro.config.ts (nu /groweasy/) voor een pad op de eigen site. */
export const pad = (url: `/${string}`) => import.meta.env.BASE_URL.replace(/\/$/, '') + url;

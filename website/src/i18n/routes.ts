import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from 'astro:i18n';
import { pageSlug, type Locale, type PageKey } from '../data/types.ts';

type PageRef = PageKey | string;

function pathFor(ref: PageRef): string {
	return ref in pageSlug ? pageSlug[ref as PageKey] : ref;
}

/** Relative URL of a page in another (or the same) locale, e.g. ('es','projects') -> /es/projects/ */
export function localeUrl(locale: Locale, ref: PageRef): string {
	return getRelativeLocaleUrl(locale, pathFor(ref));
}

/** Absolute URL (requires `site` in astro.config.mjs) for canonical/hreflang links. */
export function localeAbsoluteUrl(locale: Locale, ref: PageRef): string {
	return getAbsoluteLocaleUrl(locale, pathFor(ref));
}

// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://luzdealba.github.io',
	trailingSlash: 'always',
	i18n: {
		defaultLocale: 'en',
		locales: ['en', 'es', 'pt'],
		routing: {
			// English lives at /; Spanish and Portuguese under /es/ and /pt/.
			prefixDefaultLocale: false,
		},
	},
});

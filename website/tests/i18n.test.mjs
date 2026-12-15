import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const dist = join(import.meta.dirname, '..', 'dist');
const ORIGIN = 'https://luzdealba.github.io';

const pages = [
	{ key: 'home', path: '' },
	{ key: 'projects', path: 'projects' },
	{ key: 'certifications', path: 'certifications' },
	{ key: 'publications', path: 'publications' },
	{ key: 'notes', path: 'notes' },
];
const locales = [
	{ code: 'en', lang: 'en', prefix: '' },
	{ code: 'es', lang: 'es', prefix: 'es/' },
	{ code: 'pt', lang: 'pt-BR', prefix: 'pt/' },
];

function routeFor(locale, pagePath) {
	const prefix = locales.find((l) => l.code === locale).prefix;
	return prefix + (pagePath ? `${pagePath}/` : '');
}

function readRoute(locale, pagePath) {
	const file = join(dist, routeFor(locale, pagePath), 'index.html');
	assert.ok(existsSync(file), `missing built page ${file} (run pnpm run build first)`);
	return readFileSync(file, 'utf8');
}

function pageUrl(locale, pagePath) {
	return `${ORIGIN}/${routeFor(locale, pagePath)}`;
}

function titleAndDescription(html) {
	return {
		title: html.match(/<title>([^<]+)<\/title>/)?.[1],
		description: html.match(/<meta name="description" content="([^"]+)"/)?.[1],
	};
}

for (const page of pages) {
	for (const locale of locales) {
		test(`${locale.code} /${page.path} is localized with canonical + hreflang`, () => {
			const html = readRoute(locale.code, page.path);

			const lang = html.match(/<html lang="([^"]+)"/);
			assert.equal(lang?.[1], locale.lang, 'html lang');

			const { title, description } = titleAndDescription(html);
			assert.ok(title?.trim(), 'non-empty title');
			assert.ok(description?.trim(), 'non-empty meta description');

			const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
			assert.equal(canonical, pageUrl(locale.code, page.path), 'self canonical');

			for (const other of locales) {
				const re = new RegExp(
					`<link rel="alternate" hreflang="${other.lang.replace('-', '\\-')}" href="([^"]+)"`,
				);
				assert.equal(html.match(re)?.[1], pageUrl(other.code, page.path), `hreflang ${other.lang}`);
			}
			assert.equal(
				html.match(/<link rel="alternate" hreflang="x-default" href="([^"]+)"/)?.[1],
				pageUrl('en', page.path),
				'x-default points at English',
			);

			assert.ok(!html.includes('undefined'), 'no literal undefined');
			assert.ok(!html.includes('NaN</'), 'no NaN values');

			// Language switcher: three links to this same page in each locale.
			for (const other of locales) {
				const href = `/${routeFor(other.code, page.path)}`;
				assert.ok(html.includes(`href="${href}"`), `switcher links to ${href}`);
			}

			// Internal navigation stays inside the current locale.
			if (locale.code !== 'en') {
				assert.ok(
					html.includes(`href="/${locale.code}/projects/"`),
					'nav links are locale-prefixed',
				);
			}
		});
	}
}

test('titles and descriptions differ across locales', () => {
	for (const page of pages) {
		const perLocale = Object.fromEntries(
			locales.map((locale) => [locale.code, titleAndDescription(readRoute(locale.code, page.path))]),
		);
		// English must differ from both translations. ES/PT may share a
		// cognate title ("Notas, Emiliano Bazaes"); their descriptions
		// below are required to differ, which catches a copied locale.
		assert.notEqual(perLocale.es.title, perLocale.en.title, `es title differs for ${page.key}`);
		assert.notEqual(perLocale.pt.title, perLocale.en.title, `pt title differs for ${page.key}`);

		const descValues = locales.map((locale) => perLocale[locale.code].description);
		assert.equal(
			new Set(descValues).size,
			descValues.length,
			`distinct descriptions for ${page.key}: ${descValues.join(' | ')}`,
		);
	}
});

test('es/pt pages contain no leftover English sentinel strings', () => {
	const sampled = [
		['home', ''],
		['projects', 'projects'],
		['publications', 'publications'],
		['notes', 'notes'],
	];
	const sentinels = [
		'Skip to content',
		'What I got wrong:',
		'Two minutes, in my own words.',
		'More than a commit history.',
		'Four things that went wrong',
		'The QA part is not a checklist.',
		'Open to work',
	];
	for (const [, pagePath] of sampled) {
		for (const code of ['es', 'pt']) {
			const html = readRoute(code, pagePath);
			for (const sentinel of sentinels) {
				assert.ok(!html.includes(sentinel), `${code}/${pagePath} must not contain "${sentinel}"`);
			}
		}
	}
});

test('filters use canonical ids, not English labels', () => {
	for (const code of ['en', 'es', 'pt']) {
		const projects = readRoute(code, 'projects');
		assert.ok(projects.includes('data-filter="ventures"'), `${code} projects filter ids`);
		assert.ok(projects.includes('data-category="writing"'), `${code} projects card ids`);
		assert.ok(!projects.includes("data-category='Ventures"), `${code} no English category keys`);
		assert.ok(!projects.includes('data-category="Ventures &amp; Leadership"'), `${code} no English category keys`);

		const publications = readRoute(code, 'publications');
		assert.ok(publications.includes('data-filter="ai-ml"'), `${code} publications filter ids`);
		assert.ok(!publications.includes('data-filter="AI/ML"'), `${code} no English topic keys`);
	}
});

test('all three locales render the same counts of projects, publications, notes', () => {
	const count = (html, re) => [...html.matchAll(re)].length;
	const projectCards = (code) => count(readRoute(code, 'projects'), /<article class="card"/g);
	const publicationCards = (code) => count(readRoute(code, 'publications'), /<article class="card"/g);
	const notesCount = (code) => count(readRoute(code, 'notes'), /<article class="note"/g);

	assert.equal(projectCards('es'), projectCards('en'));
	assert.equal(projectCards('pt'), projectCards('en'));
	assert.equal(projectCards('en'), 20);
	assert.equal(publicationCards('es'), publicationCards('en'));
	assert.equal(publicationCards('pt'), publicationCards('en'));
	assert.equal(notesCount('es'), 4);
	assert.equal(notesCount('pt'), 4);
});

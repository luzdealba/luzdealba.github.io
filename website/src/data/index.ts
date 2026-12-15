import { en } from './en.ts';
import { es } from './es.ts';
import { pt } from './pt.ts';
import {
	beyondItems,
	certGroups,
	featuredPublicationOrder,
	homeOmit,
	homeSpotlight,
	languages,
	noteOrder,
	practiceOrder,
	profileIdentity,
	projectOrder,
	projects,
	publications,
	stats,
	type ProjectShared,
	type PublicationShared,
	type SpotlightShared,
} from './shared.ts';
import type {
	CertGroupId,
	FeaturedPublicationId,
	Locale,
	ProjectCopyId,
	PublicationTopicId,
	Translation,
} from './types.ts';

const byLocale: Record<Locale, Translation> = { en, es, pt };

function placeholders(value: string): string {
	return [...value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
}

/** Recursive shape check: every English leaf must exist, non-empty, in es/pt. */
function validateAgainstEnglish(reference: unknown, candidate: unknown, path: string): void {
	if (typeof reference === 'string') {
		if (typeof candidate !== 'string' || candidate.trim() === '') {
			throw new Error(`i18n: missing or empty translation at ${path}`);
		}
		if (placeholders(reference) !== placeholders(candidate)) {
			throw new Error(`i18n: placeholder mismatch at ${path}: "${reference}" vs "${candidate}"`);
		}
		return;
	}
	if (Array.isArray(reference)) {
		if (!Array.isArray(candidate) || candidate.length !== reference.length) {
			throw new Error(`i18n: array length mismatch at ${path}`);
		}
		reference.forEach((item, i) => validateAgainstEnglish(item, candidate[i], `${path}[${i}]`));
		return;
	}
	if (reference && typeof reference === 'object') {
		if (!candidate || typeof candidate !== 'object') {
			throw new Error(`i18n: missing translation object at ${path}`);
		}
		for (const [key, value] of Object.entries(reference)) {
			validateAgainstEnglish(value, (candidate as Record<string, unknown>)[key], `${path}.${key}`);
		}
	}
}

let validated = false;
export function getContent(locale: Locale): Translation {
	if (!validated) {
		for (const loc of ['es', 'pt'] as const) {
			validateAgainstEnglish(en, byLocale[loc], loc);
		}
		// English itself must not ship empty leaves either.
		validateAgainstEnglish(en, en, 'en');
		validated = true;
	}
	return byLocale[locale];
}

export function fillTemplate(template: string, values: Record<string, string | number>): string {
	return template.replace(/\{(\w+)\}/g, (_, key: string) =>
		key in values ? String(values[key]) : `{${key}}`,
	);
}

export interface ProjectView {
	id: ProjectCopyId;
	name: string;
	category: ProjectShared['category'];
	tech: string[];
	year?: string;
	url?: string;
	categoryLabel: string;
	role: string;
	outcome: string;
	location?: string;
	resolvedLinkLabel?: string;
	resolvedLinks?: { label: string; url: string }[];
}

function toProjectView(locale: Locale, shared: ProjectShared | SpotlightShared): ProjectView {
	const copy = getContent(locale);
	const c = copy.projects[shared.id];
	if (!c) throw new Error(`i18n: no copy for project ${shared.id}`);
	const resolvedLinks = shared.links?.map((l, i) => {
		const label = c.linkLabels?.[i] ?? l.label;
		if (!label) throw new Error(`i18n: no link label for project ${shared.id}[${i}]`);
		return { label, url: l.url };
	});
	return {
		...shared,
		categoryLabel: copy.categories[shared.category],
		role: c.role,
		outcome: c.outcome,
		location: c.location,
		resolvedLinkLabel: c.linkLabel ?? shared.linkLabel,
		resolvedLinks,
	};
}

export function getOrderedProjects(locale: Locale): ProjectView[] {
	const byId = new Map(projects.map((p) => [p.id, p]));
	return projectOrder.map((id) => toProjectView(locale, byId.get(id)!));
}

export function getHomeProjects(locale: Locale): ProjectView[] {
	const featured = projects.filter((p) => p.featured && !homeOmit.includes(p.id));
	const ordered = projectOrder
		.map((id) => featured.find((p) => p.id === id))
		.filter((p): p is ProjectShared => Boolean(p));
	return [toProjectView(locale, homeSpotlight), ...ordered.map((p) => toProjectView(locale, p))];
}

export interface CertGroupView {
	id: CertGroupId;
	count: string;
	docAnchor: string;
	title: string;
	blurb: string;
	items: (typeof certGroups)[number]['items'];
}

export function getCertGroups(locale: Locale): CertGroupView[] {
	const copy = getContent(locale);
	return certGroups.map((g) => ({
		id: g.id,
		count: g.count,
		docAnchor: g.docAnchor,
		title: copy.certGroups[g.id].title,
		blurb: copy.certGroups[g.id].blurb,
		items: g.items,
	}));
}

const featuredCopyIdByPublicationId = new Map<string, FeaturedPublicationId>([
	['building-and-analyzing-recommender-systems-with-the-surprise-library', 'recommender-systems'],
	['how-to-debug-and-fix-common-docker-issues', 'docker-debug'],
	['full-text-search-and-phrase-search', 'full-text-search'],
]);

export interface PublicationView extends PublicationShared {
	topicLabel: string;
	kindLabel: string;
	blurb?: string;
	homeTitleResolved: string;
}

function toPublicationView(locale: Locale, p: PublicationShared): PublicationView {
	const copy = getContent(locale);
	const copyId = featuredCopyIdByPublicationId.get(p.id);
	return {
		...p,
		topicLabel: copy.topics[p.topic],
		kindLabel: copy.kinds[p.kind],
		blurb: copyId ? copy.featuredPublications[copyId] : undefined,
		homeTitleResolved: p.homeTitle ?? p.title,
	};
}

export function getPublicationsByDate(locale: Locale): PublicationView[] {
	return publications
		.map((p, index) => ({ p, index }))
		.sort((a, b) => b.p.sort - a.p.sort || a.index - b.index)
		.map(({ p }) => toPublicationView(locale, p));
}

export function getFeaturedPublications(locale: Locale): PublicationView[] {
	const byId = new Map(publications.map((p) => [p.id, p]));
	return featuredPublicationOrder.map((id) => toPublicationView(locale, byId.get(id)!));
}

export function getPublicationTopicCounts(locale: Locale): { topic: PublicationTopicId; label: string; count: number }[] {
	const copy = getContent(locale);
	return (Object.keys(copy.topics) as PublicationTopicId[]).map((topic) => ({
		topic,
		label: copy.topics[topic],
		count: publications.filter((p) => p.topic === topic).length,
	}));
}

export function getStats(locale: Locale) {
	const copy = getContent(locale);
	return stats.map((s) => ({ ...s, label: copy.stats[s.id] }));
}

export function getLanguages(locale: Locale) {
	const copy = getContent(locale);
	return languages.map((l) => ({ id: l.id, ...copy.languages[l.id] }));
}

export function getPractices(locale: Locale) {
	const copy = getContent(locale);
	return practiceOrder.map((id) => ({ id, ...copy.practices[id] }));
}

export function getBeyond(locale: Locale) {
	const copy = getContent(locale);
	return beyondItems.map((b) => ({ id: b.id, url: b.url, ...copy.beyond[b.id] }));
}

export function getNotes(locale: Locale) {
	const copy = getContent(locale);
	return noteOrder.map((id) => ({ id, ...copy.notes[id] }));
}

export { profileIdentity };

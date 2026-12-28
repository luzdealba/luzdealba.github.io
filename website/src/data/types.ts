export type Locale = 'en' | 'es' | 'pt';

export type PageKey = 'home' | 'projects' | 'certificates' | 'publications' | 'notes';

/** BCP-47 tag rendered in <html lang> per route locale. */
export const localeLang: Record<Locale, string> = {
	en: 'en',
	es: 'es',
	pt: 'pt-BR',
};

export const pageSlug: Record<PageKey, string> = {
	home: '',
	projects: 'projects',
	certificates: 'certificates',
	publications: 'publications',
	notes: 'notes',
};

export type CategoryId = 'ventures' | 'software' | 'writing';
export type PublicationTopicId = 'ai-ml' | 'devops' | 'postgresql' | 'software-development';
export type KindId = 'tutorial' | 'article';

export type ProjectId =
	| 'daybook'
	| 'harnix'
	| 'anakot'
	| 'edtech-connect'
	| 'dalo'
	| 'schooly'
	| 'sitepoint'
	| 'odi'
	| 'actionplannow'
	| '7-espejos'
	| 'sanke'
	| 'iris'
	| 'algo-trading'
	| 'affiliate-backend'
	| 'telam'
	| 'greenpeace'
	| 'buscador'
	| 'waston'
	| 'compose'
	| 'digitalocean';

/** Project ids that carry locale copy: every shared project plus the home spotlight card. */
export type ProjectCopyId = ProjectId | 'anakot-harnix';

export type CertGroupId =
	| 'applied-ai'
	| 'cloud-devops-architecture'
	| 'data-math-cs'
	| 'leadership-management';
export type FeaturedPublicationId = 'recommender-systems' | 'docker-debug' | 'full-text-search';
export type StatId = 'schools' | 'courses' | 'years' | 'cto';
export type LanguageId = 'spanish' | 'english' | 'portuguese' | 'bulgarian-serbian' | 'thai';
export type PracticeId = 'evals' | 'second-family' | 'tests' | 'harnesses';
export type BeyondId = 'tango' | 'musician' | 'biology' | 'school' | 'documentary';
export type NoteId = 'bill' | 'deployment' | 'fine-tune' | 'ranking';

export interface ProjectCopy {
	role: string;
	outcome: string;
	location?: string;
	/** Editorial single-link label; domain labels stay in shared data. */
	linkLabel?: string;
	/** Labels parallel to the shared `links` URLs. */
	linkLabels?: string[];
}

/**
 * One shared shape for every locale. en.ts / es.ts / pt.ts each export a
 * Translation; a missing key is a type error, and missing/empty values also
 * fail at build time via the runtime validator in index.ts.
 * Placeholders such as {count} must match the English template.
 */
export interface Translation {
	meta: Record<PageKey, { title: string; description: string }>;
	nav: {
		skipToContent: string;
		home: string;
		projects: string;
		certificates: string;
		certificatesShort: string;
		publications: string;
		publicationsShort: string;
		notes: string;
		beyond: string;
		beyondShort: string;
		resume: string;
		languageLabel: string;
	};
	localeNames: Record<Locale, string>;
	footer: {
		heading: string;
		email: string;
		resumePdf: string;
	};
	common: {
		visit: string;
		portraitAlt: string;
		showMoreTechnologies: string;
	};
	profile: {
		greeting: string;
		role: string;
		tagline: string;
		availability: string;
		location: string;
	};
	languages: Record<LanguageId, { name: string; level: string }>;
	stats: Record<StatId, string>;
	practiceStack: string[];
	home: {
		ledeRest: string;
		watchIntro: string;
		downloadResume: string;
		email: string;
		videoEyebrow: string;
		videoHeading: string;
		videoTitle: string;
		videoLabel: string;
		projectsEyebrow: string;
		projectsHeading: string;
		allProjects: string;
		practiceEyebrow: string;
		practiceHeading: string;
		notesLink: string;
		credentialsEyebrow: string;
		credentialsHeading: string;
		seeAll: string;
		certificatesCount: string;
		publicationsEyebrow: string;
		publicationsHeading: string;
		readOn: string;
		beyondEyebrow: string;
		beyondHeading: string;
	};
	practices: Record<PracticeId, { title: string; body: string }>;
	projectsPage: {
		eyebrow: string;
		heading: string;
		lede: string;
		docLink: string;
		filterLabel: string;
		all: string;
		empty: string;
	};
	projects: Record<ProjectCopyId, ProjectCopy>;
	categories: Record<CategoryId, string>;
	certificatesPage: {
		eyebrow: string;
		heading: string;
		lede: string;
		statCertificates: string;
		statDomains: string;
		statInstitutions: string;
		completeList: string;
		seeAllCertificates: string;
	};
	certGroups: Record<CertGroupId, { title: string; blurb: string }>;
	publicationsPage: {
		eyebrow: string;
		heading: string;
		lede: string;
		docLink: string;
		filterLabel: string;
		all: string;
		empty: string;
		read: string;
	};
	topics: Record<PublicationTopicId, string>;
	kinds: Record<KindId, string>;
	featuredPublications: Record<FeaturedPublicationId, string>;
	notesPage: {
		eyebrow: string;
		heading: string;
		lede: string;
		whatIGotWrong: string;
	};
	notes: Record<NoteId, { title: string; paragraphs: [string, string, string] }>;
	beyond: Record<BeyondId, { title: string; body: string; linkLabel?: string }>;
	video: {
		title: string;
		label: string;
	};
}

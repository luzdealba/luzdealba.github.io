export const RESUME_PDF_URL = '/Emiliano-Bazaes-resume.pdf';

export const PROJECTS_DOC_URL =
	'https://docs.google.com/document/d/1RMQwA8YTadTe7DuLFe25bnoeI7xeigs_h2gHQKlmHyQ/edit';

export const PUBLICATIONS_DOC_URL =
	'https://docs.google.com/document/d/1US4yO85ER5_zoy3yLMBhDIy8XTP2Ay8uSH7WSWI5wpE/edit';

export const CERTIFICATIONS_DOC_URL =
	'https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit';

export const VIDEO_ID = 't4O3pI8V49w';

export const profile = {
	name: 'Emiliano Bazaes',
	role: 'Senior Software Engineer · AI Loops · QA',
	tagline: 'I stress-test agentic loops with evals and harness engineering.',
	email: 'luzdealba@gmail.com',
	whatsapp: 'https://wa.me/66902136742',
	linkedin: 'https://www.linkedin.com/in/emilianche/',
	github: 'https://github.com/luzdealba',
	instagram: 'https://instagram.com/emilianche',
	photo: '/emiliano.webp',
	availability: 'Open to remote work · fully remote since 2006, across US and EU hours',
	location: 'Chiang Mai, Thailand (UTC+7)',
};

export const languages = [
	{ name: 'Spanish', level: 'native' },
	{ name: 'English', level: 'full professional' },
	{ name: 'Portuguese', level: 'full professional' },
	{ name: 'Bulgarian, Serbian', level: 'intermediate' },
	{ name: 'Thai', level: 'basic' },
];

export const stats = [
	{ value: '500+', label: 'schools kept online' },
	{ value: '80+', label: 'courses & certificates' },
	{ value: '15+', label: 'years shipping' },
	{ value: '3x', label: 'CTO leading teams' },
];

export const practices = [
	{
		title: 'Evals before opinions',
		body: 'I once spent weeks fine-tuning a model for a moderate gain, then watched a minor version bump erase it with two examples in the prompt. So model choices get measured now: paired A/B runs, LLM-as-a-judge rubrics, and a held-out set that stays boring on purpose.',
	},
	{
		title: 'A second family of models',
		body: 'Plans and diffs go to a different vendor than the one that wrote them. Disagreement is the signal I want; my own judgement breaks the tie.',
	},
	{
		title: 'Tests that outlive the demo',
		body: 'Property-based tests for the pure logic, Playwright for the flows a user actually walks, deterministic fixtures for anything an agent will re-run. A flaky test is a bug in the test.',
	},
	{
		title: 'Harnesses that say no',
		body: 'The agents I run work inside guidance files that reward "I don\'t know", demand sources, and invite pushback on my own reasoning. When that guidance drifts, structural checks catch it before the drift spreads.',
	},
];

export const practiceStack = [
	'Evals',
	'A/B testing',
	'LLM-as-a-judge',
	'Property-based testing',
	'Playwright',
	'CodeRabbit',
	'Greptile',
	'RAG',
	'Embeddings',
	'Fine-tuning',
	'Fireworks AI',
	'Azure AI Foundry',
	'OpenRouter',
];

export type Project = {
	name: string;
	role: string;
	category: 'Ventures & Leadership' | 'Software Development' | 'Technical Writing';
	outcome: string;
	tech: string[];
	url?: string;
	linkLabel?: string;
	links?: { label: string; url: string }[];
	/** From the CV; omitted when the CV has none. */
	location?: string;
	featured?: boolean;
	year?: string;
};

export const projects: Project[] = [
	{
		name: 'Daybook',
		role: 'Creator & Maintainer',
		category: 'Ventures & Leadership',
		outcome:
			'Watching an agent run is like watching someone think out loud, and nothing tells you whether it is stuck or slow. Daybook sits beside 7 harnesses through shell hooks and plugins, turns stalled loops into one flagged queue instead of manual polling, and keeps cron activity next to the projects it belongs to. 18 ADRs and deterministic fixtures keep it testable.',
		tech: ['Astro', 'TypeScript', 'React SSR', 'Tailwind CSS', 'Python', 'agent harness integrations'],
		year: '2026',
	},
	{
		name: 'Harnix',
		role: 'Creator & Maintainer',
		category: 'Ventures & Leadership',
		outcome:
			'Repos are messy, and agents burn a whole session rediscovering stuff. Harnix runs 13 weighted checks across 6 categories, scores what a codebase is missing, and ranks the gaps before the agent starts guessing. Zero telemetry, 650+ downloads a month, and reports in markdown, HTML, and versioned JSON so agents and humans act on the same numbers.',
		tech: ['TypeScript', 'Node.js', 'pnpm', 'Zod', 'Vitest', 'GitHub Actions', 'context engineering'],
		links: [
			{ label: 'github.com/anakotai/harnix', url: 'https://github.com/anakotai/harnix' },
			{ label: 'docs.harnix.dev', url: 'https://docs.harnix.dev' },
		],
		featured: true,
		year: '2026',
	},
	{
		name: 'Anakot',
		role: 'Cofounder',
		category: 'Ventures & Leadership',
		outcome:
			'Thai manufacturers selling into the EU were losing contracts to paperwork they could not read. We automated compliance for CBAM, LkSG, CSDDD, and the EU forced-labor rules, priced it in three tiers from $400 to $2,000+ a month, and earned the Thai Board of Investment endorsement. I have since left the operating role, and I kept the software, open-sourced it, and still maintain it.',
		tech: ['Astro', 'GitHub Projects', 'Harness engineering', 'TypeScript', 'Node.js'],
		url: 'https://demo.anakotai.com/',
		linkLabel: 'demo.anakotai.com',
		location: 'Chiang Mai, Thailand',
		featured: true,
		year: '2025',
	},
	{
		name: 'EdTech Connect',
		role: 'Fractional CTO',
		category: 'Ventures & Leadership',
		outcome:
			'Higher ed had a hub problem: institutions and vendors in one directory, nobody owning the plumbing. I took it from database to deployment, led two developers, grew it to ~2k people and ~300 paying customers over five years, and the CEO closed a $250k seed with Newchip. I also moved us from AWS to Azure for $20k+ savings over two years, and wired Stripe, Algolia, and an early OpenAI workflow.',
		tech: ['Vue.js', 'Vuetify', 'Stripe', 'Algolia', 'Google Maps', 'Python', 'Django + DRF', 'MySQL', 'Azure', 'AWS', 'CrewAI', 'Wappalyzer', 'OpenAI API'],
		url: 'https://edtechconnect.com/',
		linkLabel: 'edtechconnect.com',
		location: 'Sacramento, CA (remote)',
		featured: true,
		year: '2020–2025',
	},
	{
		name: 'Aksarapak (Dalo)',
		role: 'Owner / CTO',
		category: 'Ventures & Leadership',
		outcome:
			'Language learners in Southeast Asia had subpar apps, if any. We built one that keeps working offline, and 600+ people have learned thousands of words on it. A team of six, a move from Firestore to SQLite and Azure Blob storage behind a single merged Functions API, checksum-verified lesson packs, and a webhook that honors GDPR deletion requests. No product-market fit: it is free.',
		tech: ['Flutter', 'Dart', 'Azure', 'TypeScript', 'Node.js', 'SQLite', 'Firestore', 'Firebase Auth', 'Astro', 'GitHub Actions', 'Playwright', 'LLMs'],
		url: 'https://dalo.app/',
		linkLabel: 'dalo.app',
		location: 'Chiang Mai, Thailand',
		featured: true,
		year: '2022–2025',
	},
	{
		name: 'Schooly.co.il',
		role: 'DevOps Engineer',
		category: 'Ventures & Leadership',
		outcome:
			'Half a thousand Israeli schools ran on one SaaS with recurring downtime and no ops team. I rebuilt the deployment for auto-scaling and high availability, and it held 100% measured uptime until I handed it off.',
		tech: ['Rancher', 'Kubernetes', 'Docker', 'Terraform', 'AWS', 'Nginx', 'high availability'],
		url: 'https://schooly.co.il/',
		linkLabel: 'schooly.co.il',
		location: 'Caesarea, Israel (remote)',
		featured: true,
		year: '2018',
	},
	{
		name: 'SitePoint',
		role: 'Author',
		category: 'Technical Writing',
		outcome: 'Seven years and 26 articles and books of deep-dive engineering writing that developers still come back to.',
		tech: ['Docker', 'DevOps', 'Cloud computing', 'Deep work', 'Atom', 'data serialization'],
		url: 'https://www.sitepoint.com/author/luzdealba/',
		linkLabel: 'sitepoint.com/author/luzdealba',
		links: [
			{ label: 'articles', url: 'https://www.sitepoint.com/author/luzdealba/' },
			{ label: 'books', url: 'https://www.sitepoint.com/premium/search/?q=lucero' },
		],
		featured: true,
		year: '2016–2023',
	},
	{
		name: 'Organisation Development Tools Institute',
		role: 'Lead Developer',
		category: 'Ventures & Leadership',
		outcome: 'Built the multilingual evaluation platform behind an Irish think tank: 166 assessment constructs across 58 knowledge bases, Stripe billing, and an Excel importer that turned the institute\'s spreadsheets into Django models.',
		tech: ['Django', 'PostgreSQL', 'Allauth', 'Stripe', 'pandas'],
		location: 'Dublin, Ireland (remote)',
		year: '2018–2021',
	},
	{
		name: 'ActionPlanNow',
		role: 'Lead Developer',
		category: 'Ventures & Leadership',
		outcome: 'A law firm sent action plans to clients by hand, so I built the task-assignment SaaS that replaced the spreadsheets: Twilio reminders, AWS S3, and 24 paying customers.',
		tech: ['Django', 'PostgreSQL', 'Allauth', 'Twilio'],
		location: 'Austin, TX (remote)',
		year: '2018–2021',
	},
	{
		name: '7 Espejos',
		role: 'Director & Founder (sold)',
		category: 'Ventures & Leadership',
		outcome:
			'Founded and sold an Argentine software, web development, hosting, and Linux support company. Government agencies were clients, the team was four, and it is still operating.',
		tech: ['Linux', 'Hosting'],
		url: 'http://7espejos.com',
		location: 'Buenos Aires, Argentina',
		year: '2008–2014',
	},
	{
		name: 'Sanke Solutions',
		role: 'Fractional CTO',
		category: 'Ventures & Leadership',
		outcome: 'Ran web development, programming, and SEO for a British company, mostly e-commerce.',
		tech: ['PHP', 'HTML', 'CSS', 'JS', 'SEO'],
		url: 'https://www.sankesolutions.co.uk/',
		location: 'Wales, United Kingdom (remote)',
		year: '2006–2008',
	},
	{
		name: 'IRIS on MIRROR',
		role: 'Co-Owner & Tech Lead',
		category: 'Ventures & Leadership',
		outcome:
			'Led web development and IT security for an Argentine firm serving Greenpeace and financial companies. We built one of the country\'s most popular property search engines, and it still runs today.',
		tech: ['Web', 'Security'],
		location: 'Buenos Aires, Argentina',
		year: '2005–2006',
	},
	{
		name: 'Algorithmic Trading R&D',
		role: 'Researcher (NDA)',
		category: 'Software Development',
		outcome:
			'Researched strategies for a trading firm under NDA: designed and parameterized the algos, then built the harness that could tell luck from skill. 140+ indicators across 16 timeframes on tick data, slippage and latency modeled, and a Bonferroni correction over 1.1M strategy combinations.',
		tech: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'data modeling', 'statistical analysis'],
		year: '2016–2018',
	},
	{
		name: 'Affiliate Marketing System Backend',
		role: 'Designer & Implementer',
		category: 'Software Development',
		outcome: 'Designed and built the back end that runs an ad network\'s campaigns, replacing a pile of manual steps.',
		tech: ['Linux', 'Apache', 'MySQL', 'PHP'],
		url: 'https://drive.google.com/file/d/0BykIuP0J6kLHZlN4SzlmdENRc0E/view?resourcekey=0-9swYpFz42Cy0n6JJd7jJzA',
		linkLabel: 'DB schema',
		year: '2009–2010',
	},
	{
		name: 'Télam Correspondence Database',
		role: 'Developer',
		category: 'Software Development',
		outcome:
			'Built the database and interface for the Argentinian government news agency, so correspondence stopped being a pile of paper. Auditing, search, and reports.',
		tech: ['Linux', 'Apache', 'MySQL', 'PHP', 'ACLs'],
		year: '2006–2008',
	},
	{
		name: 'Greenpeace Argentina',
		role: 'Developer',
		category: 'Software Development',
		outcome:
			'Built the intake DB that let volunteers keep Toxics Campaign reports from many sources in one place.',
		tech: ['Linux', 'Apache', 'MySQL', 'PHP'],
		year: '2005',
	},
	{
		name: 'BUSCADOR-PROP.com.ar',
		role: 'Developer',
		category: 'Software Development',
		outcome:
			'Argentine buyers could not search across competing agencies, so we built a real estate search engine that put them in one place, with filters for city and region. It is still running.',
		tech: ['Linux', 'Apache', 'MySQL', 'PHP'],
		url: 'https://www.buscadorprop.com.ar/',
		year: '2006',
	},
	{
		name: 'The Waston Saving Co. S.A.',
		role: 'Developer',
		category: 'Software Development',
		outcome:
			'Hooked a public financial-services site up to the in-company LAN, so people could check their own standing instead of phoning the branch.',
		tech: ['Linux', 'Apache', 'MySQL', 'PHP'],
		year: '2005',
	},
	{
		name: 'Compose.io',
		role: 'Guest Author',
		category: 'Technical Writing',
		outcome: 'Wrote seven long-form PostgreSQL and Python pieces for the DBaaS company.',
		tech: ['PostgreSQL', 'Python', 'Full-text search'],
		url: 'https://web.archive.org/web/20230127172534/https://www.compose.com/articles/mastering-postgresql-tools-full-text-search-and-phrase-search/',
		linkLabel: 'archived article',
		year: '2016–2018',
	},
	{
		name: 'DigitalOcean',
		role: 'Guest Author',
		category: 'Technical Writing',
		outcome: 'Wrote long-form tutorials about debugging and working with Docker effectively.',
		tech: ['Docker', 'Linux', 'debugging'],
		url: 'https://www.digitalocean.com/community/tutorials/how-to-debug-and-fix-common-docker-issues',
		linkLabel: 'DigitalOcean tutorials',
		year: '2016',
	},
];

export const featuredProjects = projects.filter((p) => p.featured);

/** Home “Selected projects” only. Projects page keeps every entry separate. */
const homeOmit = new Set(['Harnix', 'Anakot', 'Aksarapak (Dalo)', 'SitePoint']);

export const homeProjects: Project[] = [
	{
		name: 'Anakot · Harnix',
		role: 'Cofounder / Creator & Maintainer',
		category: 'Ventures & Leadership',
		outcome:
			'Thai manufacturers were losing EU contracts to paperwork they could not read, so we automated compliance for CBAM, LkSG, CSDDD, and the EU forced-labor rules, and earned the Thai Board of Investment endorsement. Harnix came out of the same itch: 13 weighted checks that score what a repo is missing before an agent starts guessing, now at 650+ downloads a month.',
		tech: ['Harness engineering', 'TypeScript', 'Node.js', 'Zod', 'Vitest', 'GitHub Actions'],
		links: [
			{ label: 'demo.anakotai.com', url: 'https://demo.anakotai.com/' },
			{ label: 'github.com/anakotai/harnix', url: 'https://github.com/anakotai/harnix' },
			{ label: 'docs.harnix.dev', url: 'https://docs.harnix.dev' },
		],
		year: '2025–2026',
	},
	...featuredProjects.filter((p) => !homeOmit.has(p.name)),
];

const projectOrder = [
	'Daybook',
	'Harnix',
	'Anakot',
	'EdTech Connect',
	'Aksarapak (Dalo)',
	'Schooly.co.il',
	'SitePoint',
	'Compose.io',
	'DigitalOcean',
	'Algorithmic Trading R&D',
	'BUSCADOR-PROP.com.ar',
	'Affiliate Marketing System Backend',
	'7 Espejos',
	'Sanke Solutions',
	'Organisation Development Tools Institute',
	'ActionPlanNow',
	'IRIS on MIRROR',
	'Télam Correspondence Database',
	'Greenpeace Argentina',
	'The Waston Saving Co. S.A.',
];

export const orderedProjects = [...projects].sort(
	(a, b) => projectOrder.indexOf(a.name) - projectOrder.indexOf(b.name),
);

export type CertItem = {
	/** Plain-text label. `runs` takes over when one row links several certificates. */
	name: string;
	provider: string;
	url?: string;
	/** Mixed linked/plain segments, used instead of `name`/`url` when present. */
	runs?: { text: string; url?: string }[];
};

export type CertGroup = {
	title: string;
	blurb: string;
	count: string;
	docAnchor: string;
	items: CertItem[];
};

export const certGroups: CertGroup[] = [
	{
		title: 'Applied AI & Agents',
		blurb: 'Building, evaluating, and securing agentic systems with frontier providers.',
		count: '36',
		docAnchor:
			'https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit?tab=t.0#heading=h.9xndo7jyuyge',
		items: [
			{ name: 'Apply AI at Work', provider: 'OpenAI', url: 'https://oaiacademy.credential.net/44285fef-e136-4766-8628-e85a531c63b4' },
			{ name: 'Build with AI · OpenAI API', provider: 'OpenAI', url: 'https://oaiacademy.credential.net/e75e79f4-dd60-4fe5-b343-1f637729df30#acc.b2jrkgnJ' },
			{ name: 'AI Capabilities and Limitations', provider: 'Anthropic Academy', url: 'https://verify.skilljar.com/c/opqee59tg4ss' },
			{ name: 'Introduction to Subagents', provider: 'Anthropic Academy', url: 'https://verify.skilljar.com/c/pfasztqxqrgq' },
			{ name: 'Evaluating AI Agents', provider: 'Arize AI · DeepLearning.AI', url: 'https://learn.deeplearning.ai/accomplishments/a16e90eb-b395-41c3-b07c-b71ecc99051f' },
			{ name: 'MCP: Build Rich-Context AI Apps', provider: 'Anthropic · DeepLearning.AI', url: 'https://learn.deeplearning.ai/accomplishments/8ef2f7c4-9d4f-4509-907b-ddbc507686df' },
			{ name: 'Model Context Protocol: Advanced Topics', provider: 'Anthropic Academy', url: 'https://verify.skilljar.com/c/wvkacnsfzbef' },
			{ name: 'Building toward Computer Use', provider: 'Anthropic · DeepLearning.AI', url: 'https://learn.deeplearning.ai/accomplishments/0855c184-5738-48ba-8499-72ad890cfa33' },
			{ name: 'Multi AI Agent Systems', provider: 'CrewAI · DeepLearning.AI', url: 'https://drive.google.com/file/d/1qnQBjKjak5kcdTAPz78MTXKSkvCrl5y9/view?resourcekey=0-aMkKB5GeLra8d14nYHBEbg' },
			{ name: 'AI Fluency: Framework & Foundations', provider: 'Anthropic Academy', url: 'https://verify.skilljar.com/c/q759i3snuhco' },
			{ name: 'ACP: Agent Communication Protocol', provider: 'IBM Research BeeAI · DeepLearning.AI', url: 'https://learn.deeplearning.ai/accomplishments/f3d14f0a-ef6c-4261-ae41-d0dd7a7e3b53' },
			{ name: 'Building AI Browser Agents', provider: 'AGI Inc. · DeepLearning.AI', url: 'https://learn.deeplearning.ai/accomplishments/638689bb-a6b6-4070-b8bf-b5a94442e044' },
		],
	},
	{
		title: 'Data, Math & Computer Science',
		blurb: 'Foundations from Rice, Stanford, Caltech, Duke, UC Berkeley, and more.',
		count: '51',
		docAnchor:
			'https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit?tab=t.0#heading=h.32pk68z304mh',
		items: [
			{
				name: 'Machine Learning',
				provider: 'Stanford University',
				url: 'https://drive.google.com/file/d/0BykIuP0J6kLHQURsS2RVMDhFZEU/view?resourcekey=0-aMkKB5GeLra8d14nYHBEbg',
			},
			{ name: 'Learning from Data', provider: 'California Institute of Technology', url: 'https://verify.edx.org/cert/8a498f4c3dc74aff9cf03498a47c21f0' },
			{ name: 'Data Analysis and Statistical Inference', provider: 'Duke University', url: 'https://coursera.org/verify/4PNFN9682C' },
			{ name: 'Statistics: Descriptive, Probability, Inference', provider: 'UC Berkeley', url: 'https://verify.edx.org/cert/f875e4077df64715ba5a5f4309dddeb1' },
			{ name: 'Interactive Programming in Python', provider: 'Rice University', url: 'https://coursera.org/verify/P6A3YSGBD9' },
			{ name: 'In-Memory Data Management', provider: 'Hasso Plattner Institut', url: 'https://drive.google.com/file/d/0BykIuP0J6kLHX05za1puMjRkTGM/view?usp=sharing&resourcekey=0-zfixrn4IMPMDNSv2w5gaKQ' },
			{ name: 'Linear and Discrete Optimization', provider: 'EPFL', url: 'https://drive.google.com/file/d/0BykIuP0J6kLHSXg4RVJMTnR1dEk/view?usp=sharing&resourcekey=0-vTYhem8Lk9PCB5xcedkkYw' },
			{ name: 'Linear Algebra through CS Applications', provider: 'Brown University', url: 'https://drive.google.com/file/d/0BykIuP0J6kLHRVBYdGU4b1BsaFE/view?usp=sharing&resourcekey=0-5WUeByqN5s-JK1ihAvBESw' },
		],
	},
	{
		title: 'Economics, Finance & Management',
		blurb: 'Wharton, Columbia, Yale, Bocconi, Michigan, MIT, and Stanford.',
		count: '25',
		docAnchor:
			'https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit?tab=t.0#heading=h.71zthe4ex9if',
		items: [
			{ name: 'AI Leadership', provider: 'OpenAI', url: 'https://oaiacademy.credential.net/fb54c740-9e27-453c-b807-4125bc195207' },
			{ name: 'Financial Markets', provider: 'Yale University', url: 'https://coursera.org/verify/PSVHFUAWYZ' },
			{ name: 'Analyzing Global Trends', provider: 'Wharton School, Penn', url: 'https://coursera.org/verify/ZAE6S6D2M6' },
			{
				name: 'Economics of Money and Banking, Pt. I & Pt. II',
				provider: 'Barnard College, Columbia',
				runs: [
					{ text: 'Economics of Money and Banking, Pt. I', url: 'https://drive.google.com/file/d/0BykIuP0J6kLHWnFrUUxSaDBZdjg/view?usp=sharing&resourcekey=0-6skbo62N8X9YZguLFCG37g' },
					{ text: ' & ' },
					{ text: 'Pt. II', url: 'https://drive.google.com/file/d/0BykIuP0J6kLHNEJFQW5jVy0tVVk/view?usp=sharing&resourcekey=0-xydyUTPL7LRPcsF_TrVhjg' },
				],
			},
			{ name: 'Financing and Investing in Infrastructure', provider: 'Università Bocconi', url: 'https://coursera.org/verify/KQ7EYBMPD8' },
			{ name: 'Model Thinking', provider: 'University of Michigan', url: 'https://coursera.org/verify/ZGY37DJPXR' },
			{ name: 'Business and Impact Planning for Social Enterprises', provider: 'MIT' },
			{ name: 'Inspiring Leadership through Emotional Intelligence', provider: 'CWRU', url: 'https://coursera.org/verify/ZWPYQPCFZ4' },
			{ name: 'The DO School Start-Up Lab', provider: 'The DO School', url: 'https://drive.google.com/file/d/0BykIuP0J6kLHR1h6OEloU04tSWs/view?usp=sharing&resourcekey=0-QRMK-tmUFL0HaE8J-69xTw' },
		],
	},
];

export type PublicationTopic = 'AI/ML' | 'DevOps' | 'PostgreSQL' | 'Software Development';

export const publicationTopics: PublicationTopic[] = [
	'AI/ML',
	'DevOps',
	'PostgreSQL',
	'Software Development',
];

export type Publication = {
	title: string;
	url: string;
	date: string;
	year: string;
	/** YYYYMMDD, day 00 when the source gives only a month. */
	sort: number;
	venue: string;
	kind: 'Tutorial' | 'Article';
	topic: PublicationTopic;
	featured?: boolean;
	/** Homepage card title. The publications page keeps `title`. */
	homeTitle?: string;
	blurb?: string;
};

export const publications: Publication[] = [
	{
		title: 'Building a Customer Service Chatbot with GPT: A Step-by-Step Guide',
		url: 'https://www.sitepoint.com/premium/books/building-a-customer-service-chatbot-with-gpt-3-a-step-by-step-guide/',
		date: 'Dec 1, 2022',
		year: '2022',
		sort: 20221201,
		venue: 'SitePoint',
		kind: 'Tutorial',
		topic: 'AI/ML',
	},
	{
		title: 'Building and Analyzing Recommender Systems with the Surprise Library',
		url: 'https://www.sitepoint.com/premium/books/building-and-analyzing-recommender-systems-with-the-surprise-library/',
		date: 'Dec 20, 2022',
		year: '2022',
		sort: 20221220,
		venue: 'SitePoint',
		kind: 'Tutorial',
		topic: 'AI/ML',
		featured: true,
		homeTitle: 'Building and Analyzing Recommender Systems',
		blurb: 'A walk through building and scoring recommender systems with Surprise.',
	},
	{
		title: 'Three Approaches to Spam Filtering',
		url: 'https://www.sitepoint.com/premium/books/three-approaches-to-spam-filtering/',
		date: 'Nov 2021',
		year: '2021',
		sort: 20211100,
		venue: 'SitePoint',
		kind: 'Tutorial',
		topic: 'AI/ML',
	},
	{
		title: 'How to Debug and Fix Common Docker Issues',
		url: 'https://www.digitalocean.com/community/tutorials/how-to-debug-and-fix-common-docker-issues',
		date: 'Oct 21, 2016',
		year: '2016',
		sort: 20161021,
		venue: 'DigitalOcean',
		kind: 'Tutorial',
		topic: 'DevOps',
		featured: true,
		blurb: 'The DigitalOcean guide for the container that builds cleanly and then refuses to run.',
	},
	{
		title: 'Predicting Time Series Data',
		url: 'https://www.sitepoint.com/premium/books/predicting-time-series-data/',
		date: 'May 2021',
		year: '2021',
		sort: 20210500,
		venue: 'SitePoint',
		kind: 'Tutorial',
		topic: 'AI/ML',
	},
	{
		title: 'Using Data Science to Chart a Pandemic',
		url: 'https://www.sitepoint.com/premium/books/using-data-science-to-chart-a-pandemic/',
		date: 'May 2021',
		year: '2021',
		sort: 20210500,
		venue: 'SitePoint',
		kind: 'Tutorial',
		topic: 'AI/ML',
	},
	{
		title: 'How to Set Up a Reverse NGINX Proxy on Alibaba Cloud',
		url: 'https://www.sitepoint.com/how-to-set-up-a-reverse-nginx-proxy-on-alibaba-cloud/',
		date: 'Sep 26, 2018',
		year: '2018',
		sort: 20180926,
		venue: 'SitePoint',
		kind: 'Tutorial',
		topic: 'DevOps',
	},
	{
		title: 'Full-Text Search and Phrase Search',
		url: 'https://web.archive.org/web/20171107031702/https://compose.com/articles/mastering-postgresql-tools-full-text-search-and-phrase-search/',
		date: 'Jul 25, 2017',
		year: '2017',
		sort: 20170725,
		venue: 'Compose.io',
		kind: 'Tutorial',
		topic: 'PostgreSQL',
		featured: true,
		blurb: 'How to make PostgreSQL match phrases, not just a bag of words.',
	},
	{
		title: 'Filters and Foreign Data Wrappers',
		url: 'https://web.archive.org/web/20220118195332/https://compose.com/articles/mastering-postgresql-tools-filters-and-foreign-data-wrappers/',
		date: 'Jul 7, 2017',
		year: '2017',
		sort: 20170707,
		venue: 'Compose.io',
		kind: 'Tutorial',
		topic: 'PostgreSQL',
	},
	{
		title: 'Faster Operations with the JSONB Data Type',
		url: 'https://web.archive.org/web/20230521160456/https://compose.com/articles/faster-operations-with-the-jsonb-data-type-in-postgresql/',
		date: 'Mar 20, 2017',
		year: '2017',
		sort: 20170320,
		venue: 'Compose.io',
		kind: 'Tutorial',
		topic: 'PostgreSQL',
	},
	{
		title: 'Store Result Sets with Materialized Views',
		url: 'https://web.archive.org/web/20171016112718/https://compose.com/articles/store-result-sets-with-materialized-views-in-postgresql/',
		date: 'Jan 4, 2017',
		year: '2017',
		sort: 20170104,
		venue: 'Compose.io',
		kind: 'Tutorial',
		topic: 'PostgreSQL',
	},
	{
		title: 'Building OHLC Data in PostgreSQL',
		url: 'https://web.archive.org/web/20190723011900/https://compose.com/articles/building-ohlc-data-in-postgresql/',
		date: 'Nov 30, 2016',
		year: '2016',
		sort: 20161130,
		venue: 'Compose.io',
		kind: 'Tutorial',
		topic: 'PostgreSQL',
	},
	{
		title: "Formatted SQL in Python with Psycopg's Mogrify",
		url: 'https://web.archive.org/web/20190822221612/https://compose.com/articles/formatted-sql-in-python-with-psycopgs-mogrify/',
		date: 'Oct 10, 2016',
		year: '2016',
		sort: 20161010,
		venue: 'Compose.io',
		kind: 'Tutorial',
		topic: 'PostgreSQL',
	},
	{
		title: 'Faster Performance with Unlogged Tables',
		url: 'https://web.archive.org/web/20170724234315/https://compose.com/articles/faster-performance-with-unlogged-tables-in-postgresql/',
		date: 'Sep 12, 2016',
		year: '2016',
		sort: 20160912,
		venue: 'Compose.io',
		kind: 'Tutorial',
		topic: 'PostgreSQL',
	},
	{
		title: 'Best Backend as a Service (BaaS)',
		url: 'https://www.sitepoint.com/best-backend-as-a-service-baas-in-2023/',
		date: 'Aug 10, 2023',
		year: '2023',
		sort: 20230810,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'Sorting Algorithms Explained',
		url: 'https://www.sitepoint.com/best-sorting-algorithms/',
		date: 'Apr 13, 2023',
		year: '2023',
		sort: 20230413,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: "What's the Difference between Flutter and React Native?",
		url: 'https://www.sitepoint.com/flutter-vs-react-native/',
		date: 'Mar 23, 2023',
		year: '2023',
		sort: 20230323,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'The Most Effective Programming Languages for Ethical Hacking',
		url: 'https://www.sitepoint.com/best-programming-language-for-hacking/',
		date: 'Nov 11, 2022',
		year: '2022',
		sort: 20221111,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'What Is Python and What Is It Used For?',
		url: 'https://www.sitepoint.com/what-is-python/',
		date: 'Dec 13, 2022',
		year: '2022',
		sort: 20221213,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'AI/ML',
	},
	{
		title: 'What Is Docker?',
		url: 'https://www.sitepoint.com/what-is-docker/',
		date: 'Dec 9, 2022',
		year: '2022',
		sort: 20221209,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'DevOps',
	},
	{
		title: 'Cypress Testing: A Guide to Running Web Application Tests',
		url: 'https://www.sitepoint.com/cypress-testing/',
		date: 'Aug 30, 2022',
		year: '2022',
		sort: 20220830,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'A Side-by-Side Comparison of AWS, Google Cloud and Azure',
		url: 'https://www.sitepoint.com/a-side-by-side-comparison-of-aws-google-cloud-and-azure/',
		date: 'Apr 20, 2021',
		year: '2021',
		sort: 20210420,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'DevOps',
	},
	{
		title: 'How to Host Static Sites for Free with an Automated Pipeline',
		url: 'https://www.sitepoint.com/how-to-host-static-sites-for-free-with-an-automated-pipeline/',
		date: 'Jul 28, 2020',
		year: '2020',
		sort: 20200728,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'Introduction to the Jamstack: Build Secure, High-Performance Sites',
		url: 'https://www.sitepoint.com/learn-jamstack/',
		date: 'Jul 20, 2020',
		year: '2020',
		sort: 20200720,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'How to Migrate from WordPress to a Static Site Generator',
		url: 'https://www.sitepoint.com/migrate-wordpress-static-site-generator/',
		date: 'Aug 6, 2020',
		year: '2020',
		sort: 20200806,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'How to Properly Organize Files in Your Codebase & Avoid Mayhem',
		url: 'https://www.sitepoint.com/organize-project-files/',
		date: 'Feb 20, 2020',
		year: '2020',
		sort: 20200220,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'Commit Changes to Your Codebase the Right Way',
		url: 'https://www.sitepoint.com/committing-changes-right-way/',
		date: 'Feb 10, 2020',
		year: '2020',
		sort: 20200210,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'Deep Work Tips That Will Dramatically Boost Your Productivity',
		url: 'https://www.sitepoint.com/deep-work-tips-that-will-dramatically-boost-your-productivity/',
		date: 'Apr 26, 2017',
		year: '2017',
		sort: 20170426,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'How to Prototype a Web App with Django and Vue.js',
		url: 'https://www.sitepoint.com/web-app-prototype-django-vue/',
		date: 'May 11, 2020',
		year: '2020',
		sort: 20200511,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
	{
		title: 'Understanding Docker, Containers and Safer Software Delivery',
		url: 'https://www.sitepoint.com/docker-containers-software-delivery/',
		date: 'Jul 29, 2016',
		year: '2016',
		sort: 20160729,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'DevOps',
	},
	{
		title: 'DevOps by Example: Tools, Pros and Cons of a DevOps Culture',
		url: 'https://www.sitepoint.com/devops-by-example-tools-pros-and-cons-of-a-devops-culture/',
		date: 'Sep 27, 2016',
		year: '2016',
		sort: 20160927,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'DevOps',
	},
	{
		title: 'Cloud Storage: Choosing Between Dropbox, Drive, S3 and Others',
		url: 'https://www.sitepoint.com/cloud-storage-for-you-and-your-business/',
		date: 'Oct 12, 2016',
		year: '2016',
		sort: 20161012,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'DevOps',
	},
	{
		title: 'How to Build an Image with the Dockerfile',
		url: 'https://www.sitepoint.com/how-to-build-an-image-with-the-dockerfile/',
		date: 'Nov 16, 2016',
		year: '2016',
		sort: 20161116,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'DevOps',
	},
	{
		title: 'Data Serialization Comparison: JSON, YAML, BSON, MessagePack',
		url: 'https://www.sitepoint.com/data-serialization-comparison-json-yaml-bson-messagepack/',
		date: 'Nov 8, 2016',
		year: '2016',
		sort: 20161108,
		venue: 'SitePoint',
		kind: 'Article',
		topic: 'Software Development',
	},
];

const featuredOrder = [
	'Full-Text Search and Phrase Search',
	'How to Debug and Fix Common Docker Issues',
	'Building and Analyzing Recommender Systems with the Surprise Library',
];

export const featuredPublications = publications
	.filter((p) => p.featured)
	.sort((a, b) => featuredOrder.indexOf(a.title) - featuredOrder.indexOf(b.title));

export const publicationsByDate = publications
	.map((p, index) => ({ p, index }))
	.sort((a, b) => b.p.sort - a.p.sort || a.index - b.index)
	.map(({ p }) => p);

export const beyond = [
	{
		title: 'Tango Chiang Mai',
		body: 'I organize the community and teach dance for free.',
		url: 'https://www.instagram.com/tangochangmai/',
		linkLabel: 'tangochangmai',
	},
	{
		title: 'Musician',
		body: 'I recorded an album, because the other half of my brain needed a turn.',
		url: 'https://luzdealba.bandcamp.com/',
		linkLabel: 'luzdealba.bandcamp.com',
	},
	{
		title: 'Biology roots',
		body: 'I studied biology before software, which is probably why I think in systems.',
	},
	{
		title: 'Four years of school',
		body: 'Between companies I went back to studying on my own terms: 80+ courses in computer science, STEM, and economics from Caltech, Brown, Yale, and others. It is also where English and Portuguese stopped being second languages.',
		url: CERTIFICATIONS_DOC_URL,
		linkLabel: 'the full list',
	},
	{
		title: 'Documentary',
		body: 'A short film followed the tango community in Chiang Mai.',
		url: 'https://www.youtube.com/watch?v=Bh_Nh3k3BWI',
		linkLabel: 'watch on YouTube',
	},
];

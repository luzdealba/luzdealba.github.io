import type { Translation } from './types.ts';

export const en: Translation = {
	meta: {
		home: {
			title: 'Emiliano Bazaes, Fractional CTO',
			description:
				'Emiliano Bazaes, fractional CTO and senior software engineer. Agentic loops, evals, and harness engineering, plus portfolio, projects, publications, and certificates.',
		},
		projects: {
			title: 'Projects, Emiliano Bazaes',
			description:
				'Projects by Emiliano Bazaes: ventures, systems, and technical writing across two decades of shipping software.',
		},
		certificates: {
			title: 'Certificates & Training, Emiliano Bazaes',
			description:
				'Certificates and training by Emiliano Bazaes: 80+ verified courses in AI agents, cloud architecture, data, computer science, and leadership.',
		},
		publications: {
			title: 'Selected Publications, Emiliano Bazaes',
			description:
				'Selected publications by Emiliano Bazaes: tutorials and articles on AI and machine learning, DevOps, and web development for SitePoint, DigitalOcean, and Compose.',
		},
		notes: {
			title: 'Notes, Emiliano Bazaes',
			description:
				'Notes by Emiliano Bazaes: an outage, a migration, a fine-tune that did not pay off, and a ranking that could not tell luck from skill, each with what he got wrong.',
		},
	},
	nav: {
		skipToContent: 'Skip to content',
		home: 'Home',
		projects: 'Projects',
		certificates: 'Certificates',
		certificatesShort: 'Certs',
		publications: 'Publications',
		publicationsShort: 'Pubs',
		notes: 'Notes',
		beyond: 'Beyond work',
		beyondShort: 'Beyond',
		resume: 'Résumé',
		languageLabel: 'Language',
	},
	localeNames: {
		en: 'English',
		es: 'Español',
		pt: 'Português',
	},
	footer: {
		heading: "Reach out, I'm happy to talk.",
		email: 'Email',
		resumePdf: 'Résumé (PDF)',
	},
	common: {
		visit: 'Visit',
		portraitAlt: 'Portrait of {name}',
		showMoreTechnologies: 'Show {n} more technologies',
	},
	profile: {
		greeting: "I'm Emiliano",
		role: 'Fractional CTO · AI Loops · QA',
		tagline: 'I own agentic loops with evals and harness engineering,',
		availability: 'Open to work · remote-first since 2006, across US and EU hours',
		location: 'Chiang Mai, Thailand (UTC+7)',
	},
	languages: {
		spanish: { name: 'Spanish', level: 'native' },
		english: { name: 'English', level: 'full professional' },
		portuguese: { name: 'Portuguese', level: 'full professional' },
		'bulgarian-serbian': { name: 'Bulgarian, Serbian', level: 'intermediate' },
		thai: { name: 'Thai', level: 'basic' },
	},
	stats: {
		schools: 'schools kept online',
		courses: 'courses & certificates',
		years: 'years shipping',
		cto: 'CTO leading teams',
	},
	practiceStack: [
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
	],
	home: {
		ledeRest:
			'ship high-availability infrastructure and self-running systems, and lead startup teams hands-on from sketch to paying customers.',
		watchIntro: '▶ Watch intro',
		downloadResume: 'Download résumé',
		email: 'Email',
		videoEyebrow: 'Meet me',
		videoHeading: 'Two minutes, in my own words.',
		videoTitle: 'Intro video',
		videoLabel: 'Watch the two-minute intro',
		projectsEyebrow: 'Selected projects',
		projectsHeading: "Work I'm proud of.",
		allProjects: 'All projects →',
		practiceEyebrow: 'How I work',
		practiceHeading: 'The QA part is not a checklist.',
		notesLink: 'Four things that went wrong, and what changed →',
		credentialsEyebrow: 'Credentials',
		credentialsHeading: '80+ certificates and counting.',
		seeAll: 'See all →',
		certificatesCount: '{count} certificates',
		publicationsEyebrow: 'Publications',
		publicationsHeading: 'Three that still get opened.',
		readOn: 'Read on {venue}',
		beyondEyebrow: 'Beyond work',
		beyondHeading: 'More than a commit history.',
	},
	practices: {
		evals: {
			title: 'Evals before opinions',
			body: 'I once spent weeks fine-tuning a model for a moderate gain, then watched a minor version bump erase it with five examples in the prompt. So model choices get measured now: paired A/B runs, LLM-as-a-judge rubrics, and a held-out set that stays boring on purpose.',
		},
		'second-family': {
			title: 'A second family of models',
			body: 'Plans and diffs go to a different vendor than the one that wrote them. Disagreement is the signal I want; my own judgement breaks the tie.',
		},
		tests: {
			title: 'Tests that outlive the demo',
			body: 'Property-based tests for the pure logic, Playwright for the flows a user actually walks, deterministic fixtures for anything an agent will re-run. A flaky test is a bug in the test.',
		},
		harnesses: {
			title: 'Harnesses that say no',
			body: 'The agents I run work inside guidance files that reward "I don\'t know", demand sources, and invite pushback on my own reasoning. When that guidance drifts, structural checks catch it before the drift spreads.',
		},
	},
	projectsPage: {
		eyebrow: 'Portfolio',
		heading: 'Projects',
		lede: '15+ years of shipping: ventures I founded or led, systems I engineered, and writing that explains the work.',
		docLink: 'The full write-up, project by project ({count})',
		filterLabel: 'Filter projects',
		all: 'All',
		empty: 'No projects in this category.',
	},
	projects: {
		daybook: {
			role: 'Creator & Maintainer',
			outcome:
				'Watching an agent run is like watching someone think out loud, and nothing tells you whether it is stuck or slow. Daybook sits beside 7 harnesses through shell hooks and plugins, turns stalled loops into one flagged queue instead of manual polling, and keeps cron activity next to the projects it belongs to. 18 ADRs and deterministic fixtures keep it testable.',
		},
		harnix: {
			role: 'Creator & Maintainer',
			outcome:
				'Repos are messy, and agents burn a whole session rediscovering stuff. Harnix runs 13 weighted checks across 6 categories, scores what a codebase is missing, and ranks the gaps before the agent starts guessing. Zero telemetry, 650+ downloads a month, and reports in markdown, HTML, and versioned JSON so agents and humans act on the same numbers.',
			linkLabels: ['github.com/anakotai/harnix', 'docs.harnix.dev'],
		},
		anakot: {
			role: 'Cofounder',
			outcome:
				'Thai manufacturers selling into the EU were losing contracts to paperwork they could not read. We automated compliance for CBAM, LkSG, CSDDD, and the EU forced-labor rules, priced it in three tiers from $400 to $2,000+ a month, and earned the Thai Board of Investment endorsement. I have since left the operating role, and I kept the software, open-sourced it, and still maintain it.',
			location: 'Chiang Mai, Thailand',
		},
		'edtech-connect': {
			role: 'Fractional CTO',
			outcome:
				'Higher ed had a hub problem: institutions and vendors in one directory, nobody owning the plumbing. I took it from database to deployment, led two developers, grew it to ~2k people and ~300 paying customers over five years, and the CEO closed a $250k seed with Newchip. I also moved us from AWS to Azure for $20k+ savings over two years, and wired Stripe, Algolia, and an early OpenAI workflow.',
			location: 'Sacramento, CA (remote)',
		},
		dalo: {
			role: 'Owner / CTO',
			outcome:
				'Language learners in Southeast Asia had subpar apps, if any. We built one that keeps working offline, and 600+ people have learned thousands of words on it. A team of six, a move from Firestore to SQLite and Azure Blob storage behind a single merged Functions API, checksum-verified lesson packs, and automated GDPR account-deletion cleanup from the userDelete trigger. No product-market fit: it is free.',
			location: 'Chiang Mai, Thailand',
		},
		schooly: {
			role: 'DevOps Engineer',
			outcome:
				'Half a thousand Israeli schools ran on one SaaS with recurring downtime and no ops team. I rebuilt the deployment for auto-scaling and high availability, and it held 100% measured uptime until I handed it off.',
			location: 'Caesarea, Israel (remote)',
		},
		sitepoint: {
			role: 'Author',
			outcome:
				'Seven years and 26 articles and books of deep-dive engineering writing that developers still come back to.',
			linkLabels: ['articles', 'books'],
		},
		odi: {
			role: 'Lead Developer',
			outcome:
				"Built the multilingual evaluation platform behind an Irish think tank: 166 assessment constructs across 58 knowledge bases, Stripe billing, and an Excel importer that turned the institute's spreadsheets into Django models.",
			location: 'Dublin, Ireland (remote)',
		},
		actionplannow: {
			role: 'Lead Developer',
			outcome:
				'A law firm sent action plans to clients by hand, so I built the task-assignment SaaS that replaced the spreadsheets: Twilio reminders, AWS S3, and 24 paying customers.',
			location: 'Austin, TX (remote)',
		},
		'7-espejos': {
			role: 'Director & Founder (sold)',
			outcome:
				'Founded and sold an Argentine software, web development, hosting, and Linux support company. Government agencies were clients, the team was four, and it is still operating.',
			location: 'Buenos Aires, Argentina',
		},
		sanke: {
			role: 'Fractional CTO',
			outcome: 'Ran web development, programming, and SEO for a British company, mostly e-commerce.',
			location: 'Wales, United Kingdom (remote)',
		},
		iris: {
			role: 'Co-Owner & Tech Lead',
			outcome:
				"Led web development and IT security for an Argentine firm serving Greenpeace and financial companies. We built one of the country's most popular property search engines, and it still runs today.",
			location: 'Buenos Aires, Argentina',
		},
		'algo-trading': {
			role: 'Researcher (NDA)',
			outcome:
				'Researched strategies for a trading firm under NDA: designed and parameterized the algos, then built the harness that could tell luck from skill. 140+ indicators across 16 timeframes on tick data, slippage and latency modeled, and a Bonferroni correction over 1.1M strategy combinations.',
		},
		'affiliate-backend': {
			role: 'Designer & Implementer',
			outcome:
				"Designed and built the back end that runs an ad network's campaigns, replacing a pile of manual steps.",
			linkLabel: 'DB schema',
		},
		telam: {
			role: 'Developer',
			outcome:
				'Built the database and interface for the Argentinian government news agency, so correspondence stopped being a pile of paper. Auditing, search, and reports.',
		},
		greenpeace: {
			role: 'Developer',
			outcome:
				'Built the intake DB that let volunteers keep Toxics Campaign reports from many sources in one place.',
		},
		buscador: {
			role: 'Developer',
			outcome:
				'Argentine buyers could not search across competing agencies, so we built a real estate search engine that put them in one place, with filters for city and region. It is still running.',
		},
		waston: {
			role: 'Developer',
			outcome:
				'Hooked a public financial-services site up to the in-company LAN, so people could check their own standing instead of phoning the branch.',
		},
		compose: {
			role: 'Guest Author',
			outcome: 'Wrote seven long-form PostgreSQL and Python pieces for the DBaaS company.',
			linkLabel: 'archived article',
		},
		digitalocean: {
			role: 'Guest Author',
			outcome: 'Wrote long-form tutorials about debugging and working with Docker effectively.',
			linkLabel: 'DigitalOcean tutorials',
		},
		'anakot-harnix': {
			role: 'Cofounder / Creator & Maintainer',
			outcome:
				'Thai manufacturers were losing EU contracts to paperwork they could not read, so we automated compliance for CBAM, LkSG, CSDDD, and the EU forced-labor rules, and earned the Thai Board of Investment endorsement. Harnix came out of the same itch: 13 weighted checks that score what a repo is missing before an agent starts guessing, now at 650+ downloads a month.',
			linkLabels: ['demo.anakotai.com', 'github.com/anakotai/harnix', 'docs.harnix.dev'],
		},
	},
	categories: {
		ventures: 'Ventures & Leadership',
		software: 'Software Development',
		writing: 'Technical Writing',
	},
	certificatesPage: {
		eyebrow: 'Continuous learning',
		heading: 'Certificates & Training',
		lede: '80+ verified courses across AI agents, cloud architecture, data and computer science, and leadership; from Anthropic and OpenAI to Stanford, Caltech, and UC Berkeley.',
		statCertificates: 'certificates',
		statDomains: 'domains',
		statInstitutions: 'institutions',
		completeList: 'The complete list (80+)',
		seeAllCertificates: 'See all {count} certificates',
	},
	certGroups: {
		'applied-ai': {
			title: 'Applied AI & Agents',
			blurb: 'Building, evaluating, and orchestrating agentic systems with frontier providers.',
		},
		'cloud-devops-architecture': {
			title: 'Cloud, DevOps & Architecture',
			blurb: 'Designing resilient Azure infrastructure, automated delivery, and high-availability systems.',
		},
		'data-math-cs': {
			title: 'Data, Math & Computer Science',
			blurb: 'Foundations from Rice, Stanford, Caltech, Duke, UC Berkeley, and more.',
		},
		'leadership-management': {
			title: 'Leadership & Management',
			blurb: 'Leading startup teams from sketch to paying customers, with decision quality and AI-era engineering leadership.',
		},
	},
	publicationsPage: {
		eyebrow: 'Writing',
		heading: 'Selected Publications',
		lede: 'Tutorials and articles for SitePoint, DigitalOcean, and Compose; from Docker and static sites to recommender systems and full-text search.',
		docLink: 'All of the pieces ({count})',
		filterLabel: 'Filter publications',
		all: 'All',
		empty: 'No publications in this topic.',
		read: 'Read',
	},
	topics: {
		'ai-ml': 'AI/ML',
		devops: 'DevOps',
		postgresql: 'PostgreSQL',
		'software-development': 'Software Development',
	},
	kinds: {
		tutorial: 'Tutorial',
		article: 'Article',
	},
	featuredPublications: {
		'recommender-systems': 'A walk through building and scoring recommender systems with Surprise.',
		'docker-debug': 'The DigitalOcean guide for the container that builds cleanly and then refuses to run.',
		'full-text-search': 'How to make PostgreSQL match phrases, not just a bag of words.',
	},
	notesPage: {
		eyebrow: 'Notes',
		heading: 'Four things that went wrong',
		lede: 'Every story about competence hides a decision. These keep the decision visible, and each one ends with the part I would do differently.',
		whatIGotWrong: 'What I got wrong:',
	},
	notes: {
		bill: {
			title: 'The bill that was a design signal',
			paragraphs: [
				'At EdTech Connect the AWS invoice was climbing faster than the product justified. I brought our CEO two things: the number, and Microsoft for Startups Azure credits, which made a real cost-benefit analysis possible instead of an argument about loyalty to a platform. We did the analysis together, then I staged the migration: the boring services first, the stateful ones once I understood what leaned on AWS-specific behavior, and a rollback path for every step. Over the next two years that was $20k+ we did not spend.',
				'I made the case on cost before I had a map of the dependencies. The plan survived because the analysis forced the conversation early, not because I had been careful. A rising bill is usually a design signal first, and a finance problem second.',
				'The follow-up is the habit: when the invoice starts telling a story, read it before you negotiate with it.',
			],
		},
		deployment: {
			title: 'The deployment that took us down',
			paragraphs: [
				'We were mid-redesign, tested on a beta provision, and ran a blue/green deployment. The site went down anyway. I worked overnight. The AWS logs led to a schema change I had made in production just before the deploy; it collided with the staged migrations. We had database backups, but the system could only roll back files, not restore the database to a point in time, so "roll back" was not a move I had. I repaired the migration by hand and the site came back up.',
				'I treated a production schema change as a small errand instead of part of the deployment. Same blast radius, none of the ceremony.',
				'The follow-up matters more than the fix: we implemented database rollback, so the next incident would have a floor.',
			],
		},
		'fine-tune': {
			title: 'The fine-tune that lost to a prompt',
			paragraphs: [
				'A couple of years ago I spent weeks fine-tuning a model and earned a moderate improvement for a bill that never quite stopped growing. Then GPT shipped a minor version bump, and a five well-chosen examples in the system prompt did the same job for a fraction of the cost.',
				'I optimized the model before I had bounded the problem. Fine-tuning was the interesting work, and it was also the expensive answer to a question that five examples could settle.',
				'Fine-tuning still earns its place when the task is narrow, the data is clean, and you need latency or cost that prompting cannot reach. Everywhere else the prompt is the cheaper experiment, so I run it first.',
			],
		},
		ranking: {
			title: 'The ranking that could not tell luck from skill',
			paragraphs: [
				'A trading research pipeline swept 1.1M parameter combinations across indicators and timeframes, then ranked them by how well they performed. At that many simultaneous tests, a 5% significance level produces roughly 57,000 false positives before a single strategy is real. The report answered "which is best" when the question that mattered was "which is distinguishable from noise".',
				'I treated a search result as a finding. The pipeline could rank anything; nothing in it could say whether the winner existed.',
				'The fix was to move the threshold out of my head and into the report: Bonferroni and Holm corrections, Harvey and Liu\'s haircut Sharpe ratio, and the corrected t-statistic printed in the header beside the results. The bar went from 2 to 5.47. Fewer strategies cleared it, which was the point.',
			],
		},
	},
	beyond: {
		tango: {
			title: 'Tango Chiang Mai',
			body: 'I organize the community and teach dance for free.',
			linkLabel: 'tangochangmai',
		},
		musician: {
			title: 'Musician',
			body: 'I recorded an album, because the other half of my brain needed a turn.',
			linkLabel: 'luzdealba.bandcamp.com',
		},
		biology: {
			title: 'Biology roots',
			body: 'I studied biology before software, which is probably why I think in systems.',
		},
		school: {
			title: 'Four years of school',
			body: 'Between companies I went back to studying on my own terms: 80+ courses in computer science, STEM, and economics from Caltech, Brown, Yale, and others. It is also where English and Portuguese stopped being second languages.',
			linkLabel: 'the full list',
		},
		documentary: {
			title: 'Documentary',
			body: 'A short film followed the tango community in Chiang Mai.',
			linkLabel: 'watch on YouTube',
		},
	},
	video: {
		title: 'Intro video',
		label: 'Watch the two-minute intro',
	},
};

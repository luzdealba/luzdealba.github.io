import type { BeyondId, CategoryId, CertGroupId, KindId, Locale, NoteId, PracticeId, ProjectId, PublicationTopicId, StatId, LanguageId } from './types.ts';

export const RESUME_PDF_URL = '/Emiliano-Bazaes-resume.pdf';
export const PROJECTS_DOC_URL = "https://docs.google.com/document/d/1RMQwA8YTadTe7DuLFe25bnoeI7xeigs_h2gHQKlmHyQ/edit";
export const PUBLICATIONS_DOC_URL = "https://docs.google.com/document/d/1US4yO85ER5_zoy3yLMBhDIy8XTP2Ay8uSH7WSWI5wpE/edit";
export const CERTIFICATES_DOC_URL = "https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit";
export const VIDEO_ID = "t4O3pI8V49w";

export const LOCALES: Locale[] = ['en', 'es', 'pt'];

/** Locales that get their own route tree under /[locale]/ (English is the unprefixed default). */
export const NON_DEFAULT_LOCALES: Exclude<Locale, 'en'>[] = ['es', 'pt'];

/** Invariant identity/contact data. Localized copy lives in en.ts / es.ts / pt.ts. */
export const profileIdentity = {
  name: "Emiliano Bazaes",
  email: "luzdealba@gmail.com",
  whatsapp: "https://wa.me/66902136742",
  linkedin: "https://www.linkedin.com/in/emilianche/",
  github: "https://github.com/luzdealba",
  instagram: "https://instagram.com/emilianche",
  photo: "/emiliano.webp",
};

export interface ProjectSharedBase {
  name: string;
  category: CategoryId;
  tech: string[];
  year?: string;
  url?: string;
  /** Invariant (domain) link label; editorial labels live in locale copy. */
  linkLabel?: string;
  links?: { label?: string; url: string }[];
  featured?: boolean;
}

export interface ProjectShared extends ProjectSharedBase {
  id: ProjectId;
}

/** Home-page spotlight card; carries locale copy under the synthetic 'anakot-harnix' id. */
export interface SpotlightShared extends ProjectSharedBase {
  id: 'anakot-harnix';
}

export const projects: ProjectShared[] = [
	{
		"id": "daybook",
		"name": "Daybook",
		"category": "ventures",
		"tech": [
			"Astro",
			"TypeScript",
			"React SSR",
			"Tailwind CSS",
			"Python",
			"agent harness integrations"
		],
		"year": "2026"
	},
	{
		"id": "harnix",
		"name": "Harnix",
		"category": "ventures",
		"tech": [
			"TypeScript",
			"Node.js",
			"pnpm",
			"Zod",
			"Vitest",
			"GitHub Actions",
			"context engineering"
		],
		"year": "2026",
		"featured": true,
		"links": [
			{
				"label": "github.com/anakotai/harnix",
				"url": "https://github.com/anakotai/harnix"
			},
			{
				"label": "docs.harnix.dev",
				"url": "https://docs.harnix.dev"
			}
		]
	},
	{
		"id": "anakot",
		"name": "Anakot",
		"category": "ventures",
		"tech": [
			"Astro",
			"GitHub Projects",
			"Harness engineering",
			"TypeScript",
			"Node.js"
		],
		"year": "2025–2026",
		"featured": true,
		"url": "https://demo.anakotai.com/",
		"linkLabel": "demo.anakotai.com"
	},
	{
		"id": "edtech-connect",
		"name": "EdTech Connect",
		"category": "ventures",
		"tech": [
			"Vue.js",
			"Vuetify",
			"Stripe",
			"Algolia",
			"Google Maps",
			"Python",
			"Django + DRF",
			"MySQL",
			"Azure",
			"AWS",
			"CrewAI",
			"Wappalyzer",
			"OpenAI API"
		],
		"year": "2020–2025",
		"featured": true,
		"url": "https://edtechconnect.com/",
		"linkLabel": "edtechconnect.com"
	},
	{
		"id": "dalo",
		"name": "Aksarapak (Dalo)",
		"category": "ventures",
		"tech": [
			"Flutter",
			"Dart",
			"Azure",
			"TypeScript",
			"Node.js",
			"SQLite",
			"Firestore",
			"Firebase Auth",
			"Astro",
			"GitHub Actions",
			"Playwright",
			"LLMs"
		],
		"year": "2022–2025",
		"featured": true,
		"url": "https://dalo.app/",
		"linkLabel": "dalo.app"
	},
	{
		"id": "schooly",
		"name": "Schooly.co.il",
		"category": "ventures",
		"tech": [
			"Rancher",
			"Kubernetes",
			"Docker",
			"Terraform",
			"AWS",
			"Nginx",
			"high availability"
		],
		"year": "2018",
		"featured": true,
		"url": "https://schooly.co.il/",
		"linkLabel": "schooly.co.il"
	},
	{
		"id": "sitepoint",
		"name": "SitePoint",
		"category": "writing",
		"tech": [
			"Docker",
			"DevOps",
			"Cloud computing",
			"Deep work",
			"Atom",
			"data serialization"
		],
		"year": "2016–2023",
		"featured": true,
		"url": "https://www.sitepoint.com/author/luzdealba/",
		"linkLabel": "sitepoint.com/author/luzdealba",
		"links": [
			{
				"url": "https://www.sitepoint.com/author/luzdealba/"
			},
			{
				"url": "https://www.sitepoint.com/premium/search/?q=lucero"
			}
		]
	},
	{
		"id": "odi",
		"name": "Organisation Development Tools Institute",
		"category": "ventures",
		"tech": [
			"Django",
			"PostgreSQL",
			"Allauth",
			"Stripe",
			"pandas"
		],
		"year": "2018–2021"
	},
	{
		"id": "actionplannow",
		"name": "ActionPlanNow",
		"category": "ventures",
		"tech": [
			"Django",
			"PostgreSQL",
			"Allauth",
			"Twilio"
		],
		"year": "2018–2021"
	},
	{
		"id": "7-espejos",
		"name": "7 Espejos",
		"category": "ventures",
		"tech": [
			"Linux",
			"Hosting"
		],
		"year": "2008–2014",
		"url": "http://7espejos.com"
	},
	{
		"id": "sanke",
		"name": "Sanke Solutions",
		"category": "ventures",
		"tech": [
			"PHP",
			"HTML",
			"CSS",
			"JS",
			"SEO"
		],
		"year": "2006–2008",
		"url": "https://www.sankesolutions.co.uk/"
	},
	{
		"id": "iris",
		"name": "IRIS on MIRROR",
		"category": "ventures",
		"tech": [
			"Web",
			"Security"
		],
		"year": "2005–2006"
	},
	{
		"id": "algo-trading",
		"name": "Algorithmic Trading R&D",
		"category": "software",
		"tech": [
			"Python",
			"pandas",
			"NumPy",
			"Matplotlib",
			"data modeling",
			"statistical analysis"
		],
		"year": "2016–2018"
	},
	{
		"id": "affiliate-backend",
		"name": "Affiliate Marketing System Backend",
		"category": "software",
		"tech": [
			"Linux",
			"Apache",
			"MySQL",
			"PHP"
		],
		"year": "2009–2010",
		"url": "https://drive.google.com/file/d/0BykIuP0J6kLHZlN4SzlmdENRc0E/view?resourcekey=0-9swYpFz42Cy0n6JJd7jJzA"
	},
	{
		"id": "telam",
		"name": "Télam Correspondence Database",
		"category": "software",
		"tech": [
			"Linux",
			"Apache",
			"MySQL",
			"PHP",
			"ACLs"
		],
		"year": "2006–2008"
	},
	{
		"id": "greenpeace",
		"name": "Greenpeace Argentina",
		"category": "software",
		"tech": [
			"Linux",
			"Apache",
			"MySQL",
			"PHP"
		],
		"year": "2005"
	},
	{
		"id": "buscador",
		"name": "BUSCADOR-PROP.com.ar",
		"category": "software",
		"tech": [
			"Linux",
			"Apache",
			"MySQL",
			"PHP"
		],
		"year": "2006",
		"url": "https://www.buscadorprop.com.ar/"
	},
	{
		"id": "waston",
		"name": "The Waston Saving Co. S.A.",
		"category": "software",
		"tech": [
			"Linux",
			"Apache",
			"MySQL",
			"PHP"
		],
		"year": "2005"
	},
	{
		"id": "compose",
		"name": "Compose.io",
		"category": "writing",
		"tech": [
			"PostgreSQL",
			"Python",
			"Full-text search"
		],
		"year": "2016–2017",
		"url": "https://web.archive.org/web/20230127172534/https://www.compose.com/articles/mastering-postgresql-tools-full-text-search-and-phrase-search/"
	},
	{
		"id": "digitalocean",
		"name": "DigitalOcean",
		"category": "writing",
		"tech": [
			"Docker",
			"Linux",
			"debugging"
		],
		"year": "2016",
		"url": "https://www.digitalocean.com/community/tutorials/how-to-debug-and-fix-common-docker-issues"
	}
];

export const projectOrder: ProjectId[] = [
	"daybook",
	"harnix",
	"anakot",
	"edtech-connect",
	"dalo",
	"schooly",
	"sitepoint",
	"compose",
	"digitalocean",
	"algo-trading",
	"buscador",
	"affiliate-backend",
	"7-espejos",
	"sanke",
	"odi",
	"actionplannow",
	"iris",
	"telam",
	"greenpeace",
	"waston"
];

/** Home-page spotlight card (Anakot + Harnix combined). Copy keyed by its id in locale modules. */
export const homeSpotlight: SpotlightShared = {
	"id": "anakot-harnix",
	"name": "Anakot · Harnix",
	"category": "ventures",
	"tech": [
		"Harness engineering",
		"TypeScript",
		"Node.js",
		"Zod",
		"Vitest",
		"GitHub Actions"
	],
	"year": "2025–2026",
	"links": [
		{
			"label": "demo.anakotai.com",
			"url": "https://demo.anakotai.com/"
		},
		{
			"label": "github.com/anakotai/harnix",
			"url": "https://github.com/anakotai/harnix"
		},
		{
			"label": "docs.harnix.dev",
			"url": "https://docs.harnix.dev"
		}
	]
};

export const homeOmit: ProjectId[] = ['harnix', 'anakot', 'dalo', 'sitepoint'];

export interface PublicationShared {
  id: string;
  title: string;
  url: string;
  year: string;
  /** YYYYMMDD sort key; day is 00 when the source gives only a month. */
  sort: number;
  venue: string;
  kind: KindId;
  topic: PublicationTopicId;
  featured?: boolean;
  homeTitle?: string;
}

export const publications: PublicationShared[] = [
	{
		"id": "building-a-customer-service-chatbot-with-gpt-a-step-by-step-guide",
		"title": "Building a Customer Service Chatbot with GPT: A Step-by-Step Guide",
		"url": "https://www.sitepoint.com/premium/books/building-a-customer-service-chatbot-with-gpt-3-a-step-by-step-guide/",
		"year": "2022",
		"sort": 20221201,
		"venue": "SitePoint",
		"kind": "tutorial",
		"topic": "ai-ml"
	},
	{
		"id": "building-and-analyzing-recommender-systems-with-the-surprise-library",
		"title": "Building and Analyzing Recommender Systems with the Surprise Library",
		"url": "https://www.sitepoint.com/premium/books/building-and-analyzing-recommender-systems-with-the-surprise-library/",
		"year": "2022",
		"sort": 20221220,
		"venue": "SitePoint",
		"kind": "tutorial",
		"topic": "ai-ml",
		"featured": true,
		"homeTitle": "Building and Analyzing Recommender Systems"
	},
	{
		"id": "three-approaches-to-spam-filtering",
		"title": "Three Approaches to Spam Filtering",
		"url": "https://www.sitepoint.com/premium/books/three-approaches-to-spam-filtering/",
		"year": "2021",
		"sort": 20211100,
		"venue": "SitePoint",
		"kind": "tutorial",
		"topic": "ai-ml"
	},
	{
		"id": "how-to-debug-and-fix-common-docker-issues",
		"title": "How to Debug and Fix Common Docker Issues",
		"url": "https://www.digitalocean.com/community/tutorials/how-to-debug-and-fix-common-docker-issues",
		"year": "2016",
		"sort": 20161021,
		"venue": "DigitalOcean",
		"kind": "tutorial",
		"topic": "devops",
		"featured": true
	},
	{
		"id": "predicting-time-series-data",
		"title": "Predicting Time Series Data",
		"url": "https://www.sitepoint.com/premium/books/predicting-time-series-data/",
		"year": "2021",
		"sort": 20210500,
		"venue": "SitePoint",
		"kind": "tutorial",
		"topic": "ai-ml"
	},
	{
		"id": "using-data-science-to-chart-a-pandemic",
		"title": "Using Data Science to Chart a Pandemic",
		"url": "https://www.sitepoint.com/premium/books/using-data-science-to-chart-a-pandemic/",
		"year": "2021",
		"sort": 20210500,
		"venue": "SitePoint",
		"kind": "tutorial",
		"topic": "ai-ml"
	},
	{
		"id": "how-to-set-up-a-reverse-nginx-proxy-on-alibaba-cloud",
		"title": "How to Set Up a Reverse NGINX Proxy on Alibaba Cloud",
		"url": "https://www.sitepoint.com/how-to-set-up-a-reverse-nginx-proxy-on-alibaba-cloud/",
		"year": "2018",
		"sort": 20180926,
		"venue": "SitePoint",
		"kind": "tutorial",
		"topic": "devops"
	},
	{
		"id": "full-text-search-and-phrase-search",
		"title": "Full-Text Search and Phrase Search",
		"url": "https://web.archive.org/web/20171107031702/https://compose.com/articles/mastering-postgresql-tools-full-text-search-and-phrase-search/",
		"year": "2017",
		"sort": 20170725,
		"venue": "Compose.io",
		"kind": "tutorial",
		"topic": "postgresql",
		"featured": true
	},
	{
		"id": "filters-and-foreign-data-wrappers",
		"title": "Filters and Foreign Data Wrappers",
		"url": "https://web.archive.org/web/20220118195332/https://compose.com/articles/mastering-postgresql-tools-filters-and-foreign-data-wrappers/",
		"year": "2017",
		"sort": 20170707,
		"venue": "Compose.io",
		"kind": "tutorial",
		"topic": "postgresql"
	},
	{
		"id": "faster-operations-with-the-jsonb-data-type",
		"title": "Faster Operations with the JSONB Data Type",
		"url": "https://web.archive.org/web/20230521160456/https://compose.com/articles/faster-operations-with-the-jsonb-data-type-in-postgresql/",
		"year": "2017",
		"sort": 20170320,
		"venue": "Compose.io",
		"kind": "tutorial",
		"topic": "postgresql"
	},
	{
		"id": "store-result-sets-with-materialized-views",
		"title": "Store Result Sets with Materialized Views",
		"url": "https://web.archive.org/web/20171016112718/https://compose.com/articles/store-result-sets-with-materialized-views-in-postgresql/",
		"year": "2017",
		"sort": 20170104,
		"venue": "Compose.io",
		"kind": "tutorial",
		"topic": "postgresql"
	},
	{
		"id": "building-ohlc-data-in-postgresql",
		"title": "Building OHLC Data",
		"url": "https://web.archive.org/web/20190723011900/https://compose.com/articles/building-ohlc-data-in-postgresql/",
		"year": "2016",
		"sort": 20161130,
		"venue": "Compose.io",
		"kind": "tutorial",
		"topic": "postgresql"
	},
	{
		"id": "formatted-sql-in-python-with-psycopg-s-mogrify",
		"title": "Formatted SQL in Python with Psycopg's Mogrify",
		"url": "https://web.archive.org/web/20190822221612/https://compose.com/articles/formatted-sql-in-python-with-psycopgs-mogrify/",
		"year": "2016",
		"sort": 20161010,
		"venue": "Compose.io",
		"kind": "tutorial",
		"topic": "postgresql"
	},
	{
		"id": "faster-performance-with-unlogged-tables",
		"title": "Faster Performance with Unlogged Tables",
		"url": "https://web.archive.org/web/20170724234315/https://compose.com/articles/faster-performance-with-unlogged-tables-in-postgresql/",
		"year": "2016",
		"sort": 20160912,
		"venue": "Compose.io",
		"kind": "tutorial",
		"topic": "postgresql"
	},
	{
		"id": "best-backend-as-a-service-baas",
		"title": "Best Backend as a Service (BaaS)",
		"url": "https://www.sitepoint.com/best-backend-as-a-service-baas-in-2023/",
		"year": "2023",
		"sort": 20230810,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "sorting-algorithms-explained",
		"title": "Sorting Algorithms Explained",
		"url": "https://www.sitepoint.com/best-sorting-algorithms/",
		"year": "2023",
		"sort": 20230413,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "what-s-the-difference-between-flutter-and-react-native",
		"title": "What's the Difference between Flutter and React Native?",
		"url": "https://www.sitepoint.com/flutter-vs-react-native/",
		"year": "2023",
		"sort": 20230323,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "the-most-effective-programming-languages-for-ethical-hacking",
		"title": "The Most Effective Programming Languages for Ethical Hacking",
		"url": "https://www.sitepoint.com/best-programming-language-for-hacking/",
		"year": "2022",
		"sort": 20221111,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "what-is-python-and-what-is-it-used-for",
		"title": "What Is Python and What Is It Used For?",
		"url": "https://www.sitepoint.com/what-is-python/",
		"year": "2022",
		"sort": 20221213,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "ai-ml"
	},
	{
		"id": "what-is-docker",
		"title": "What Is Docker?",
		"url": "https://www.sitepoint.com/what-is-docker/",
		"year": "2022",
		"sort": 20221209,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "devops"
	},
	{
		"id": "cypress-testing-a-guide-to-running-web-application-tests",
		"title": "Cypress Testing: A Guide to Running Web Application Tests",
		"url": "https://www.sitepoint.com/cypress-testing/",
		"year": "2022",
		"sort": 20220830,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "a-side-by-side-comparison-of-aws-google-cloud-and-azure",
		"title": "A Side-by-Side Comparison of AWS, Google Cloud and Azure",
		"url": "https://www.sitepoint.com/a-side-by-side-comparison-of-aws-google-cloud-and-azure/",
		"year": "2021",
		"sort": 20210420,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "devops"
	},
	{
		"id": "how-to-host-static-sites-for-free-with-an-automated-pipeline",
		"title": "How to Host Static Sites for Free with an Automated Pipeline",
		"url": "https://www.sitepoint.com/how-to-host-static-sites-for-free-with-an-automated-pipeline/",
		"year": "2020",
		"sort": 20200728,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "introduction-to-the-jamstack-build-secure-high-performance-sites",
		"title": "Intro to the Jamstack: Build Secure, High-Performance Sites",
		"url": "https://www.sitepoint.com/learn-jamstack/",
		"year": "2020",
		"sort": 20200720,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "how-to-migrate-from-wordpress-to-a-static-site-generator",
		"title": "How to Migrate from WordPress to a Static Site Generator",
		"url": "https://www.sitepoint.com/migrate-wordpress-static-site-generator/",
		"year": "2020",
		"sort": 20200806,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "how-to-properly-organize-files-in-your-codebase-avoid-mayhem",
		"title": "How to Properly Organize Files in Your Codebase & Avoid Mayhem",
		"url": "https://www.sitepoint.com/organize-project-files/",
		"year": "2020",
		"sort": 20200220,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "commit-changes-to-your-codebase-the-right-way",
		"title": "Commit Changes to Your Codebase the Right Way",
		"url": "https://www.sitepoint.com/committing-changes-right-way/",
		"year": "2020",
		"sort": 20200210,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "deep-work-tips-that-will-dramatically-boost-your-productivity",
		"title": "Deep Work Tips That Will Dramatically Boost Your Productivity",
		"url": "https://www.sitepoint.com/deep-work-tips-that-will-dramatically-boost-your-productivity/",
		"year": "2017",
		"sort": 20170426,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "how-to-prototype-a-web-app-with-django-and-vue-js",
		"title": "How to Prototype a Web App with Django and Vue.js",
		"url": "https://www.sitepoint.com/web-app-prototype-django-vue/",
		"year": "2020",
		"sort": 20200511,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	},
	{
		"id": "understanding-docker-containers-and-safer-software-delivery",
		"title": "Understanding Docker, Containers and Safer Software Delivery",
		"url": "https://www.sitepoint.com/docker-containers-software-delivery/",
		"year": "2016",
		"sort": 20160729,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "devops"
	},
	{
		"id": "devops-by-example-tools-pros-and-cons-of-a-devops-culture",
		"title": "DevOps by Example: Tools, Pros and Cons of a DevOps Culture",
		"url": "https://www.sitepoint.com/devops-by-example-tools-pros-and-cons-of-a-devops-culture/",
		"year": "2016",
		"sort": 20160927,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "devops"
	},
	{
		"id": "cloud-storage-choosing-between-dropbox-drive-s3-and-others",
		"title": "Cloud Storage: Choosing Between Dropbox, Drive, S3 and Others",
		"url": "https://www.sitepoint.com/cloud-storage-for-you-and-your-business/",
		"year": "2016",
		"sort": 20161012,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "devops"
	},
	{
		"id": "how-to-build-an-image-with-the-dockerfile",
		"title": "How to Build an Image with the Dockerfile",
		"url": "https://www.sitepoint.com/how-to-build-an-image-with-the-dockerfile/",
		"year": "2016",
		"sort": 20161116,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "devops"
	},
	{
		"id": "data-serialization-comparison-json-yaml-bson-messagepack",
		"title": "Data Serialization Comparison: JSON, YAML, BSON, MessagePack",
		"url": "https://www.sitepoint.com/data-serialization-comparison-json-yaml-bson-messagepack/",
		"year": "2016",
		"sort": 20161108,
		"venue": "SitePoint",
		"kind": "article",
		"topic": "software-development"
	}
];

export const featuredPublicationOrder: string[] = [
	"full-text-search-and-phrase-search",
	"how-to-debug-and-fix-common-docker-issues",
	"building-and-analyzing-recommender-systems-with-the-surprise-library"
];

export interface CertItemShared {
  name: string;
  provider: string;
  url?: string;
  runs?: { text: string; url?: string }[];
}

export interface CertGroupShared {
  id: CertGroupId;
  count: string;
  docAnchor: string;
  items: CertItemShared[];
}

export const certGroups: CertGroupShared[] = [
	{
		"id": "applied-ai",
		"count": "45",
		"docAnchor": "https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit?tab=t.0#heading=h.9xndo7jyuyge",
		"items": [
			{
				"name": "Apply AI at Work",
				"provider": "OpenAI",
				"url": "https://oaiacademy.credential.net/44285fef-e136-4766-8628-e85a531c63b4"
			},
			{
				"name": "Architect Production-Grade Multi-Agent AI Solutions in Azure",
				"provider": "Microsoft Learn",
				"url": "https://learn.microsoft.com/users/luzdealba/achievements/7jemrexz"
			},
			{
				"name": "Build with AI - OpenAI API",
				"provider": "OpenAI",
				"url": "https://oaiacademy.credential.net/e75e79f4-dd60-4fe5-b343-1f637729df30"
			},
			{
				"name": "Building Effective Agent-Human Teams",
				"provider": "Anthropic Academy",
				"url": "https://academy.claude.com/verify/d866460c9e602981ea33968767627d54"
			},
			{
				"name": "Evaluating AI Agents",
				"provider": "Arize AI · DeepLearning.AI",
				"url": "https://learn.deeplearning.ai/accomplishments/a16e90eb-b395-41c3-b07c-b71ecc99051f"
			},
			{
				"name": "Intro to Subagents",
				"provider": "Anthropic Academy",
				"url": "https://verify.skilljar.com/c/pfasztqxqrgq"
			},
			{
				"name": "Learning from Data",
				"provider": "California Institute of Technology",
				"url": "https://verify.edx.org/cert/8a498f4c3dc74aff9cf03498a47c21f0"
			},
			{
				"name": "Machine Learning",
				"provider": "Stanford University",
				"url": "https://drive.google.com/file/d/0BykIuP0J6kLHQURsS2RVMDhFZEU/view?resourcekey=0-aMkKB5GeLra8d14nYHBEbg"
			},
			{
				"name": "Model Context Protocol: Advanced Topics",
				"provider": "Anthropic Academy",
				"url": "https://verify.skilljar.com/c/wvkacnsfzbef"
			},
			{
				"name": "Practical Multi-AI Agents and Advanced Use Cases",
				"provider": "CrewAI · DeepLearning.AI",
				"url": "https://learn.deeplearning.ai/accomplishments/500884f4-13db-4b49-b03a-cee33f757adc"
			}
		]
	},
	{
		"id": "cloud-devops-architecture",
		"count": "12",
		"docAnchor": "https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit?tab=t.0#heading=h.73fc4a59vvoy",
		"items": [
			{
				"name": "Automate your Workflow with GitHub Actions",
				"provider": "Microsoft Learn",
				"url": "https://learn.microsoft.com/users/luzdealba/achievements/uwtk8j3j"
			},
			{
				"name": "Azure Architect Design Prerequisites",
				"provider": "Microsoft",
				"url": "https://learn.microsoft.com/users/luzdealba/achievements/ADM2FXR7"
			},
			{
				"name": "Azure Architecture and Services",
				"provider": "Microsoft Learn",
				"url": "https://learn.microsoft.com/users/luzdealba/achievements/a2nwsg87"
			},
			{
				"name": "Azure Management and Governance",
				"provider": "Microsoft Learn",
				"url": "https://learn.microsoft.com/users/luzdealba/achievements/8xac9gjw"
			},
			{
				"name": "Design Business Continuity Solutions",
				"provider": "Microsoft",
				"url": "https://learn.microsoft.com/users/luzdealba/achievements/wq7cghan"
			},
			{
				"name": "Raft: A Consensus Algorithm for Replicated Logs",
				"provider": "Stanford University"
			}
		]
	},
	{
		"id": "data-math-cs",
		"count": "35",
		"docAnchor": "https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit?tab=t.0#heading=h.32pk68z304mh",
		"items": [
			{
				"name": "Complexity",
				"provider": "Santa Fe Institute",
				"url": "https://drive.google.com/file/d/0BykIuP0J6kLHS0VxV1RUOEpVSVE/view?resourcekey=0-T8gLpRkY_-jrZjrMoHrdxA"
			},
			{
				"name": "Computational Investing, Pt. I",
				"provider": "Georgia Institute of Technology",
				"url": "https://coursera.org/verify/LMHEFT47NX"
			},
			{
				"name": "Data Analysis and Statistical Inference",
				"provider": "Duke University",
				"url": "https://coursera.org/verify/4PNFN9682C"
			},
			{
				"name": "In-Memory Data Management",
				"provider": "Hasso-Plattner-Institut",
				"url": "https://drive.google.com/file/d/0BykIuP0J6kLHX05za1puMjRkTGM/view?resourcekey=0-zfixrn4IMPMDNSv2w5gaKQ"
			},
			{
				"name": "Interactive Programming in Python",
				"provider": "Rice University",
				"url": "https://coursera.org/verify/P6A3YSGBD9"
			},
			{
				"name": "Linear Algebra through Computer Science Applications",
				"provider": "Brown University",
				"url": "https://drive.google.com/file/d/0BykIuP0J6kLHRVBYdGU4b1BsaFE/view?resourcekey=0-5WUeByqN5s-JK1ihAvBESw"
			},
			{
				"name": "Modelling and Simulation using MATLAB",
				"provider": "Hochschule RheinMain",
				"url": "https://drive.google.com/file/d/0BykIuP0J6kLHVVgyN296Q0J4SGc/view?resourcekey=0-pxUKX6XjduBtMJ_wDNeWvQ"
			},
			{
				"name": "Parallel Programming Concepts",
				"provider": "Hasso-Plattner-Institut",
				"url": "https://drive.google.com/file/d/0BykIuP0J6kLHd3FwWHRybkRGbUk/view?resourcekey=0-xowmPxa8xpbmqdXQxNtJKg"
			},
			{
				"name": "Pattern Discovery in Data Mining",
				"provider": "University of Illinois at Urbana-Champaign",
				"url": "https://coursera.org/verify/GWG6S9FDEC"
			},
			{
				"name": "Software Debugging: Automating the Boring Tasks",
				"provider": "Udacity",
				"url": "https://drive.google.com/file/d/0BykIuP0J6kLHdzhnck1DQU43ZjA/view?resourcekey=0-Dpa7ISJKuqE7gUQ6KzCvdw"
			}
		]
	},
	{
		"id": "leadership-management",
		"count": "15",
		"docAnchor": "https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit?tab=t.0#heading=h.e2k28ibpb88l",
		"items": [
			{
				"name": "AI Leadership",
				"provider": "OpenAI",
				"url": "https://oaiacademy.credential.net/fb54c740-9e27-453c-b807-4125bc195207"
			},
			{
				"name": "Build an Early-Stage Startup",
				"provider": "Microsoft",
				"url": "https://learn.microsoft.com/users/luzdealba/achievements/wx5v3ezn"
			},
			{
				"name": "Creative Problem Solving",
				"provider": "University of Minnesota",
				"url": "https://coursera.org/verify/3PY2P38WRF"
			},
			{
				"name": "Decision Quality",
				"provider": "Strategic Decisions Group",
				"url": "https://drive.google.com/file/d/0BykIuP0J6kLHTmpGMnZob2h3clk/view?resourcekey=0-N2SsqyOTlL-Bd_LQNz4AaQ"
			},
			{
				"name": "HIPAA Privacy & Security",
				"provider": "MedPro Group",
				"url": "https://medprogroup-psrs.rievent.com/certificate/10315626-Vctmf.pdf"
			},
			{
				"name": "Inspiring Leadership through Emotional Intelligence",
				"provider": "CWRU",
				"url": "https://coursera.org/verify/ZWPYQPCFZ4"
			},
			{
				"name": "Negotiation and Conflict Resolution",
				"provider": "Macquarie Business School",
				"url": "https://drive.google.com/file/d/0BykIuP0J6kLHbkswT0ZxaEZOOEU/view?resourcekey=0-bmOtKTixTm44uVBJm4GZBw"
			},
			{
				"name": "SOC 2 Academy",
				"provider": "Scytale",
				"url": "https://academy.scytale.ai/certificates/vgtojom8fw"
			}
		]
	}
];
export const stats: { id: StatId; value: string }[] = [
	{
		"id": "schools",
		"value": "500+"
	},
	{
		"id": "courses",
		"value": "80+"
	},
	{
		"id": "years",
		"value": "15+"
	},
	{
		"id": "cto",
		"value": "3x"
	}
];

export const languages: { id: LanguageId }[] = [
	{
		"id": "spanish"
	},
	{
		"id": "english"
	},
	{
		"id": "portuguese"
	},
	{
		"id": "bulgarian-serbian"
	},
	{
		"id": "thai"
	}
];

export const practiceOrder: PracticeId[] = ['evals', 'second-family', 'tests', 'harnesses'];

export const beyondItems: { id: BeyondId; url?: string }[] = [
	{
		"id": "tango",
		"url": "https://www.instagram.com/tangochangmai/"
	},
	{
		"id": "musician",
		"url": "https://luzdealba.bandcamp.com/"
	},
	{
		"id": "biology"
	},
	{
		"id": "school",
		"url": "https://docs.google.com/document/d/1nSC5hrvoHY8MDT2mLuhidBZYBx6HPgY62gFsivW6JCQ/edit"
	},
	{
		"id": "documentary",
		"url": "https://www.youtube.com/watch?v=Bh_Nh3k3BWI"
	}
];

export const noteOrder: NoteId[] = ['bill', 'deployment', 'fine-tune', 'ranking'];

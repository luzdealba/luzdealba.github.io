import type { Translation } from './types.ts';

export const es: Translation = {
	meta: {
		home: {
			title: 'Emiliano Bazaes, CTO fraccional',
			description:
				'Emiliano Bazaes, CTO fraccional e ingeniero de software sénior. Bucles agénticos, evaluaciones e ingeniería de harnesses, además de portafolio, proyectos, publicaciones y certificados.',
		},
		projects: {
			title: 'Proyectos, Emiliano Bazaes',
			description:
				'Proyectos de Emiliano Bazaes: emprendimientos, sistemas y escritura técnica a lo largo de dos décadas creando software.',
		},
		certificates: {
			title: 'Certificados y formación, Emiliano Bazaes',
			description:
				'Certificados y formación de Emiliano Bazaes: más de 80 cursos verificados en agentes de IA, arquitectura cloud, datos, informática y liderazgo.',
		},
		publications: {
			title: 'Publicaciones destacadas, Emiliano Bazaes',
			description:
				'Publicaciones destacadas de Emiliano Bazaes: tutoriales y artículos sobre IA y aprendizaje automático, DevOps y desarrollo web para SitePoint, DigitalOcean y Compose.',
		},
		notes: {
			title: 'Notas, Emiliano Bazaes',
			description:
				'Notas de Emiliano Bazaes: una caída del servicio, una migración, un fine-tuning que no rindió y un ranking que no distinguía la suerte de la habilidad, cada una con lo que salió mal.',
		},
	},
	nav: {
		skipToContent: 'Saltar al contenido',
		home: 'Inicio',
		projects: 'Proyectos',
		certificates: 'Certificados',
		certificatesShort: 'Certif.',
		publications: 'Publicaciones',
		publicationsShort: 'Publ.',
		notes: 'Notas',
		beyond: 'Más allá del trabajo',
		beyondShort: 'Más allá',
		resume: 'Currículum',
		languageLabel: 'Idioma',
	},
	localeNames: {
		en: 'English',
		es: 'Español',
		pt: 'Português',
	},
	footer: {
		heading: 'Escríbeme, me encanta conversar.',
		email: 'Correo',
		resumePdf: 'Currículum (PDF)',
	},
	common: {
		visit: 'Visitar',
		portraitAlt: 'Retrato de {name}',
		showMoreTechnologies: 'Mostrar {n} tecnologías más',
	},
	profile: {
		greeting: 'Soy Emiliano',
		role: 'CTO fraccional · Bucles de IA · QA',
		tagline: 'Dirijo bucles agénticos con evaluaciones e ingeniería de harnesses,',
		availability: 'Abierto a trabajar · remoto desde 2006, en horarios de EE. UU. y Europa',
		location: 'Chiang Mai, Tailandia (UTC+7)',
	},
	languages: {
		spanish: { name: 'Español', level: 'nativo' },
		english: { name: 'Inglés', level: 'profesional completo' },
		portuguese: { name: 'Portugués', level: 'profesional completo' },
		'bulgarian-serbian': { name: 'Búlgaro y serbio', level: 'intermedio' },
		thai: { name: 'Tailandés', level: 'básico' },
	},
	stats: {
		schools: 'escuelas conectadas',
		courses: 'cursos y certificados',
		years: 'años lanzando producto',
		cto: 'CTO liderando equipos',
	},
	practiceStack: [
		'Evaluaciones',
		'Pruebas A/B',
		'LLM como juez',
		'Pruebas basadas en propiedades',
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
			'entrego infraestructura de alta disponibilidad y sistemas que funcionan solos, y lidero equipos de startups de cerca desde el boceto hasta los clientes que pagan.',
		watchIntro: '▶ Ver la presentación',
		downloadResume: 'Descargar currículum',
		email: 'Correo',
		videoEyebrow: 'Conóceme',
		videoHeading: 'Dos minutos, con mis propias palabras.',
		videoTitle: 'Video de presentación',
		videoLabel: 'Ver la presentación de dos minutos',
		projectsEyebrow: 'Proyectos destacados',
		projectsHeading: 'Trabajo del que estoy orgulloso.',
		allProjects: 'Todos los proyectos →',
		practiceEyebrow: 'Cómo trabajo',
		practiceHeading: 'La parte de QA no es una lista de verificación.',
		notesLink: 'Cuatro cosas que salieron mal y qué cambió →',
		credentialsEyebrow: 'Credenciales',
		credentialsHeading: 'Más de 80 certificados y contando.',
		seeAll: 'Ver todo →',
		certificatesCount: '{count} certificados',
		publicationsEyebrow: 'Publicaciones',
		publicationsHeading: 'Tres que todavía se abren.',
		readOn: 'Leer en {venue}',
		beyondEyebrow: 'Más allá del trabajo',
		beyondHeading: 'Más que un historial de commits.',
	},
	practices: {
		evals: {
			title: 'Evaluaciones antes que opiniones',
			body: 'Pasé semanas afinando un modelo para lograr una mejora moderada y luego vi cómo un cambio menor de versión la borraba con cinco ejemplos en el prompt. Por eso ahora las elecciones de modelo se miden: ejecuciones A/B pareadas, rúbricas con LLM como juez y un conjunto reservado que se mantiene aburrido a propósito.',
		},
		'second-family': {
			title: 'Una segunda familia de modelos',
			body: 'Los planes y los diffs van a un proveedor distinto del que los escribió. El desacuerdo es la señal que busco; mi propio criterio desempata.',
		},
		tests: {
			title: 'Pruebas que sobreviven a la demo',
			body: 'Pruebas basadas en propiedades para la lógica pura, Playwright para los flujos que una persona usuaria realmente recorre, fixtures deterministas para todo lo que un agente va a volver a ejecutar. Una prueba inestable es un error en la propia prueba.',
		},
		harnesses: {
			title: 'Harnesses que saben decir que no',
			body: 'Los agentes que ejecuto trabajan dentro de archivos de guía que premian decir «no lo sé», exigen fuentes e invitan a cuestionar mi propio razonamiento. Cuando esa guía se desvía, los controles estructurales lo detectan antes de que la desviación se extienda.',
		},
	},
	projectsPage: {
		eyebrow: 'Portafolio',
		heading: 'Proyectos',
		lede: 'Más de 15 años lanzando producto: emprendimientos que fundé o lideré, sistemas que diseñé y escritura que explica el trabajo.',
		docLink: 'El texto completo, proyecto por proyecto ({count})',
		filterLabel: 'Filtrar proyectos',
		all: 'Todos',
		empty: 'No hay proyectos en esta categoría.',
	},
	projects: {
		daybook: {
			role: 'Creador y mantenedor',
			outcome:
				'Ver funcionar a un agente es como ver a alguien pensar en voz alta, y nada te dice si está atascado o simplemente lento. Daybook acompaña a 7 harnesses mediante hooks de shell y plugins, convierte los bucles estancados en una sola cola marcada en lugar de supervisión manual, y mantiene la actividad de cron junto a los proyectos a los que pertenece. 18 ADR y fixtures deterministas lo mantienen testeable.',
		},
		harnix: {
			role: 'Creador y mantenedor',
			outcome:
				'Los repositorios son un desastre y los agentes queman una sesión entera redescubriendo cosas. Harnix ejecuta 13 controles ponderados en 6 categorías, puntúa lo que le falta a un codebase y ordena las brechas antes de que el agente empiece a adivinar. Cero telemetría, más de 650 descargas al mes e informes en markdown, HTML y JSON versionado para que agentes y personas actúen sobre los mismos números.',
			linkLabels: ['github.com/anakotai/harnix', 'docs.harnix.dev'],
		},
		anakot: {
			role: 'Cofundador',
			outcome:
				'Los fabricantes tailandeses que venden a la UE perdían contratos por papeleo que no podían leer. Automatizamos el cumplimiento de CBAM, LkSG, CSDDD y las normas europeas contra el trabajo forzado, lo cotizamos en tres niveles de $400 a más de $2.000 al mes y obtuvimos el respaldo de la Junta de Inversiones de Tailandia. Desde entonces dejé el rol operativo: conservé el software, lo publiqué como open source y sigo manteniéndolo.',
			location: 'Chiang Mai, Tailandia',
		},
		'edtech-connect': {
			role: 'CTO fraccional',
			outcome:
				'La educación superior tenía un problema de centralización: instituciones y proveedores en un solo directorio, nadie a cargo de la fontanería. Lo llevé de la base de datos al despliegue, lideré a dos desarrolladores y lo hice crecer hasta unas 2.000 personas y unos 300 clientes pagos en cinco años; el CEO cerró una ronda semilla de $250k con Newchip. También nos mudamos de AWS a Azure con un ahorro de más de $20k en dos años y conecté Stripe, Algolia y un flujo temprano con OpenAI.',
			location: 'Sacramento, CA (remoto)',
		},
		dalo: {
			role: 'Propietario / CTO',
			outcome:
				'Quienes aprenden idiomas en el Sudeste Asiático tenían aplicaciones mediocres, si es que tenían alguna. Creamos una que sigue funcionando sin conexión y más de 600 personas han aprendido miles de palabras con ella. Un equipo de seis, una migración de Firestore a SQLite y Azure Blob Storage detrás de una única API de Functions fusionada, paquetes de lecciones verificados por checksum y la limpieza automatizada de cuentas del GDPR desde el disparador userDelete. Sin product-market fit: es gratuita.',
			location: 'Chiang Mai, Tailandia',
		},
		schooly: {
			role: 'Ingeniero DevOps',
			outcome:
				'Medio millar de escuelas israelíes funcionaba sobre un único SaaS con interrupciones recurrentes y sin equipo de operaciones. Reconstruí el despliegue para escalado automático y alta disponibilidad, y mantuvo un 100 % de tiempo de actividad medido hasta que lo entregué.',
			location: 'Cesarea, Israel (remoto)',
		},
		sitepoint: {
			role: 'Autor',
			outcome:
				'Siete años y 26 artículos y libros de escritura de ingeniería en profundidad a los que las personas desarrolladoras siguen volviendo.',
			linkLabels: ['artículos', 'libros'],
		},
		odi: {
			role: 'Desarrollador líder',
			outcome:
				'Construí la plataforma multilingüe de evaluación de un think tank irlandés: 166 constructos de evaluación en 58 bases de conocimiento, facturación con Stripe y un importador de Excel que convirtió las planillas del instituto en modelos de Django.',
			location: 'Dublín, Irlanda (remoto)',
		},
		actionplannow: {
			role: 'Desarrollador líder',
			outcome:
				'Un estudio jurídico enviaba planes de acción a sus clientes a mano, así que construí el SaaS de asignación de tareas que reemplazó las planillas: recordatorios con Twilio, AWS S3 y 24 clientes pagos.',
			location: 'Austin, TX (remoto)',
		},
		'7-espejos': {
			role: 'Director y fundador (empresa vendida)',
			outcome:
				'Fundé y vendí una empresa argentina de software, desarrollo web, hosting y soporte Linux. Los clientes eran organismos gubernamentales, el equipo era de cuatro y sigue operando.',
			location: 'Buenos Aires, Argentina',
		},
		sanke: {
			role: 'CTO fraccional',
			outcome:
				'Dirigí el desarrollo web, la programación y el SEO de una empresa británica, principalmente de comercio electrónico.',
			location: 'Gales, Reino Unido (remoto)',
		},
		iris: {
			role: 'Copropietario y líder técnico',
			outcome:
				'Lideré el desarrollo web y la seguridad informática de una empresa argentina que atendía a Greenpeace y a empresas financieras. Creamos uno de los buscadores de propiedades más populares del país y sigue funcionando hoy.',
			location: 'Buenos Aires, Argentina',
		},
		'algo-trading': {
			role: 'Investigador (NDA)',
			outcome:
				'Investigué estrategias para una firma de trading bajo NDA: diseñé y parametrizé los algoritmos y luego construí el harness capaz de distinguir la suerte de la habilidad. Más de 140 indicadores en 16 marcos temporales sobre datos tick, con slippage y latencia modelados, y una corrección de Bonferroni sobre 1,1 millones de combinaciones de estrategias.',
		},
		'affiliate-backend': {
			role: 'Diseñador e implementador',
			outcome:
				'Diseñé y construí el backend que ejecuta las campañas de una red publicitaria, reemplazando una pila de pasos manuales.',
			linkLabel: 'Esquema de la BD',
		},
		telam: {
			role: 'Desarrollador',
			outcome:
				'Construí la base de datos y la interfaz para la agencia de noticias gubernamental argentina, para que la correspondencia dejara de ser una pila de papel. Auditoría, búsqueda e informes.',
		},
		greenpeace: {
			role: 'Desarrollador',
			outcome:
				'Construí la base de datos de ingreso que permitía a las personas voluntarias reunir en un solo lugar los informes de la Campaña de Tóxicos de muchas fuentes.',
		},
		buscador: {
			role: 'Desarrollador',
			outcome:
				'Las personas compradoras en Argentina no podían buscar entre agencias rivales, así que construimos un buscador inmobiliario que las reunía en un solo lugar, con filtros por ciudad y región. Sigue funcionando.',
		},
		waston: {
			role: 'Desarrollador',
			outcome:
				'Conecté un sitio público de servicios financieros con la LAN interna de la empresa, para que las personas pudieran consultar su propia situación en lugar de llamar a la sucursal.',
		},
		compose: {
			role: 'Autor invitado',
			outcome:
				'Escribí siete piezas extensas sobre PostgreSQL y Python para la empresa de DBaaS.',
			linkLabel: 'artículo archivado',
		},
		digitalocean: {
			role: 'Autor invitado',
			outcome:
				'Escribí tutoriales extensos sobre depuración y sobre trabajar con Docker de manera efectiva.',
			linkLabel: 'Tutoriales de DigitalOcean',
		},
		'anakot-harnix': {
			role: 'Cofundador / Creador y mantenedor',
			outcome:
				'Los fabricantes tailandeses perdían contratos europeos por papeleo que no podían leer, así que automatizamos el cumplimiento de CBAM, LkSG, CSDDD y las normas europeas contra el trabajo forzado, y obtuvimos el respaldo de la Junta de Inversiones de Tailandia. Harnix nació de la misma inquietud: 13 controles ponderados que puntúan lo que le falta a un repositorio antes de que un agente empiece a adivinar, hoy con más de 650 descargas al mes.',
			linkLabels: ['demo.anakotai.com', 'github.com/anakotai/harnix', 'docs.harnix.dev'],
		},
	},
	categories: {
		ventures: 'Emprendimientos y liderazgo',
		software: 'Desarrollo de software',
		writing: 'Escritura técnica',
	},
	certificatesPage: {
		eyebrow: 'Aprendizaje continuo',
		heading: 'Certificados y formación',
		lede: 'Más de 80 cursos verificados en agentes de IA, arquitectura cloud, datos e informática, y liderazgo; desde Anthropic y OpenAI hasta Stanford, Caltech y UC Berkeley.',
		statCertificates: 'certificados',
		statDomains: 'dominios',
		statInstitutions: 'instituciones',
		completeList: 'La lista completa (80+)',
		seeAllCertificates: 'Ver los {count} certificados',
	},
	certGroups: {
		'applied-ai': {
			title: 'IA aplicada y agentes',
			blurb: 'Construir, evaluar y orquestar sistemas agénticos con proveedores de frontera.',
		},
		'cloud-devops-architecture': {
			title: 'Cloud, DevOps y arquitectura',
			blurb: 'Diseñar infraestructura Azure resiliente, entrega automatizada y sistemas de alta disponibilidad.',
		},
		'data-math-cs': {
			title: 'Datos, matemáticas e informática',
			blurb: 'Fundamentos de Rice, Stanford, Caltech, Duke, UC Berkeley y más.',
		},
		'leadership-management': {
			title: 'Liderazgo y gestión',
			blurb: 'Liderar equipos de startup del boceto a clientes que pagan, con calidad de decisión y liderazgo de ingeniería en la era de la IA.',
		},
	},
	publicationsPage: {
		eyebrow: 'Escritura',
		heading: 'Publicaciones destacadas',
		lede: 'Tutoriales y artículos para SitePoint, DigitalOcean y Compose; desde Docker y sitios estáticos hasta sistemas de recomendación y búsqueda de texto completo.',
		docLink: 'Todas las piezas ({count})',
		filterLabel: 'Filtrar publicaciones',
		all: 'Todas',
		empty: 'No hay publicaciones en este tema.',
		read: 'Leer',
	},
	topics: {
		'ai-ml': 'IA/ML',
		devops: 'DevOps',
		postgresql: 'PostgreSQL',
		'software-development': 'Desarrollo de software',
	},
	kinds: {
		tutorial: 'Tutorial',
		article: 'Artículo',
	},
	featuredPublications: {
		'recommender-systems': 'Un recorrido por construir y puntuar sistemas de recomendación con Surprise.',
		'docker-debug': 'La guía de DigitalOcean para el contenedor que compila limpio y luego se niega a arrancar.',
		'full-text-search': 'Cómo hacer que PostgreSQL coincida con frases, no solo con una bolsa de palabras.',
	},
	notesPage: {
		eyebrow: 'Notas',
		heading: 'Cuatro cosas que salieron mal',
		lede: 'Toda historia de competencia esconde una decisión. Estas la mantienen visible, y cada una termina con la parte que haría diferente.',
		whatIGotWrong: 'Lo que hice mal:',
	},
	notes: {
		bill: {
			title: 'La factura que era una señal de diseño',
			paragraphs: [
				'En EdTech Connect, la factura de AWS crecía más rápido de lo que el producto justificaba. Llevé a nuestro CEO dos cosas: el número y los créditos Azure de Microsoft for Startups, que hicieron posible un análisis costo-beneficio real en lugar de una discusión sobre lealtad a una plataforma. Hicimos el análisis juntos y luego escaloné la migración: primero los servicios aburridos, los stateful cuando entendí qué dependía de comportamientos propios de AWS, y una ruta de rollback para cada paso. En los dos años siguientes fueron más de $20k que no gastamos.',
				'Presenté el caso por el costo antes de tener un mapa de las dependencias. El plan sobrevivió porque el análisis obligó a tener la conversación temprano, no porque hubiera sido cuidadoso. Una factura que sube suele ser primero una señal de diseño y recién después un problema financiero.',
				'El seguimiento es el hábito: cuando la factura empieza a contar una historia, léela antes de negociar con ella.',
			],
		},
		deployment: {
			title: 'El despliegue que nos dejó fuera de servicio',
			paragraphs: [
				'Estábamos a mitad de un rediseño, con pruebas en un aprovisionamiento beta, y ejecutamos un despliegue blue/green. El sitio se cayó igualmente. Trabajé toda la noche. Los registros de AWS condujeron a un cambio de esquema que había hecho en producción justo antes del despliegue; colisionó con las migraciones escalonadas. Teníamos copias de seguridad de la base de datos, pero el sistema solo podía revertir archivos, no restaurar la base a un punto en el tiempo, así que «revertir» no era una opción disponible. Reparé la migración a mano y el sitio volvió.',
				'Traté un cambio de esquema en producción como un mandado menor en lugar de parte del despliegue. El mismo radio de daño, ninguna de la ceremonia.',
				'El seguimiento importa más que el arreglo: implementamos rollback de base de datos, para que el próximo incidente tuviera un piso.',
			],
		},
		'fine-tune': {
			title: 'El fine-tuning que perdió contra un prompt',
			paragraphs: [
				'Hace un par de años pasé semanas haciendo fine-tuning de un modelo y obtuve una mejora moderada a cambio de una factura que nunca dejaba de crecer. Entonces GPT publicó un cambio menor de versión y cinco ejemplos bien elegidos en el system prompt hicieron el mismo trabajo por una fracción del costo.',
				'Optimicé el modelo antes de haber acotado el problema. El fine-tuning era el trabajo interesante, y también la respuesta cara a una pregunta que cinco ejemplos podían resolver.',
				'El fine-tuning todavía tiene su lugar cuando la tarea es acotada, los datos están limpios y necesitas una latencia o un costo que el prompting no alcanza. En todos los demás casos el prompt es el experimento más barato, así que lo ejecuto primero.',
			],
		},
		ranking: {
			title: 'El ranking que no distinguía la suerte de la habilidad',
			paragraphs: [
				'Un pipeline de investigación de trading barrió 1,1 millones de combinaciones de parámetros entre indicadores y marcos temporales y luego los ordenó según su desempeño. Con esa cantidad de pruebas simultáneas, un nivel de significancia del 5 % produce aproximadamente 57.000 falsos positivos antes de que una sola estrategia sea real. El informe respondía «cuál es la mejor» cuando la pregunta importante era «cuál se distingue del ruido».',
				'Traté un resultado de búsqueda como un hallazgo. El pipeline podía ordenar cualquier cosa; nada en él podía decir si la ganadora existía.',
				'El arreglo fue sacar el umbral de mi cabeza y ponerlo en el informe: correcciones de Bonferroni y Holm, el Sharpe ratio recortado de Harvey y Liu, y el estadístico t corregido impreso en el encabezado junto a los resultados. La vara pasó de 2 a 5,47. Menos estrategias la superaron, y ese era el punto.',
			],
		},
	},
	beyond: {
		tango: {
			title: 'Tango Chiang Mai',
			body: 'Organizo la comunidad y enseño a bailar gratis.',
			linkLabel: 'tangochangmai',
		},
		musician: {
			title: 'Músico',
			body: 'Grabé un álbum, porque la otra mitad de mi cerebro necesitaba su turno.',
			linkLabel: 'luzdealba.bandcamp.com',
		},
		biology: {
			title: 'Raíces en biología',
			body: 'Estudié biología antes que software, y probablemente por eso pienso en sistemas.',
		},
		school: {
			title: 'Cuatro años de estudio',
			body: 'Entre una empresa y otra volví a estudiar a mi manera: más de 80 cursos de informática, STEM y economía en Caltech, Brown, Yale y otras instituciones. También fue ahí donde el inglés y el portugués dejaron de ser segundas lenguas.',
			linkLabel: 'la lista completa',
		},
		documentary: {
			title: 'Documental',
			body: 'Un cortometraje siguió a la comunidad de tango en Chiang Mai.',
			linkLabel: 'ver en YouTube',
		},
	},
	video: {
		title: 'Video de presentación',
		label: 'Ver la presentación de dos minutos',
	},
};

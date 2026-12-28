import type { Translation } from './types.ts';

export const pt: Translation = {
	meta: {
		home: {
			title: 'Emiliano Bazaes, CTO fracionário',
			description:
				'Emiliano Bazaes, CTO fracionário e engenheiro de software sênior. Loops agênticos, evals e engenharia de harnesses, além de portfólio, projetos, publicações e certificados.',
		},
		projects: {
			title: 'Projetos, Emiliano Bazaes',
			description:
				'Projetos de Emiliano Bazaes: empreendimentos, sistemas e escrita técnica ao longo de duas décadas lançando software.',
		},
		certificates: {
			title: 'Certificados e formação, Emiliano Bazaes',
			description:
				'Certificados e formação de Emiliano Bazaes: mais de 80 cursos verificados em agentes de IA, arquitetura em nuvem, dados, ciência da computação e liderança.',
		},
		publications: {
			title: 'Publicações selecionadas, Emiliano Bazaes',
			description:
				'Publicações selecionadas de Emiliano Bazaes: tutoriais e artigos sobre IA e machine learning, DevOps e desenvolvimento web para SitePoint, DigitalOcean e Compose.',
		},
		notes: {
			title: 'Notas, Emiliano Bazaes',
			description:
				'Notas de Emiliano Bazaes: uma queda do serviço, uma migração, um fine-tuning que não valeu a pena e um ranking que não distinguia sorte de habilidade, cada uma com o que ele errou.',
		},
	},
	nav: {
		skipToContent: 'Pular para o conteúdo',
		home: 'Início',
		projects: 'Projetos',
		certificates: 'Certificados',
		certificatesShort: 'Certif.',
		publications: 'Publicações',
		publicationsShort: 'Public.',
		notes: 'Notas',
		beyond: 'Além do trabalho',
		beyondShort: 'Além',
		resume: 'Currículo',
		languageLabel: 'Idioma',
	},
	localeNames: {
		en: 'English',
		es: 'Español',
		pt: 'Português',
	},
	footer: {
		heading: 'Fale comigo, adoro conversar.',
		email: 'E-mail',
		resumePdf: 'Currículo (PDF)',
	},
	common: {
		visit: 'Visitar',
		portraitAlt: 'Retrato de {name}',
		showMoreTechnologies: 'Mostrar mais {n} tecnologias',
	},
	profile: {
		greeting: 'Sou o Emiliano',
		role: 'CTO fracionário · Loops de IA · QA',
		tagline: 'Conduzo loops agênticos com evals e engenharia de harnesses,',
		availability: 'Aberto a trabalho · remoto desde 2006, nos horários dos EUA e da Europa',
		location: 'Chiang Mai, Tailândia (UTC+7)',
	},
	languages: {
		spanish: { name: 'Espanhol', level: 'nativo' },
		english: { name: 'Inglês', level: 'profissional completo' },
		portuguese: { name: 'Português', level: 'profissional completo' },
		'bulgarian-serbian': { name: 'Búlgaro e sérvio', level: 'intermediário' },
		thai: { name: 'Tailandês', level: 'básico' },
	},
	stats: {
		schools: 'escolas mantidas online',
		courses: 'cursos e certificados',
		years: 'anos lançando produto',
		cto: 'como CTO liderando equipes',
	},
	practiceStack: [
		'Evals',
		'Testes A/B',
		'LLM como juiz',
		'Testes baseados em propriedades',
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
			'entrego infraestrutura de alta disponibilidade e sistemas que rodam sozinhos, e lidero equipes de startups com as mãos no código, do esboço aos clientes pagantes.',
		watchIntro: '▶ Assistir à intro',
		downloadResume: 'Baixar currículo',
		email: 'E-mail',
		videoEyebrow: 'Conheça-me',
		videoHeading: 'Dois minutos, nas minhas próprias palavras.',
		videoTitle: 'Vídeo de apresentação',
		videoLabel: 'Assistir à apresentação de dois minutos',
		projectsEyebrow: 'Projetos selecionados',
		projectsHeading: 'Trabalho do qual me orgulho.',
		allProjects: 'Todos os projetos →',
		practiceEyebrow: 'Como eu trabalho',
		practiceHeading: 'A parte de QA não é um checklist.',
		notesLink: 'Quatro coisas que deram errado e o que mudou →',
		credentialsEyebrow: 'Credenciais',
		credentialsHeading: 'Mais de 80 certificados e contando.',
		seeAll: 'Ver tudo →',
		certificatesCount: '{count} certificados',
		publicationsEyebrow: 'Publicações',
		publicationsHeading: 'Três que ainda são abertas.',
		readOn: 'Leia em {venue}',
		beyondEyebrow: 'Além do trabalho',
		beyondHeading: 'Mais do que um histórico de commits.',
	},
	practices: {
		evals: {
			title: 'Evals antes de opiniões',
			body: 'Passei semanas fazendo fine-tuning de um modelo para um ganho moderado e depois vi uma atualização menor de versão apagar tudo isso com cinco exemplos no prompt. Por isso hoje as escolhas de modelo são medidas: execuções A/B pareadas, rubricas de LLM como juiz e um conjunto de reserva que fica chato de propósito.',
		},
		'second-family': {
			title: 'Uma segunda família de modelos',
			body: 'Planos e diffs vão para um fornecedor diferente daquele que os escreveu. Discordância é o sinal que eu quero; meu próprio julgamento desempata.',
		},
		tests: {
			title: 'Testes que sobrevivem à demo',
			body: 'Testes baseados em propriedades para a lógica pura, Playwright para os fluxos que um usuário realmente percorre, fixtures determinísticas para qualquer coisa que um agente vai rodar de novo. Um teste flaky é um bug no próprio teste.',
		},
		harnesses: {
			title: 'Harnesses que dizem não',
			body: 'Os agentes que eu rodo trabalham dentro de arquivos de orientação que recompensam dizer "não sei", exigem fontes e convidam questionamento ao meu próprio raciocínio. Quando essa orientação deriva, verificações estruturais percebem antes que a deriva se espalhe.',
		},
	},
	projectsPage: {
		eyebrow: 'Portfólio',
		heading: 'Projetos',
		lede: 'Mais de 15 anos lançando produto: empresas que fundei ou liderei, sistemas que projetei e textos que explicam o trabalho.',
		docLink: 'O texto completo, projeto por projeto ({count})',
		filterLabel: 'Filtrar projetos',
		all: 'Todos',
		empty: 'Nenhum projeto nesta categoria.',
	},
	projects: {
		daybook: {
			role: 'Criador e mantenedor',
			outcome:
				'Ver um agente rodar é como ver alguém pensar em voz alta, e nada te diz se ele travou ou só está lento. O Daybook fica ao lado de 7 harnesses por hooks de shell e plugins, transforma loops parados em uma única fila sinalizada em vez de monitoramento manual e mantém a atividade de cron ao lado dos projetos a que ela pertence. 18 ADRs e fixtures determinísticas o mantêm testável.',
		},
		harnix: {
			role: 'Criador e mantenedor',
			outcome:
				'Repositórios são bagunçados, e agentes queimam uma sessão inteira redescobrindo coisas. O Harnix roda 13 verificações ponderadas em 6 categorias, pontua o que falta em uma base de código e ordena as lacunas antes que o agente comece a chutar. Zero telemetria, mais de 650 downloads por mês e relatórios em markdown, HTML e JSON versionado para agentes e pessoas agirem sobre os mesmos números.',
			linkLabels: ['github.com/anakotai/harnix', 'docs.harnix.dev'],
		},
		anakot: {
			role: 'Cofundador',
			outcome:
				'Fabricantes tailandeses vendendo para a UE perdiam contratos por burocracia que não conseguiam ler. Automatizamos a conformidade com CBAM, LkSG, CSDDD e as regras europeias contra trabalho forçado, precificamos em três níveis de $400 a mais de $2.000 por mês e conquistamos o endosso do Board of Investment da Tailândia. Desde então deixei a função operacional: mantive o software, tornei-o open source e continuo o mantendo.',
			location: 'Chiang Mai, Tailândia',
		},
		'edtech-connect': {
			role: 'CTO fracionário',
			outcome:
				'O ensino superior tinha um problema de hub: instituições e fornecedores em um só diretório, ninguém cuidando da tubulação. Levei o produto do banco de dados à implantação, liderei dois desenvolvedores e o fiz crescer para cerca de 2 mil pessoas e cerca de 300 clientes pagantes em cinco anos; o CEO fechou uma rodada seed de $250k com a Newchip. Também migramos da AWS para a Azure com economia de mais de $20k em dois anos e conectei Stripe, Algolia e um fluxo inicial com OpenAI.',
			location: 'Sacramento, CA (remoto)',
		},
		dalo: {
			role: 'Proprietário / CTO',
			outcome:
				'Quem aprende idiomas no Sudeste Asiático tinha apps medíocres, quando tinha algum. Construímos um que continua funcionando offline, e mais de 600 pessoas aprenderam milhares de palavras nele. Uma equipe de seis, uma migração de Firestore para SQLite e Azure Blob Storage atrás de uma única API de Functions mesclada, pacotes de lições verificados por checksum e a limpeza automatizada de contas do GDPR a partir do gatilho userDelete. Sem product-market fit: é gratuito.',
			location: 'Chiang Mai, Tailândia',
		},
		schooly: {
			role: 'Engenheiro DevOps',
			outcome:
				'Meia milhar de escolas israelenses rodavam em um único SaaS com quedas recorrentes e sem equipe de operações. Reconstruí a implantação para escalonamento automático e alta disponibilidade, e ela manteve 100% de uptime medido até eu entregar a operação.',
			location: 'Cesareia, Israel (remoto)',
		},
		sitepoint: {
			role: 'Autor',
			outcome:
				'Sete anos e 26 artigos e livros de escrita de engenharia aprofundada aos quais desenvolvedores ainda voltam.',
			linkLabels: ['artigos', 'livros'],
		},
		odi: {
			role: 'Desenvolvedor líder',
			outcome:
				'Construí a plataforma multilíngue de avaliação de um think tank irlandês: 166 construtos de avaliação em 58 bases de conhecimento, faturamento com Stripe e um importador de Excel que transformou as planilhas do instituto em modelos do Django.',
			location: 'Dublin, Irlanda (remoto)',
		},
		actionplannow: {
			role: 'Desenvolvedor líder',
			outcome:
				'Um escritório de advocacia enviava planos de ação aos clientes à mão, então construí o SaaS de atribuição de tarefas que substituiu as planilhas: lembretes com Twilio, AWS S3 e 24 clientes pagantes.',
			location: 'Austin, TX (remoto)',
		},
		'7-espejos': {
			role: 'Diretor e fundador (empresa vendida)',
			outcome:
				'Fundei e vendi uma empresa argentina de software, desenvolvimento web, hospedagem e suporte a Linux. Órgãos do governo eram clientes, a equipe era de quatro e ela ainda opera.',
			location: 'Buenos Aires, Argentina',
		},
		sanke: {
			role: 'CTO fracionário',
			outcome:
				'Comandei desenvolvimento web, programação e SEO para uma empresa britânica, principalmente de e-commerce.',
			location: 'País de Gales, Reino Unido (remoto)',
		},
		iris: {
			role: 'Coproprietário e líder técnico',
			outcome:
				'Liderei desenvolvimento web e segurança de TI para uma empresa argentina que atendia o Greenpeace e empresas financeiras. Construímos um dos mecanismos de busca de imóveis mais populares do país, e ele ainda roda hoje.',
			location: 'Buenos Aires, Argentina',
		},
		'algo-trading': {
			role: 'Pesquisador (NDA)',
			outcome:
				'Pesquisei estratégias para uma firma de trading sob NDA: projetei e parametrizei os algoritmos e depois construí o harness capaz de distinguir sorte de habilidade. Mais de 140 indicadores em 16 janelas temporais sobre dados tick, com slippage e latência modelados, e uma correção de Bonferroni sobre 1,1 milhão de combinações de estratégias.',
		},
		'affiliate-backend': {
			role: 'Designer e implementador',
			outcome:
				'Projetei e construí o back end que roda as campanhas de uma rede de anúncios, substituindo uma pilha de etapas manuais.',
			linkLabel: 'Esquema do BD',
		},
		telam: {
			role: 'Desenvolvedor',
			outcome:
				'Construí o banco de dados e a interface para a agência de notícias do governo argentino, para a correspondência deixar de ser uma pilha de papel. Auditoria, busca e relatórios.',
		},
		greenpeace: {
			role: 'Desenvolvedor',
			outcome:
				'Construí o banco de entrada que permitia aos voluntários manter em um só lugar relatórios da Campanha de Tóxicos de muitas fontes.',
		},
		buscador: {
			role: 'Desenvolvedor',
			outcome:
				'Compradores argentinos não conseguiam buscar entre agências concorrentes, então construímos um mecanismo de busca de imóveis que colocava tudo em um só lugar, com filtros por cidade e região. Ele ainda está no ar.',
		},
		waston: {
			role: 'Desenvolvedor',
			outcome:
				'Conectei um site público de serviços financeiros à LAN interna da empresa, para que as pessoas pudessem verificar sua própria situação em vez de ligar para a agência.',
		},
		compose: {
			role: 'Autor convidado',
			outcome: 'Escrevi sete peças longas sobre PostgreSQL e Python para a empresa de DBaaS.',
			linkLabel: 'artigo arquivado',
		},
		digitalocean: {
			role: 'Autor convidado',
			outcome: 'Escrevi tutoriais longos sobre depuração e sobre trabalhar com Docker de forma eficaz.',
			linkLabel: 'Tutoriais do DigitalOcean',
		},
		'anakot-harnix': {
			role: 'Cofundador / Criador e mantenedor',
			outcome:
				'Fabricantes tailandeses perdiam contratos com a UE por burocracia que não conseguiam ler, então automatizamos a conformidade com CBAM, LkSG, CSDDD e as regras europeias contra trabalho forçado, e conquistamos o endosso do Board of Investment da Tailândia. O Harnix nasceu da mesma coceira: 13 verificações ponderadas que pontuam o que falta em um repositório antes que um agente comece a chutar, hoje com mais de 650 downloads por mês.',
			linkLabels: ['demo.anakotai.com', 'github.com/anakotai/harnix', 'docs.harnix.dev'],
		},
	},
	categories: {
		ventures: 'Empreendimentos e liderança',
		software: 'Desenvolvimento de software',
		writing: 'Escrita técnica',
	},
	certificatesPage: {
		eyebrow: 'Aprendizado contínuo',
		heading: 'Certificados e formação',
		lede: 'Mais de 80 cursos verificados em agentes de IA, arquitetura em nuvem, dados e ciência da computação, e liderança; de Anthropic e OpenAI a Stanford, Caltech e UC Berkeley.',
		statCertificates: 'certificados',
		statDomains: 'domínios',
		statInstitutions: 'instituições',
		completeList: 'A lista completa (80+)',
		seeAllCertificates: 'Ver os {count} certificados',
	},
	certGroups: {
		'applied-ai': {
			title: 'IA aplicada e agentes',
			blurb: 'Construir, avaliar e orquestrar sistemas agênticos com fornecedores de fronteira.',
		},
		'cloud-devops-architecture': {
			title: 'Cloud, DevOps e arquitetura',
			blurb: 'Projetar infraestrutura Azure resiliente, entrega automatizada e sistemas de alta disponibilidade.',
		},
		'data-math-cs': {
			title: 'Dados, matemática e ciência da computação',
			blurb: 'Fundamentos de Rice, Stanford, Caltech, Duke, UC Berkeley e mais.',
		},
		'leadership-management': {
			title: 'Liderança e gestão',
			blurb: 'Liderar equipes de startup do esboço a clientes pagantes, com qualidade de decisão e liderança de engenharia na era da IA.',
		},
	},
	publicationsPage: {
		eyebrow: 'Escrita',
		heading: 'Publicações selecionadas',
		lede: 'Tutoriais e artigos para SitePoint, DigitalOcean e Compose; de Docker e sites estáticos a sistemas de recomendação e busca em texto completo.',
		docLink: 'Todas as peças ({count})',
		filterLabel: 'Filtrar publicações',
		all: 'Todas',
		empty: 'Nenhuma publicação neste tópico.',
		read: 'Leia',
	},
	topics: {
		'ai-ml': 'IA/ML',
		devops: 'DevOps',
		postgresql: 'PostgreSQL',
		'software-development': 'Desenvolvimento de software',
	},
	kinds: {
		tutorial: 'Tutorial',
		article: 'Artigo',
	},
	featuredPublications: {
		'recommender-systems': 'Um passeio pela construção e pontuação de sistemas de recomendação com o Surprise.',
		'docker-debug': 'O guia da DigitalOcean para o contêiner que compila limpo e depois se recusa a rodar.',
		'full-text-search': 'Como fazer o PostgreSQL casar frases, não apenas um saco de palavras.',
	},
	notesPage: {
		eyebrow: 'Notas',
		heading: 'Quatro coisas que deram errado',
		lede: 'Toda história de competência esconde uma decisão. Estas a mantêm visível, e cada uma termina com a parte que eu faria diferente.',
		whatIGotWrong: 'O que eu errei:',
	},
	notes: {
		bill: {
			title: 'A fatura que era um sinal de design',
			paragraphs: [
				'Na EdTech Connect, a fatura da AWS crescia mais rápido do que o produto justificava. Levei ao nosso CEO duas coisas: o número e os créditos do Microsoft for Startups para Azure, que tornaram possível uma análise real de custo-benefício em vez de uma discussão sobre lealdade a uma plataforma. Fizemos a análise juntos e então escalei a migração: primeiro os serviços chatos, depois os com estado quando entendi o que dependia de comportamentos específicos da AWS, e um caminho de rollback para cada etapa. Nos dois anos seguintes, foram mais de $20k que não gastamos.',
				'Fiz o argumento pelo custo antes de ter um mapa das dependências. O plano sobreviveu porque a análise forçou a conversa cedo, não porque eu tivesse sido cuidadoso. Uma fatura crescente geralmente é primeiro um sinal de design e só depois um problema financeiro.',
				'O acompanhamento é o hábito: quando a fatura começa a contar uma história, leia-a antes de negociar com ela.',
			],
		},
		deployment: {
			title: 'O deploy que nos derrubou',
			paragraphs: [
				'Estávamos no meio de um redesign, testando em um provisionamento beta, e rodamos um deploy blue/green. O site caiu mesmo assim. Trabalhei a noite toda. Os logs da AWS levaram a uma mudança de esquema que eu tinha feito em produção pouco antes do deploy; ela colidiu com as migrações escalonadas. Tínhamos backups do banco de dados, mas o sistema só conseguia reverter arquivos, não restaurar o banco para um ponto no tempo, então "reverter" não era uma jogada que eu tinha. Reparei a migração à mão e o site voltou.',
				'Tratei uma mudança de esquema em produção como um recadinho em vez de parte do deploy. O mesmo raio de dano, nenhuma cerimônia.',
				'O acompanhamento importa mais que o conserto: implementamos rollback de banco de dados, para que o próximo incidente tivesse um piso.',
			],
		},
		'fine-tune': {
			title: 'O fine-tuning que perdeu para um prompt',
			paragraphs: [
				'Alguns anos atrás passei semanas fazendo fine-tuning de um modelo e obtive uma melhora moderada por uma fatura que nunca parava de crescer. Então o GPT lançou uma atualização menor de versão, e cinco exemplos bem escolhidos no prompt do sistema fizeram o mesmo trabalho por uma fração do custo.',
				'Otimizei o modelo antes de ter delimitado o problema. Fine-tuning era o trabalho interessante, e também a resposta cara para uma pergunta que cinco exemplos podiam resolver.',
				'Fine-tuning ainda tem seu lugar quando a tarefa é estreita, os dados estão limpos e você precisa de latência ou custo que o prompting não alcança. Em todos os outros lugares o prompt é o experimento mais barato, então eu o rodo primeiro.',
			],
		},
		ranking: {
			title: 'O ranking que não distinguia sorte de habilidade',
			paragraphs: [
				'Um pipeline de pesquisa de trading varreu 1,1 milhão de combinações de parâmetros entre indicadores e janelas temporais e depois ordenou-as pelo desempenho. Com esse volume de testes simultâneos, um nível de significância de 5% produz cerca de 57 mil falsos positivos antes que uma única estratégia seja real. O relatório respondia "qual é a melhor" quando a pergunta que importava era "qual é distinguível do ruído".',
				'Tratei um resultado de busca como uma descoberta. O pipeline podia ordenar qualquer coisa; nada nele podia dizer se a vencedora existia.',
				'O conserto foi tirar o limiar da minha cabeça e colocá-lo no relatório: correções de Bonferroni e Holm, o Sharpe ratio com haircut de Harvey e Liu, e a estatística t corrigida impressa no cabeçalho ao lado dos resultados. A barra foi de 2 para 5,47. Menos estratégias a passaram, e esse era o ponto.',
			],
		},
	},
	beyond: {
		tango: {
			title: 'Tango Chiang Mai',
			body: 'Organizo a comunidade e ensino dança de graça.',
			linkLabel: 'tangochangmai',
		},
		musician: {
			title: 'Músico',
			body: 'Gravei um álbum, porque a outra metade do meu cérebro precisava da sua vez.',
			linkLabel: 'luzdealba.bandcamp.com',
		},
		biology: {
			title: 'Raízes na biologia',
			body: 'Estudei biologia antes de software, e provavelmente é por isso que penso em sistemas.',
		},
		school: {
			title: 'Quatro anos de estudo',
			body: 'Entre uma empresa e outra voltei a estudar nos meus próprios termos: mais de 80 cursos em ciência da computação, STEM e economia em Caltech, Brown, Yale e outras instituições. Foi também aí que o inglês e o português deixaram de ser segundas línguas.',
			linkLabel: 'a lista completa',
		},
		documentary: {
			title: 'Documentário',
			body: 'Um curta acompanhou a comunidade de tango em Chiang Mai.',
			linkLabel: 'assistir no YouTube',
		},
	},
	video: {
		title: 'Vídeo de apresentação',
		label: 'Assistir à apresentação de dois minutos',
	},
};

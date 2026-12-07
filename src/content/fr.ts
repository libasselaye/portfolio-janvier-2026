import type { Content } from "./types";

export const contentFr: Content = {
  lang: "fr",
  seo: {
    title: "Mame Libasse Mboup | Data Scientist & ML Engineer",
    description:
      "Mame Libasse Mboup, data scientist chez BPCE-SI à Aix-en-Provence. Parcours, projets et compétences en analyse de données, développement web et IA.",
  },
  nav: [
    {
      id: "hero",
      label: "Accueil",
    },
    {
      id: "about",
      label: "À propos",
    },
    {
      id: "experience",
      label: "Expériences",
    },
    {
      id: "curriculum",
      label: "Formation",
    },
    {
      id: "expertise",
      label: "Expertise",
    },
    {
      id: "projects",
      label: "Projets",
    },
    {
      id: "contact",
      label: "Contact",
    },
    {
      id: "assistant",
      label: "LibasseAI",
    },
  ],
  identity: {
    name: "Mame Libasse Mboup",
    role: "Ingénieur data & IA appliquée",
    company: "BPCE-SI (Groupe BPCE)",
    location: "Région PACA, France",
    email: "libasselaye01@gmail.com",
    phone: "+33 6 51 98 36 14",
  },
  hero: {
    headline:
      "Chez BPCE-SI, à Aix-en-Provence, je travaille sur la plateforme data du Groupe avec GCP, BigQuery et dbt, et je conçois des rapports Power BI.\n\nJe participe aussi à des projets d’IA appliquée aux métiers bancaires dans un contexte international. En parallèle, je développe mes propres applications web et assistants IA.",
    subheadline: "",
    ctaProjects: "Voir mes projets",
    ctaCv: "Consulter mon CV",
    assistantCta: "Essayez LibasseAI",
    scrollHint: "Voir mon parcours",
    cvUrl: "CV_Mame_Libasse_Mboup.pdf",
    status: "Ouvert aux collaborations",
    ticker: [
      "DISPONIBLE POUR COLLABORATIONS",
      "INGÉNIEUR DATA & IA",
      "RÉGION PACA · FRANCE",
    ],
  },
  about: {
    title: "À propos de moi",
    subtitle:
      "J’ai commencé mes études en mathématiques et informatique à Thiès, avant de les poursuivre en France. J’ai obtenu mon master en machine learning à Lyon II en 2022.",
    paragraphs: [
      "J’ai commencé mes études en mathématiques et informatique à Thiès, avant de les poursuivre en France. J’ai obtenu mon master en machine learning à Lyon II en 2022.",
      "Depuis 2021, je travaille dans la data. J’ai développé des outils de suivi pour l’énergie, les télécoms et la santé publique, avant de rejoindre le secteur bancaire. Mes projets personnels me permettent aussi de travailler sur les interfaces web et les agents IA.",
      "Je m’intéresse aussi aux statistiques appliquées au sport. En dehors du travail, je suis supporter du Paris Saint-Germain et je pratique la musculation.",
    ],
    highlights: [
      "Analyse statistique",
      "Traitement des données",
      "Développement web",
      "Automatisation avec des agents IA",
    ],
  },
  curriculum: {
    title: "Formation",
    subtitle: "Mes études en mathématiques, informatique et machine learning.",
    items: [
      {
        title: "Master 2 Machine Learning for Artificial Intelligence",
        org: "Université Lumière Lyon II, France",
        period: "2021–2022",
      },
      {
        title: "Master 1 Informatique et Statistique",
        org: "Université Lumière Lyon II, France",
        period: "2020–2021",
      },
      {
        title: "Licence Informatique",
        org: "Université du Littoral Côte d'Opale, France",
        period: "2018–2020",
      },
      {
        title: "Licence Mathématiques et Informatique",
        org: "Université de Thiès, Sénégal",
        period: "2015–2018",
      },
    ],
  },
  experience: {
    title: "Expériences professionnelles",
    subtitle:
      "J’ai commencé chez Enedis en 2021, puis travaillé chez Orange et Innovation e-Santé Sud. J’ai rejoint BPCE-SI en juillet 2026.",
    items: [
      {
        role: "Data Scientist – Squad Data Lab & Nouveaux Usages",
        company: "BPCE-SI (Groupe BPCE)",
        period: "Juil. 2026 – Présent",
        location: "Aix-en-Provence, France",
        highlights: [
          "Mon travail concerne les métiers bancaires du Groupe, dans un contexte international. J’échange avec les équipes métier pour comprendre leurs besoins et les traduire en évolutions des outils data et IA.",
          "Je développe des pipelines sur GCP avec BigQuery, Cloud Composer et Cloud Storage pour la Cloud Data Platform du Groupe, de l’intégration des données à leur mise à disposition pour l’analyse.",
          "Avec dbt, je modélise les données depuis les premières transformations jusqu’aux tables d’analyse. Je mets en place les tests de qualité, la documentation et le suivi des dépendances entre modèles.",
          "Au Data Lab, j’intègre des modèles de langage aux données du Groupe pour des assistants d’analyse et des traitements documentaires, en tenant compte de la confidentialité et des contraintes bancaires.",
          "Je crée aussi des rapports Power BI à partir de BigQuery : modèles de données, calculs DAX et sécurité des accès pour que chaque équipe retrouve les indicateurs qui la concernent.",
          "Dans l’équipe Performance & Run, je prends en charge les incidents et les évolutions des systèmes data existants. Le travail porte aussi sur leur stabilité au quotidien et le suivi avec les équipes métier.",
          "J’utilise des agents IA pour le développement et la compréhension des applications existantes. Je documente le contexte des dépôts de code pour encadrer leur utilisation dans un environnement bancaire régulé.",
        ],
      },
      {
        role: "Data Scientist – Santé Publique",
        company: "Innovation e-Santé Sud (GRADeS PACA)",
        period: "Oct. 2022 – Juil. 2026",
        location: "Hyères, France",
        highlights: [
          "J’ai développé une cartographie des lits hospitaliers disponibles pour l’ARS PACA. Alimentée automatiquement, elle sert au suivi des capacités en période de tension ou de crise.",
          "Avec CONTESS, j’ai réuni dans un tableau de bord le suivi du Ségur numérique dans six secteurs. Les traitements SAS Viya croisent les usages du DMP, de la messagerie sécurisée, de l’identité nationale de santé et de Pro Santé Connect.",
          "J’ai créé des tableaux de bord régionaux sur les urgences, le SAMU/SMUR et les parcours de soins, notamment pour OKAPI, l’ETP, le ROR et E-parcours.",
          "Pour le projet TRU, j’ai étudié les facteurs associés au recours évitable aux urgences à l’échelle des communes : démographie, accès aux soins et situation socio-économique. Ces analyses aident à orienter l’offre de soins non programmés.",
          "J’ai migré des rapports de Jaspersoft vers SAS Viya et automatisé des traitements en Python et SQL. J’administrais également les accès, les espaces de données et les flux de la plateforme régionale.",
          "Avec Gemini et n8n, j’ai automatisé l’extraction d’informations depuis des documents médicaux en PDF ou en image vers des tableaux structurés.",
          "J’ai développé un contrôle des adresses de professionnels de santé en croisant Google Maps et PagesJaunes pour repérer et corriger les incohérences.",
          "J’ai aussi mis en place le classement et l’affectation de tickets Redmine à partir de leur contenu, avec un modèle de langage.",
        ],
      },
      {
        role: "Data Scientist",
        company: "Orange",
        period: "Sept. 2021 – Sept. 2022",
        location: "Lyon, France",
        highlights: [
          "J’ai analysé le parcours de raccordement à la fibre, de la commande à l’installation, pour suivre les délais et repérer les étapes qui bloquent.",
          "J’ai automatisé des tâches avec UiPath et créé des tableaux de bord dans Kibana et Power BI pour les équipes opérationnelles.",
          "J’ai travaillé sur des modèles statistiques appliqués aux données de supervision du réseau.",
        ],
      },
      {
        role: "Data Engineer",
        company: "Enedis",
        period: "Avr. 2021 – Sept. 2021",
        location: "Toulon, France",
        highlights: [
          "J’ai développé une application de suivi de la consommation énergétique régionale avec CodeIgniter, PHP et MySQL.",
          "J’ai intégré plusieurs sources de données avec Denodo et préparé des rapports d’analyse pour la direction régionale.",
        ],
      },
    ],
  },
  expertise: {
    title: "Compétences",
    subtitle:
      "Mon travail couvre la data science, l’ingénierie sur GCP et dbt, la BI et l’IA appliquée. Chez BPCE-SI, ces sujets s’inscrivent dans un contexte bancaire international, avec des besoins métier et des exigences de fiabilité et de confidentialité.",
    categories: [
      {
        title: "Data Science & ML",
        items: [
          "Python",
          "SQL",
          "Statistiques",
          "Supervision",
          "Clustering",
          "NLP",
        ],
      },
      {
        title: "Data Engineering",
        items: [
          "ETL",
          "Pipelines",
          "Qualité des données",
          "PostgreSQL",
          "MongoDB",
          "GCP",
          "BigQuery",
          "Cloud Composer",
          "dbt",
        ],
      },
      {
        title: "BI & Visualisation",
        items: [
          "Power BI",
          "Data storytelling",
          "Dashboards décisionnels",
          "DAX",
          "RLS",
        ],
      },
      {
        title: "IA & automatisation",
        items: [
          "Docker",
          "n8n",
          "CI/CD",
          "Automatisation ML Ops",
          "LLM",
          "IA Générative",
          "Agents IA",
        ],
      },
    ],
  },
  projects: {
    title: "Projets",
    subtitle:
      "Des applications personnelles, des automatisations et des travaux d’analyse. Chaque fiche explique simplement ce que fait le projet.",
    items: [
      {
        title: "LibOrga — Organisation des tâches",
        description:
          "LibOrga m’aide à organiser mes tâches. Je les range selon leur urgence et leur importance, je vois ce que j’ai à faire dans la journée et je fais le point chaque dimanche.\n\nPour aller vite, je peux écrire une tâche comme une phrase, par exemple « appeler le garage demain », ou prendre en photo une liste papier : l’application la transforme en tâches. Elle s’installe sur le téléphone et m’envoie des rappels.",
        tags: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "Supabase",
          "PostgreSQL",
          "RLS",
          "Web Push",
          "PWA",
          "Docker",
        ],
        repo: "#",
        demo: "https://liborga.libasse.tech",
      },
      {
        title: "Libfuel — Suivi alimentaire",
        description:
          "Libfuel sert à suivre ce que je mange. Je note mes repas et l’application compte les calories, les protéines, les glucides et les lipides de la journée. Je peux chercher un aliment, scanner un code-barres ou simplement prendre mon assiette en photo.\n\nJe peux aussi enregistrer mes recettes, suivre mon poids et voir ma moyenne de la semaine. Mon objectif de calories s’ajuste tout seul quand mon poids change.",
        tags: [
          "React 19",
          "Vite",
          "TypeScript",
          "Tailwind CSS",
          "TanStack Query",
          "Supabase",
          "DeepSeek Vision",
          "PWA",
          "Vitest",
          "Edge Functions",
        ],
        repo: "#",
        demo: "https://libfuel.vercel.app",
      },
      {
        title: "LibLeadIN — Prospection B2B",
        description:
          "LibLeadIN m’aide à trouver des clients. Je cherche des entreprises, l’application retrouve les bonnes personnes à contacter et leur adresse mail, puis prépare un message personnalisé pour chacune.\n\nJe relis chaque message avant de l’envoyer, et un tableau de bord me montre où en est chaque contact.",
        tags: [
          "Next.js",
          "n8n",
          "OpenAI",
          "DeepSeek",
          "Apify",
          "Hunter",
          "Gmail OAuth2",
          "Google Sheets",
          "JWT",
          "Tailwind CSS",
        ],
        repo: "https://github.com/libasselaye/libleadin",
        demo: "https://libleadin.duckdns.org",
      },
      {
        title: "LibJobPilot — Recherche d’emploi",
        description:
          "LibJobPilot m’a aidé à chercher un emploi en data et en IA. Il rassemble les offres de LinkedIn, Indeed et Glassdoor et me dit lesquelles correspondent le mieux à mon profil.\n\nJe suis mes candidatures et mes relances sur un tableau, et une partie des formulaires de candidature se remplit automatiquement.",
        tags: [
          "React 19",
          "Vite 6",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "Zustand",
          "n8n",
          "Supabase",
          "LiteLLM",
          "Groq",
          "Playwright",
          "Browserless",
          "Docker",
          "Traefik",
        ],
        repo: "#",
        demo: "#",
      },
      {
        title: "LiBrain — Cockpit personnel",
        description:
          "LiBrain, c’est mon tableau de bord personnel. Il regroupe au même endroit mes comptes, mes factures de freelance, mes mails, mon agenda et mes tâches. Chaque matin, il m’envoie un résumé de la journée.\n\nJe peux aussi lui poser des questions, comme « combien j’ai dépensé en courses ce mois-ci ? », et il me répond en montrant d’où vient l’information. Il trie mes mails, propose des réponses et prépare mes factures, mais rien ne part sans mon accord.",
        tags: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "PostgreSQL",
          "Better Auth",
          "LiteLLM",
          "Google OAuth",
          "Web Push",
          "MCP",
          "Docker",
          "Traefik",
        ],
        repo: "#",
        demo: "#",
      },
      {
        title: "Portfolio — Site web et assistant IA",
        description:
          "Le site que vous êtes en train de lire. Il présente mon parcours et mes projets, en français et en anglais.\n\nUn assistant IA répond aux questions des visiteurs, et le formulaire de contact m’envoie directement les messages par mail.",
        tags: ["React", "Vite", "Tailwind", "n8n", "Docker", "Nginx", "CI/CD"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Extraction de données avec n8n et DeepSeek",
        description:
          "Ces automatisations lisent des PDF et des mails, en sortent les informations utiles et les rangent dans un tableau Google Sheets. Si un document pose problème, je reçois une alerte.",
        tags: ["n8n", "DeepSeek", "Agentic AI", "PDF", "Google Sheets"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Import de données de santé vers MariaDB",
        description:
          "Un script qui importe des fichiers de données de santé dans une base de données. Avant l’import, il nettoie les valeurs, retire les doublons et met de côté les lignes incohérentes.",
        tags: ["Python", "MariaDB", "CSV", "ETL", "Linux"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Génération de vidéos publicitaires",
        description:
          "Une automatisation qui crée des vidéos publicitaires avec l’IA. Elle génère la vidéo et son titre, la range dans Google Drive et note le résultat dans un tableau, sans que j’aie à surveiller chaque étape.",
        tags: [
          "fal.ai",
          "ChatGPT",
          "OpenAI API",
          "n8n",
          "Google Drive",
          "Google Sheets",
        ],
        repo: "#",
        demo: "#",
      },
      {
        title: "Création de visuels pour des produits e-commerce",
        description:
          "À partir de la fiche d’un produit dans un tableau, cette automatisation crée une image du produit avec l’IA, l’enregistre dans Google Drive et ajoute son lien au tableau.",
        tags: [
          "Google AI Studio",
          "Gemini Imagen",
          "n8n",
          "Google Sheets",
          "Google Drive",
          "E-commerce",
        ],
        repo: "#",
        demo: "#",
      },
      {
        title: "Génération et retouche d’images avec n8n",
        description:
          "Un petit formulaire où l’on envoie une ou plusieurs images avec une consigne, par exemple « change le fond », et l’IA renvoie les images retouchées.",
        tags: [
          "n8n",
          "Google AI Studio",
          "Nano Banana Pro",
          "API REST",
          "Base64",
          "Image IA",
        ],
        repo: "#",
        demo: "#",
      },
      {
        title: "Aide-moi — Application d’assistance",
        description:
          "Aide-moi est une application toute simple : on décrit son problème et une IA propose une solution. C’est le projet qui m’a appris à faire communiquer une interface web avec un serveur.",
        tags: ["React", "TypeScript", "n8n", "Cloudflare Tunnel", "DeepSeek"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Assistant IA sur Telegram",
        description:
          "Un assistant sur Telegram, à qui l’on écrit comme à une personne. Il comprend la demande, va chercher l’information dans le logiciel de gestion de l’entreprise ou lance l’action demandée, puis répond dans la conversation.",
        tags: ["Telegram", "n8n", "Grok API", "Webhooks", "Automatisation"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Arbres de décision et forêts aléatoires",
        description:
          "Un projet d’apprentissage automatique : j’ai programmé des arbres de décision et des forêts aléatoires, puis comparé leurs résultats.",
        tags: ["Python", "ML", "Decision Trees", "Random Forests"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Communautés de chercheurs dans DBLP",
        description:
          "À partir de DBLP, une base de publications scientifiques, j’ai repéré des groupes de chercheurs liés entre eux et je les ai représentés sous forme de graphes.",
        tags: ["Graphes", "Visualisation", "Python"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Analyse et regroupement de données automobiles",
        description:
          "J’ai étudié un jeu de données sur des voitures pour regrouper les modèles qui se ressemblent.",
        tags: ["ACP", "Clustering", "Analyse multivariée"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Analyse du World Happiness Report avec SAS",
        description:
          "J’ai analysé les données du World Happiness Report avec SAS et présenté les résultats dans un rapport.",
        tags: ["SAS", "Statistiques", "BI"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Analyse exploratoire avec Python",
        description:
          "J’explore plusieurs jeux de données avec Python pour voir comment les variables se répartissent et comment elles sont liées, puis je résume ce que j’ai trouvé.",
        tags: ["EDA", "Python", "Pandas"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Projet de licence — Application de quiz",
        description:
          "Pour mon projet de fin de licence, j’ai créé une application de quiz : on répond aux questions, le score se calcule et les résultats s’affichent à la fin.",
        tags: ["Fullstack", "UX", "Data"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Knowledge — Cours particuliers",
        description:
          "Knowledge accompagne les cours particuliers. Le professeur planifie ses cours, donne des devoirs, partage des documents et suit les progrès de chaque élève. Élèves et parents ont chacun leur espace, et un parent gère le compte de son enfant.\n\nL’application sert aussi à trouver un professeur : les familles comparent les profils par matière, tarif et avis, puis envoient une demande.",
        tags: [
          "NestJS",
          "Prisma",
          "PostgreSQL",
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Cloudflare R2",
          "Vitest",
          "Docker",
          "Traefik",
        ],
        repo: "#",
        demo: "https://knowledge.libasse.tech",
      },
      {
        title: "LibTicket — Suivi de tickets",
        description:
          "LibTicket me sert à suivre les demandes des clients dont je gère les projets. J’envoie un lien à un client : il l’ouvre, donne son nom et peut signaler un bug ou faire une demande, captures d’écran à l’appui, sans créer de mot de passe.\n\nDe mon côté, je trie les demandes et les fais avancer sur un tableau, de « Nouveau » à « Terminé ». Le client voit où en est chaque ticket, et chaque changement reste dans l’historique.",
        tags: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "PostgreSQL",
          "Docker",
          "Traefik",
          "Cloudflare R2",
        ],
        repo: "#",
        demo: "https://libticket.libasse.tech",
      },
      {
        title: "OpenStudio — Studio image et vidéo",
        description:
          "OpenStudio est mon studio pour créer des images et des vidéos avec l’IA. J’y écris une idée, je génère plusieurs versions, je les compare, je garde les mêmes personnages d’une image à l’autre et j’assemble les plans d’une vidéo.\n\nUn espace dédié aux vidéos courtes m’accompagne du script jusqu’au montage final, avec la voix et la musique. Avant chaque génération, l’application affiche ce qu’elle va coûter, et un budget maximum évite les mauvaises surprises.",
        tags: [
          "Next.js 16",
          "TypeScript",
          "SQLite",
          "Drizzle",
          "Gemini",
          "OpenAI",
          "Claude",
          "Kling",
          "ffmpeg",
          "Playwright",
          "Vitest",
        ],
        repo: "#",
        demo: "#",
      },
      {
        title: "LibMedoc (Aminteu) — Suivi des médicaments",
        description:
          "LibMedoc, qui s’appelle Aminteu pour la famille qui l’utilise, aide plusieurs personnes à s’occuper ensemble des médicaments d’un proche. Quand quelqu’un donne un médicament, il le coche, et tout le monde le voit aussitôt sur son téléphone. Si une prise est oubliée, une notification le rappelle.\n\nL’application suit aussi les séances d’oxygène, les rendez-vous médicaux et les examens. Chacun peut laisser un mot, et tout ce qui a été fait reste visible dans un journal.",
        tags: [
          "Node.js 22",
          "Fastify",
          "PostgreSQL",
          "PWA",
          "SSE",
          "Web Push",
          "n8n",
          "Google Sheets",
          "Docker",
          "Traefik",
        ],
        repo: "#",
        demo: "#",
      },
      {
        title: "Praxio — Registre de professionnels de santé",
        description:
          "Praxio a été réalisé pour un organisme de formation qui s’adresse aux professionnels de santé. L’application rassemble les praticiens de toute la France à partir de plusieurs annuaires publics, et indique d’où vient chaque information et quand elle a été vérifiée.\n\nChaque commercial y retrouve les praticiens de son secteur, peut les exporter et suit son activité.",
        tags: [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "PostgreSQL",
          "RPPS",
          "Docker",
        ],
        repo: "#",
        demo: "#",
      },
      {
        title: "Site vitrine — Matériel médical",
        description:
          "J’ai conçu la maquette du nouveau site d’un magasin qui loue et vend du matériel médical. Le client voulait un site simple et direct : un menu court et, pour chaque produit, à quoi il sert.\n\nOn y trouve treize catégories de produits et des articles de conseils, et l’accueil montre une maison en 3D.",
        tags: ["HTML", "CSS", "JavaScript", "three.js", "Python", "Netlify"],
        repo: "#",
        demo: "#",
      },
      {
        title: "SerenityRituals — Page de présentation",
        description:
          "La page de présentation d’une praticienne en harmonisation énergétique. Elle présente son approche, le déroulement d’une séance et des témoignages, répond aux questions fréquentes et permet de prendre rendez-vous en ligne.",
        tags: ["React 18", "Babel Standalone", "HTML", "CSS", "Calendly"],
        repo: "https://github.com/libasselaye/serenityrituals",
        demo: "#",
      },
      {
        title: "Veille IA quotidienne avec n8n",
        description:
          "Chaque matin, cette automatisation lit l’actualité de l’IA des dernières 24 heures sur des blogs, Reddit, YouTube et Hacker News, et garde les sujets dont on parle le plus.\n\nVers 7 h, je reçois par mail ou sur Telegram cinq idées de vidéos courtes, chacune avec un résumé, deux accroches et un plan. Chaque idée cite ses sources, pour que je puisse vérifier.",
        tags: ["n8n", "Claude API", "LiteLLM", "RSS", "Reddit", "YouTube", "Hacker News", "Telegram", "Gmail"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Production de vidéos courtes avec HyperFrames",
        description:
          "Pour mes vidéos sur l’IA, j’ai étudié des reels qui marchent bien (l’accroche, le rythme, les sous-titres) et j’en ai tiré une méthode pour écrire et monter les miens.\n\nJ’ai ensuite réalisé une vidéo de présentation d’une minute à partir de pages web animées, que je peux retoucher dans DaVinci Resolve.",
        tags: ["HyperFrames", "HTML", "DaVinci Resolve", "MCP", "Remotion", "Montage vidéo"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Site vitrine — Restaurant à emporter",
        description:
          "Le site d’un petit restaurant de poulet rôti à emporter dans le Var : le menu, les horaires, l’adresse, et tout ce qu’il faut pour bien apparaître sur Google.\n\nJ’ai aussi préparé pour le restaurant un mois d’idées de publications Instagram et TikTok, avec ce qu’il faut filmer et le texte à écrire.",
        tags: ["HTML", "CSS", "Node.js", "Schema.org", "SEO local", "Netlify"],
        repo: "#",
        demo: "#",
      },
    ],
  },
  research: {
    title: "Recherche",
    subtitle:
      "Mes travaux sur la classification de documents et les données spatio-temporelles.",
    items: [
      {
        title:
          "Catégorisation d’articles scientifiques par relations sémantiques",
        description:
          "J’ai étudié comment les relations sémantiques entre articles scientifiques peuvent servir à les regrouper par thème et à organiser un corpus.",
        paper: "#",
        repo: "#",
      },
      {
        title: "Co-clustering de données spatio-temporelles",
        description:
          "J’ai étudié le co-clustering pour regrouper des données en tenant compte à la fois de leur dimension spatiale et de leur évolution dans le temps.",
        paper: "#",
        repo: "#",
      },
    ],
  },
  contact: {
    title: "Contact",
    subtitle:
      "Pour me parler d’un poste, d’un projet ou me poser une question sur mon travail, vous pouvez m’écrire par email ou sur LinkedIn.",
    cards: [
      {
        label: "Email",
        value: "libasselaye01@gmail.com",
        href: "mailto:libasselaye01@gmail.com",
      },
      {
        label: "Téléphone",
        value: "+33 6 51 98 36 14",
        href: "tel:+33651983614",
      },
      {
        label: "Localisation",
        value: "Région PACA, France",
      },
    ],
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/mame-libasse-mboup-3a26871a0/",
      },
      {
        label: "GitHub",
        href: "https://github.com/libasselaye",
      },
    ],
  },
  write: {
    title: "Écrivez-moi",
    subtitle: "Présentez-moi votre demande en quelques lignes.",
    fields: {
      name: "Votre nom",
      email: "Votre email",
      message: "Votre message",
    },
    subject: "Contact via portfolio",
    submit: "Envoyer le message",
    helper: "Vous pouvez aussi m’écrire directement par email.",
  },
  footer: {
    text: "© 2026 Mame Libasse Mboup. Tous droits réservés.",
    marquee: "Me contacter",
  },
  ui: {
    themeToggle: "Changer le thème",
    themeOptions: {
      light: "Clair",
      dark: "Sombre",
    },
    menuToggle: "Afficher le menu",
    heroProfile: {
      kicker: "Profil",
      title: "Ingénierie data appliquée",
      labels: {
        company: "Entreprise",
        location: "Localisation",
        email: "Email",
        phone: "Téléphone",
      },
      tags: [
        "Data Science",
        "Machine Learning",
        "Data Engineering",
        "AI Automation",
        "Agentic AI",
      ],
    },
    sectionKickers: {
      profile: "Profil",
      experience: "Expériences",
      timeline: "Parcours",
      skills: "Compétences",
      work: "Travaux",
      papers: "Publications",
      details: "Coordonnées",
      message: "Message",
    },
    strengthsTitle: "Domaines de travail",
    writeCardTitle: "M’écrire",
    buttons: {
      repo: "Repo",
      demo: "Démo",
      paper: "Paper",
    },
  },
};

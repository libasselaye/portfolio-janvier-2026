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
          "LibOrga, c’est mon application pour organiser mes tâches avec la matrice d’Eisenhower. Le principe : chaque tâche est rangée selon deux questions, est-elle urgente, est-elle importante ? Cela donne quatre cases, qui disent tout de suite quoi faire en premier et quoi remettre à plus tard. On déplace une tâche d’une case à l’autre d’un geste, et la vue « Aujourd’hui » montre la tâche du moment, la suite de la journée et le planning heure par heure.\n\nPour noter une tâche, j’écris simplement une phrase comme « appeler le garage demain » : l’application reconnaît la date et la priorité. Je peux aussi prendre en photo une liste papier, même écrite à la main, et elle me propose les tâches à valider. Un minuteur m’aide à rester concentré, des notifications me rappellent ce qui arrive, et chaque dimanche un bilan me montre ce que j’ai accompli dans la semaine.\n\nElle s’installe sur le téléphone comme une vraie application, et je l’ai déplacée sur mon propre serveur pour ne plus dépendre de services extérieurs.",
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
          "Libfuel est mon application de suivi alimentaire. Je note ce que je mange au fil de la journée, et elle me montre combien de calories il me reste, avec le détail des protéines, des glucides et des lipides.\n\nPour ajouter un aliment, j’ai le choix : le chercher dans les bases CIQUAL et Open Food Facts, scanner son code-barres, ou prendre mon assiette en photo pour qu’une IA estime ce qu’elle contient et en quelle quantité. Je peux aussi enregistrer mes recettes pour ne pas tout ressaisir.\n\nMon objectif de calories est calculé à partir de mon profil et se met à jour à chaque pesée. Les statistiques de la semaine et la courbe de poids m’aident à voir si mes habitudes vont dans le bon sens. L’application s’appelait d’abord LibCalPilot.",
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
          "LibLeadIN est un outil de prospection pour trouver de nouveaux clients. Je lui décris les entreprises que je cherche, il trouve les personnes à contacter et récupère leurs coordonnées.\n\nÀ partir de ce qu’il a appris sur chaque prospect, il rédige un message personnalisé que je peux relire et modifier avant l’envoi. Tout est enregistré dans un tableau, et un tableau de bord me montre où en est chaque contact et ce qui s’est passé récemment.\n\nEn coulisses, quatre automatisations n8n se partagent le travail : la recherche, la préparation des mails, l’envoi et le suivi des contacts.",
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
          "J’ai créé LibJobPilot pendant ma recherche d’emploi en data et en IA, pour gagner du temps sur le tri des offres. Il récupère les annonces de LinkedIn, Indeed et Glassdoor, puis une IA les compare à mon profil et me dit lesquelles valent vraiment la peine.\n\nJe suis ensuite chaque candidature sur un tableau, de l’envoi jusqu’à la réponse, avec les relances à faire. Sur Indeed et Glassdoor, certaines étapes de candidature se remplissent même automatiquement.",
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
          "LiBrain, c’est mon cockpit personnel : une seule application qui regroupe mes finances, la facturation de mon activité de freelance, mes mails, mon agenda, mes tâches LibOrga et l’état de mon serveur. L’écran « Aujourd’hui » me montre en un coup d’œil ma trésorerie, ce qui reste à encaisser et ce qui m’attend, et un résumé arrive chaque matin sur mon téléphone.\n\nJe peux aussi lui parler. Si je demande « combien j’ai dépensé en courses ce mois-ci ? », il va chercher la réponse dans mes données et me montre d’où elle vient. Il trie mes mails tous les quarts d’heure, me propose des réponses et prépare mes factures en PDF, prêtes à partir depuis Gmail. Mais l’IA ne fait que proposer : rien n’est envoyé ni payé sans mon accord.\n\nC’est la deuxième version. La première reposait sur des automatisations n8n ; celle-ci est une vraie application, qui s’installe sur mon Mac, mon iPad et mon iPhone.",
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
          "C’est le site que vous êtes en train de lire. Il présente mon parcours, mes expériences et mes projets, en français comme en anglais.\n\nUn assistant IA peut répondre aux questions des visiteurs sur mon profil, et le formulaire de contact m’envoie les messages directement par mail. Le site tourne sur mon propre serveur et se met à jour dès que je publie une modification.",
        tags: ["React", "Vite", "Tailwind", "n8n", "Docker", "Nginx", "CI/CD"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Extraction de données avec n8n et DeepSeek",
        description:
          "Beaucoup d’informations arrivent dans des PDF ou des mails, et les recopier à la main prend du temps. Ces automatisations lisent ces documents, en extraient les informations demandées, puis les rangent proprement dans un tableau Google Sheets.\n\nC’est l’IA DeepSeek qui lit le contenu, et n8n qui enchaîne les étapes. Si un document ne passe pas, je reçois une alerte pour aller voir ce qui s’est passé.",
        tags: ["n8n", "DeepSeek", "Agentic AI", "PDF", "Google Sheets"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Import de données de santé vers MariaDB",
        description:
          "Un script Python qui importe des données de santé, livrées sous forme de fichiers CSV, dans une base MariaDB. Les fichiers ne correspondent pas toujours au format de la base : le script les adapte, nettoie les valeurs, gère les doublons et repère les incohérences avant l’import. Il tourne sur un serveur Linux.",
        tags: ["Python", "MariaDB", "CSV", "ETL", "Linux"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Génération de vidéos publicitaires",
        description:
          "Une automatisation qui produit des vidéos publicitaires avec l’IA. Elle génère la vidéo avec fal.ai et prépare son titre avec OpenAI.\n\nUne génération peut prendre du temps : le workflow attend qu’elle soit terminée, dépose la vidéo dans Google Drive et note le résultat dans un tableau. Plus besoin de surveiller chaque demande à la main.",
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
          "Cette automatisation crée des visuels pour les produits d’une boutique en ligne. Elle part des informations d’un produit dans un tableau Google Sheets et demande à Gemini Imagen de générer une image.\n\nUne fois l’image prête, elle l’enregistre dans Google Drive et ajoute son lien à la ligne du produit. On peut ainsi préparer les visuels de tout un catalogue sans les faire un par un.",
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
          "Un petit formulaire pour retoucher des images avec l’IA. On envoie une ou plusieurs images avec une consigne, par exemple « remplace le fond par une plage », et un modèle de Google AI Studio renvoie les images modifiées. L’automatisation n8n s’occupe de préparer les fichiers et d’appeler le modèle.",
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
          "Aide-moi est une application simple : on décrit un problème dans un formulaire et une IA, DeepSeek, propose une réponse.\n\nC’est surtout le projet qui m’a appris à faire dialoguer une interface web avec un serveur : comment la demande part du navigateur, comment le serveur répond, et comment rendre accessible un service qui tourne sur mon ordinateur.",
        tags: ["React", "TypeScript", "n8n", "Cloudflare Tunnel", "DeepSeek"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Assistant IA sur Telegram",
        description:
          "Un assistant sur Telegram, à qui l’on écrit comme à un collègue. On lui demande une information ou une action ; l’IA comprend la demande, va chercher les données dans le logiciel de gestion de l’entreprise ou déclenche l’action dans les outils Google, puis répond directement dans la conversation.",
        tags: ["Telegram", "n8n", "Grok API", "Webhooks", "Automatisation"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Arbres de décision et forêts aléatoires",
        description:
          "Un projet d’apprentissage automatique où j’ai programmé moi-même des arbres de décision et des forêts aléatoires en Python. J’ai ensuite comparé leurs résultats pour comprendre dans quels cas l’un fait mieux que l’autre.",
        tags: ["Python", "ML", "Decision Trees", "Random Forests"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Communautés de chercheurs dans DBLP",
        description:
          "DBLP recense des millions de publications en informatique. À partir des liens entre chercheurs, j’ai construit un graphe et cherché les communautés, c’est-à-dire les groupes très liés entre eux. Des visualisations en Python permettent d’explorer ces groupes et ce qui les relie.",
        tags: ["Graphes", "Visualisation", "Python"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Analyse et regroupement de données automobiles",
        description:
          "À partir d’un jeu de données sur des voitures, j’ai utilisé l’analyse en composantes principales pour résumer leurs nombreuses caractéristiques, puis le clustering pour regrouper les modèles qui se ressemblent.",
        tags: ["ACP", "Clustering", "Analyse multivariée"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Analyse du World Happiness Report avec SAS",
        description:
          "Le World Happiness Report classe chaque année les pays selon le bien-être de leurs habitants. J’ai exploré ces données avec SAS et présenté les résultats dans un rapport qui les replace dans leur contexte.",
        tags: ["SAS", "Statistiques", "BI"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Analyse exploratoire avec Python",
        description:
          "Une exploration de plusieurs jeux de données avec Python et Pandas. Je regarde comment chaque variable se répartit et comment elles sont liées entre elles, puis je résume ce que j’en ai appris.",
        tags: ["EDA", "Python", "Pandas"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Projet de licence — Application de quiz",
        description:
          "Mon projet de fin de licence : une application de quiz. Elle pioche les questions dans une base, calcule le score au fil des réponses et affiche les résultats à la fin. C’était l’occasion de construire à la fois l’interface et la gestion des données.",
        tags: ["Fullstack", "UX", "Data"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Knowledge — Cours particuliers",
        description:
          "Knowledge est une plateforme pour les cours particuliers. Le professeur y planifie ses cours, partage des ressources, donne des devoirs et suit la progression de chaque élève, compétence par compétence. Élèves, parents et professeurs ont chacun leur espace, et c’est le parent qui crée et gère le compte de son enfant mineur.\n\nElle sert aussi à trouver un professeur : une page publique permet de chercher par matière, de comparer les profils, les tarifs et les avis, puis d’envoyer une demande. Pour les devoirs et les ressources, on peut joindre un fichier, un lien ou un document déjà présent dans l’application.",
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
          "J’ai créé LibTicket pour suivre les demandes des clients dont je gère les projets, sans échanges de mails qui s’éparpillent. Pour chaque projet, j’envoie un lien d’invitation : le client l’ouvre, donne son nom, et c’est tout, pas de mot de passe à créer. Il peut alors signaler un bug ou faire une demande, avec des captures d’écran.\n\nDe mon côté, je trie les tickets, je les attribue et je les fais avancer sur un tableau à cinq colonnes, de « Nouveau » à « Terminé ». Le client suit l’avancement et peut agir sur les tickets de son projet, et l’historique garde la date et l’heure de chaque changement. Les données sont sauvegardées chaque nuit.",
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
          "L’idée de départ : avoir mon propre Higgsfield. Ce genre de plateforme réunit les meilleurs modèles d’IA pour créer des images et des vidéos ; je voulais un studio à moi, installé sur ma machine, branché directement sur Gemini, OpenAI, Claude et Kling avec mes propres clés, et où je garde la main sur ce que je dépense. J’ai commencé OpenStudio en octobre, puis je l’ai rapproché peu à peu de ce que propose Higgsfield, avec mon propre design.\n\nAujourd’hui, on y écrit un prompt à partir de préréglages, on compare plusieurs prises côte à côte, on garde le même personnage d’une image à l’autre et on assemble des plans dans un storyboard. Un studio « Shorts » mène une vidéo courte en six étapes, du script au montage final, avec la voix et la musique ; un studio audio crée des voix et des musiques, et un mode avatar fait parler un personnage.\n\nComme chaque génération coûte de l’argent, l’application affiche le prix avant de lancer et bloque tout dépassement de budget. Par défaut, elle tourne avec un fournisseur simulé, ce qui permet de la tester sans rien dépenser.",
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
          "LibMedoc, qui s’appelle Aminteu pour la famille qui l’utilise, répond à un besoin concret : plusieurs personnes s’occupent des médicaments et de l’oxygène d’un proche, et il faut savoir qui a donné quoi, et quand. Chacun se connecte avec son code personnel ; quand quelqu’un coche une prise, tous les téléphones se mettent à jour aussitôt. Si une prise est en retard, une notification prévient la famille.\n\nLes rendez-vous et les examens ont leur propre onglet, avec des rappels, et chacun peut laisser un mot sur une prise. Rien ne s’efface : une erreur s’annule avec un motif, et tout reste dans le journal, signé et horodaté. Une même prise ne peut pas être enregistrée deux fois, et deux séances d’oxygène ne peuvent pas se chevaucher.",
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
          "Praxio a été réalisé pour un organisme de formation qui s’adresse aux professionnels de santé. Son but : constituer un registre national des praticiens en croisant plusieurs sources publiques, comme le RPPS et l’annuaire MSSanté. Pour chaque information, on sait d’où elle vient, quand elle a été vérifiée et à quel point elle est fiable.\n\nLa difficulté, c’est qu’un même praticien apparaît souvent dans plusieurs sources : l’application rapproche ces fiches, et un tableau de bord permet de contrôler ces rapprochements. Chaque commercial a son portefeuille, défini par profession et par territoire, avec des exports et un écran de suivi.",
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
          "J’ai conçu la maquette du nouveau site d’un magasin qui loue et vend du matériel médical. Le client voulait aller droit au but : un menu court, des textes sans répétition et, pour chaque produit, à quoi il sert concrètement.\n\nLe site compte 25 pages, dont treize catégories de produits et des articles de conseils. Sur la page d’accueil, une maison en coupe s’affiche en 3D.",
        tags: ["HTML", "CSS", "JavaScript", "three.js", "Python", "Netlify"],
        repo: "#",
        demo: "#",
      },
      {
        title: "SerenityRituals — Page de présentation",
        description:
          "La page de présentation d’une praticienne en harmonisation énergétique. On y découvre la praticienne, ses accompagnements, le déroulement d’une séance, des témoignages et les réponses aux questions fréquentes.\n\nLes visiteurs peuvent réserver une séance directement depuis la page, grâce à Calendly. Le site est volontairement léger : une seule page, sans outil de construction.",
        tags: ["React 18", "Babel Standalone", "HTML", "CSS", "Calendly"],
        repo: "https://github.com/libasselaye/serenityrituals",
        demo: "#",
      },
      {
        title: "Veille IA quotidienne avec n8n",
        description:
          "Je fais des vidéos courtes sur l’IA, et suivre l’actualité chaque jour prend du temps. Cette automatisation s’en charge : chaque matin à 6 h 30, elle lit ce qui s’est passé dans les dernières 24 heures sur les blogs officiels, les notes de version, Reddit, YouTube et Hacker News. Elle écarte les doublons et ce que j’ai déjà reçu, puis classe les sujets selon l’intérêt qu’ils suscitent.\n\nVers 7 h, je reçois par mail ou sur Telegram cinq idées de vidéos, chacune avec un résumé, un verdict « vrai ou hype », deux accroches et un plan de 45 à 60 secondes. Chaque idée cite ses sources, ce qui empêche l’IA d’inventer un lien.",
        tags: ["n8n", "Claude API", "LiteLLM", "RSS", "Reddit", "YouTube", "Hacker News", "Telegram", "Gmail"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Production de vidéos courtes avec HyperFrames",
        description:
          "Pour mes vidéos sur l’IA, j’ai décortiqué un format de reels qui marche : l’accroche des premières secondes, le rythme, les images qui apparaissent pendant que je parle et les sous-titres. J’en ai tiré ma propre méthode, avec un modèle de script, des règles de sous-titrage et une liste de vérifications avant de publier.\n\nJ’ai ensuite réalisé une vidéo de présentation d’une minute avec HyperFrames, un outil qui transforme des pages web animées en vidéo. Je peux la peaufiner dans DaVinci Resolve, que je pilote directement depuis Claude.",
        tags: ["HyperFrames", "HTML", "DaVinci Resolve", "MCP", "Remotion", "Montage vidéo"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Site vitrine — Restaurant à emporter",
        description:
          "Le site d’un petit restaurant de poulet rôti à emporter dans le Var. Tout le contenu, du menu aux horaires, tient dans un seul fichier : il suffit de le modifier pour que les pages se régénèrent, et les informations sont présentées pour que Google les comprenne bien.\n\nJ’ai aussi accompagné le restaurant au-delà du site : un guide pour sa fiche Google, et un calendrier de trente jours de publications Instagram et TikTok, avec pour chaque jour l’idée à filmer, l’accroche et la légende.",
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

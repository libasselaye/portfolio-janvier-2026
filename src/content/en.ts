import type { Content } from "./types";

export const contentEn: Content = {
  lang: "en",
  seo: {
    title: "Mame Libasse Mboup | Data Scientist & ML Engineer",
    description:
      "Mame Libasse Mboup, data scientist at BPCE-SI in Aix-en-Provence. Work experience, projects and skills in data analysis, web development and AI.",
  },
  nav: [
    {
      id: "hero",
      label: "Home",
    },
    {
      id: "about",
      label: "About",
    },
    {
      id: "experience",
      label: "Experience",
    },
    {
      id: "curriculum",
      label: "Education",
    },
    {
      id: "expertise",
      label: "Expertise",
    },
    {
      id: "projects",
      label: "Projects",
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
    role: "Applied Data & AI Engineer",
    company: "BPCE-SI (Groupe BPCE)",
    location: "PACA Region, France",
    email: "libasselaye01@gmail.com",
    phone: "+33 6 51 98 36 14",
  },
  hero: {
    headline:
      "At BPCE-SI in Aix-en-Provence, I work on the Group’s data platform with GCP, BigQuery and dbt, and I build Power BI reports.\n\nI also contribute to AI projects for banking teams in an international context. Alongside this work, I develop my own web applications and AI assistants.",
    subheadline: "",
    ctaProjects: "View my projects",
    ctaCv: "Read my résumé",
    assistantCta: "Try LibasseAI",
    scrollHint: "View my experience",
    cvUrl: "CV_Mame_Libasse_Mboup_EN.pdf",
    status: "Open to collaborations",
    ticker: [
      "AVAILABLE FOR COLLABORATIONS",
      "DATA & AI ENGINEER",
      "PACA REGION · FRANCE",
    ],
  },
  about: {
    title: "About me",
    subtitle:
      "I began studying mathematics and computer science in Thiès, then continued my studies in France. I completed my master’s in machine learning at Lyon II in 2022.",
    paragraphs: [
      "I began studying mathematics and computer science in Thiès, then continued my studies in France. I completed my master’s in machine learning at Lyon II in 2022.",
      "I’ve worked in data since 2021. Before joining the banking sector, I built reporting tools for energy, telecoms and public healthcare. My personal projects also give me a chance to work on web interfaces and AI agents.",
      "I’m also interested in sports statistics. Outside work, I’m a Paris Saint-Germain supporter and I practise weight training.",
    ],
    highlights: [
      "Statistical analysis",
      "Data processing",
      "Web development",
      "Automation with AI agents",
    ],
  },
  curriculum: {
    title: "Education",
    subtitle:
      "My studies in mathematics, computer science and machine learning.",
    items: [
      {
        title: "Master 2 Machine Learning for Artificial Intelligence",
        org: "Université Lumière Lyon II, France",
        period: "2021–2022",
      },
      {
        title: "Master 1 Computer Science and Statistics",
        org: "Université Lumière Lyon II, France",
        period: "2020–2021",
      },
      {
        title: "BSc in Computer Science",
        org: "Université du Littoral Côte d'Opale, France",
        period: "2018–2020",
      },
      {
        title: "BSc Mathematics & Computer Science",
        org: "Université de Thiès, Senegal",
        period: "2015–2018",
      },
    ],
  },
  experience: {
    title: "Professional Experience",
    subtitle:
      "I started at Enedis in 2021, then worked at Orange and Innovation e-Santé Sud. I joined BPCE-SI in July 2026.",
    items: [
      {
        role: "Data Scientist – Data Lab & New Use Cases Squad",
        company: "BPCE-SI (BPCE Group)",
        period: "Jul. 2026 – Present",
        location: "Aix-en-Provence, France",
        highlights: [
          "My work supports the Group’s banking activities in an international context. I work with business teams to understand their needs and translate them into changes to data and AI tools.",
          "I build GCP pipelines with BigQuery, Cloud Composer and Cloud Storage for the Group’s Cloud Data Platform, from data integration through to making it available for analysis.",
          "With dbt, I model data from the initial transformations to analytical tables. I set up quality tests, documentation and dependency tracking between models.",
          "In the Data Lab, I integrate language models with the Group’s data for analytical assistants and document processing, taking confidentiality and banking requirements into account.",
          "I also create Power BI reports from BigQuery data, including data models, DAX calculations and access security so each team can use the indicators relevant to its work.",
          "In the Performance & Run team, I handle incidents and changes to existing data systems. This also involves keeping them stable day to day and following up with business teams.",
          "I use AI agents for development and to understand existing applications. I document repository context to guide their use in a regulated banking environment.",
        ],
      },
      {
        role: "Data Scientist – Public Health",
        company: "Innovation e-Santé Sud (GRADeS PACA)",
        period: "Oct. 2022 – Jul. 2026",
        location: "Hyères, France",
        highlights: [
          "I developed a map of available hospital beds for the PACA regional health agency. Automated data feeds keep it updated to help monitor capacity during periods of pressure or crisis.",
          "For CONTESS, I brought together digital healthcare programme indicators across six sectors in one dashboard. SAS Viya processes combined data on shared medical records, secure messaging, national health identifiers and Pro Santé Connect.",
          "I created regional dashboards covering emergency departments, ambulance services and care pathways, including OKAPI, ETP, ROR and E-parcours.",
          "For the TRU project, I studied factors associated with avoidable emergency visits at municipality level, including demographics, access to care and socioeconomic conditions. The analyses support planning for unscheduled care.",
          "I migrated reports from Jaspersoft to SAS Viya and automated Python and SQL processing. I also administered access, data spaces and feeds on the regional platform.",
          "Using Gemini and n8n, I automated extraction from medical PDFs and images into structured tables.",
          "I built address checks for healthcare professionals, comparing Google Maps and PagesJaunes to identify and correct inconsistencies.",
          "I also set up Redmine ticket classification and assignment based on ticket content, using a language model.",
        ],
      },
      {
        role: "Data Scientist",
        company: "Orange",
        period: "Sept. 2021 – Sept. 2022",
        location: "Lyon, France",
        highlights: [
          "I analysed the fibre connection journey from order to installation to track delays and identify bottlenecks.",
          "I automated tasks with UiPath and created Kibana and Power BI dashboards for operational teams.",
          "I worked on statistical models applied to network monitoring data.",
        ],
      },
      {
        role: "Data Engineer",
        company: "Enedis",
        period: "Apr. 2021 – Sept. 2021",
        location: "Toulon, France",
        highlights: [
          "I developed a regional energy consumption tracking application with CodeIgniter, PHP and MySQL.",
          "I integrated several data sources with Denodo and prepared analytical reports for regional management.",
        ],
      },
    ],
  },
  expertise: {
    title: "Skills",
    subtitle:
      "My work covers data science, engineering with GCP and dbt, BI and applied AI. At BPCE-SI, this involves an international banking context, business requirements, and expectations around reliability and confidentiality.",
    categories: [
      {
        title: "Data Science & ML",
        items: [
          "Python",
          "SQL",
          "Statistics",
          "Supervised Learning",
          "Clustering",
          "NLP",
        ],
      },
      {
        title: "Data Engineering",
        items: [
          "ETL",
          "Pipelines",
          "Data quality",
          "PostgreSQL",
          "MongoDB",
          "GCP",
          "BigQuery",
          "Cloud Composer",
          "dbt",
        ],
      },
      {
        title: "BI & Visualization",
        items: [
          "Power BI",
          "Data storytelling",
          "Decision dashboards",
          "DAX",
          "RLS",
        ],
      },
      {
        title: "AI & automation",
        items: [
          "Docker",
          "n8n",
          "CI/CD",
          "ML Ops automation",
          "LLM",
          "Generative AI",
          "AI Agents",
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    subtitle:
      "Personal applications, automations and data analysis projects. Each overview simply explains what the project does.",
    items: [
      {
        title: "LibOrga — Task organisation",
        description:
          "LibOrga helps me organise my tasks. I sort them by urgency and importance, see what I have to do today and take stock every Sunday.\n\nTo save time, I can type a task as a sentence, such as “call the garage tomorrow”, or take a photo of a paper list, and the app turns it into tasks. It installs on my phone and sends me reminders.",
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
        title: "Libfuel — Food tracking",
        description:
          "Libfuel keeps track of what I eat. I log my meals and the app counts the day’s calories, protein, carbs and fat. I can search for a food, scan a barcode or just take a photo of my plate.\n\nI can also save my recipes, track my weight and see my weekly average. My calorie target adjusts on its own when my weight changes.",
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
        title: "LibLeadIN — B2B prospecting",
        description:
          "LibLeadIN helps me find clients. I search for companies, the app finds the right people to contact and their email address, then drafts a personalised message for each of them.\n\nI read every message before it goes out, and a dashboard shows me where each contact stands.",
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
        title: "LibJobPilot — Job search",
        description:
          "LibJobPilot helped me look for a job in data and AI. It gathers offers from LinkedIn, Indeed and Glassdoor and tells me which ones best match my profile.\n\nI follow my applications and follow-ups on a board, and some of the application forms fill themselves in.",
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
        title: "LiBrain — Personal cockpit",
        description:
          "LiBrain is my personal dashboard. It brings my accounts, freelance invoices, email, calendar and tasks together in one place. Every morning, it sends me a summary of the day.\n\nI can also ask it questions, like “how much did I spend on groceries this month?”, and it answers while showing where the information comes from. It sorts my email, suggests replies and prepares my invoices, but nothing goes out without my approval.",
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
        title: "Portfolio — Website and AI assistant",
        description:
          "The site you are reading. It presents my background and my projects, in French and English.\n\nAn AI assistant answers visitors’ questions, and the contact form sends messages straight to my inbox.",
        tags: ["React", "Vite", "Tailwind", "n8n", "Docker", "Nginx", "CI/CD"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Data extraction with n8n and DeepSeek",
        description:
          "These automations read PDFs and emails, pull out the useful information and put it in a Google Sheet. If a document causes a problem, I get an alert.",
        tags: ["n8n", "DeepSeek", "Agentic AI", "PDF", "Google Sheets"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Importing healthcare data into MariaDB",
        description:
          "A script that loads health data files into a database. Before loading them, it cleans the values, removes duplicates and sets aside inconsistent rows.",
        tags: ["Python", "MariaDB", "CSV", "ETL", "Linux"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Generating advertising videos",
        description:
          "An automation that creates advertising videos with AI. It generates the video and its title, saves it to Google Drive and logs the result in a spreadsheet, so I don’t have to watch every step.",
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
        title: "Creating e-commerce product images",
        description:
          "Starting from a product’s details in a spreadsheet, this automation creates a product image with AI, saves it to Google Drive and adds its link to the sheet.",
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
        title: "Image generation and editing with n8n",
        description:
          "A small form where you send one or more images with an instruction, such as “change the background”, and the AI sends back the edited images.",
        tags: [
          "n8n",
          "Google AI Studio",
          "Nano Banana Pro",
          "REST API",
          "Base64",
          "AI Images",
        ],
        repo: "#",
        demo: "#",
      },
      {
        title: "Aide-moi — Assistance application",
        description:
          "Aide-moi is a very simple app: you describe your problem and an AI suggests a solution. It is the project where I learned how to connect a web interface to a server.",
        tags: ["React", "TypeScript", "n8n", "Cloudflare Tunnel", "DeepSeek"],
        repo: "#",
        demo: "#",
      },
      {
        title: "AI assistant on Telegram",
        description:
          "A Telegram assistant you write to as you would to a person. It understands the request, looks up the information in the company’s management software or carries out the action, then replies in the chat.",
        tags: ["Telegram", "n8n", "Grok API", "Webhooks", "Automation"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Decision trees and random forests",
        description:
          "A machine learning project: I programmed decision trees and random forests, then compared their results.",
        tags: ["Python", "ML", "Decision Trees", "Random Forests"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Research communities in DBLP",
        description:
          "Using DBLP, a database of scientific publications, I found groups of connected researchers and drew them as graphs.",
        tags: ["Graphs", "Visualization", "Python"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Clustering automotive data",
        description:
          "I studied a car dataset to group together models that are alike.",
        tags: ["PCA", "Clustering", "Multivariate Analysis"],
        repo: "#",
        demo: "#",
      },
      {
        title: "World Happiness Report analysis with SAS",
        description:
          "I analysed the World Happiness Report data with SAS and presented the results in a report.",
        tags: ["SAS", "Statistics", "BI"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Exploratory analysis with Python",
        description:
          "I explore several datasets with Python to see how the variables are spread and how they relate to each other, then I sum up what I found.",
        tags: ["EDA", "Python", "Pandas"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Undergraduate project — Quiz application",
        description:
          "For my final undergraduate project, I built a quiz app: you answer the questions, the score is calculated and the results are shown at the end.",
        tags: ["Fullstack", "UX", "Data"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Knowledge — Private tutoring",
        description:
          "Knowledge supports private tutoring. The teacher plans lessons, sets homework, shares documents and follows each student’s progress. Students and parents each have their own space, and a parent manages their child’s account.\n\nThe app also helps families find a teacher: they compare profiles by subject, price and reviews, then send a request.",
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
        title: "LibTicket — Ticket tracking",
        description:
          "LibTicket helps me keep track of requests from clients whose projects I manage. I send a client a link: they open it, enter their name and can report a bug or make a request, with screenshots, without creating a password.\n\nOn my side, I sort the requests and move them along a board, from “New” to “Done”. The client can see where each ticket stands, and every change stays in the history.",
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
        title: "OpenStudio — Image and video studio",
        description:
          "OpenStudio is my studio for creating images and videos with AI. I write an idea, generate several versions, compare them, keep the same characters from one image to the next and put the shots of a video together.\n\nA space for short videos takes me from the script to the final edit, with voice and music. Before each generation, the app shows what it will cost, and a spending cap prevents nasty surprises.",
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
        title: "LibMedoc (Aminteu) — Medication tracking",
        description:
          "LibMedoc, called Aminteu by the family who uses it, helps several people look after a relative’s medication together. When someone gives a dose, they tick it, and everyone sees it straight away on their phone. If a dose is missed, a notification is sent as a reminder.\n\nThe app also tracks oxygen sessions, medical appointments and tests. Anyone can leave a note, and everything that has been done stays visible in a log.",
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
        title: "Praxio — Healthcare professional registry",
        description:
          "Praxio was built for a training organisation that works with healthcare professionals. The app gathers practitioners from across France using several public directories, and shows where each piece of information comes from and when it was checked.\n\nEach sales rep finds the practitioners in their area, can export them and keeps track of their activity.",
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
        title: "Showcase website — Medical equipment",
        description:
          "I designed the mock-up of the new website for a shop that rents and sells medical equipment. The client wanted a simple, straightforward site: a short menu and, for each product, what it is for.\n\nIt has thirteen product categories and advice articles, and the home page shows a house in 3D.",
        tags: ["HTML", "CSS", "JavaScript", "three.js", "Python", "Netlify"],
        repo: "#",
        demo: "#",
      },
      {
        title: "SerenityRituals — Landing page",
        description:
          "The landing page of an energy healing practitioner. It presents her approach, how a session works and testimonials, answers common questions and lets visitors book an appointment online.",
        tags: ["React 18", "Babel Standalone", "HTML", "CSS", "Calendly"],
        repo: "https://github.com/libasselaye/serenityrituals",
        demo: "#",
      },
      {
        title: "Daily AI news digest with n8n",
        description:
          "Every morning, this automation reads the last 24 hours of AI news on blogs, Reddit, YouTube and Hacker News, and keeps the topics people talk about most.\n\nAround 7am, I get five short-video ideas by email or on Telegram, each with a summary, two hooks and an outline. Every idea cites its sources, so I can check them.",
        tags: ["n8n", "Claude API", "LiteLLM", "RSS", "Reddit", "YouTube", "Hacker News", "Telegram", "Gmail"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Short-form video production with HyperFrames",
        description:
          "For my videos about AI, I studied reels that work well (the hook, the pacing, the captions) and turned it into a method for writing and editing my own.\n\nI then made a one-minute presentation video from animated web pages, which I can fine-tune in DaVinci Resolve.",
        tags: ["HyperFrames", "HTML", "DaVinci Resolve", "MCP", "Remotion", "Video editing"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Showcase website — Takeaway restaurant",
        description:
          "The website of a small roast-chicken takeaway restaurant in the Var: the menu, opening hours, address and everything it needs to show up well on Google.\n\nI also prepared a month of Instagram and TikTok post ideas for the restaurant, with what to film and what to write.",
        tags: ["HTML", "CSS", "Node.js", "Schema.org", "Local SEO", "Netlify"],
        repo: "#",
        demo: "#",
      },
    ],
  },
  research: {
    title: "Research",
    subtitle: "My work on document classification and spatiotemporal data.",
    items: [
      {
        title: "Semantic-based categorization of scientific papers",
        description:
          "I studied how semantic relationships between scientific articles can be used to group them by topic and organise a corpus.",
        paper: "#",
        repo: "#",
      },
      {
        title: "Co-clustering of spatio-temporal data",
        description:
          "I studied co-clustering to group data while taking both location and change over time into account.",
        paper: "#",
        repo: "#",
      },
    ],
  },
  contact: {
    title: "Contact",
    subtitle:
      "For a role, a project or a question about my work, you can reach me by email or on LinkedIn.",
    cards: [
      {
        label: "Email",
        value: "libasselaye01@gmail.com",
        href: "mailto:libasselaye01@gmail.com",
      },
      {
        label: "Phone",
        value: "+33 6 51 98 36 14",
        href: "tel:+33651983614",
      },
      {
        label: "Location",
        value: "PACA Region, France",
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
    title: "Write me",
    subtitle: "Tell me a little about your request.",
    fields: {
      name: "Your name",
      email: "Your email",
      message: "Your message",
    },
    subject: "Portfolio contact",
    submit: "Send message",
    helper: "You can also email me directly.",
  },
  footer: {
    text: "© 2026 Mame Libasse Mboup. All rights reserved.",
    marquee: "Contact me",
  },
  ui: {
    themeToggle: "Toggle theme",
    themeOptions: {
      light: "Light",
      dark: "Dark",
    },
    menuToggle: "Toggle menu",
    heroProfile: {
      kicker: "Profile",
      title: "Applied data engineering",
      labels: {
        company: "Company",
        location: "Location",
        email: "Email",
        phone: "Phone",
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
      profile: "Profile",
      experience: "Experience",
      timeline: "Timeline",
      skills: "Skills",
      work: "Work",
      papers: "Papers",
      details: "Details",
      message: "Message",
    },
    strengthsTitle: "Areas of work",
    writeCardTitle: "Write to me",
    buttons: {
      repo: "Repo",
      demo: "Demo",
      paper: "Paper",
    },
  },
};

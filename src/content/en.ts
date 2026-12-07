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
      "LibOrga is my app for organising tasks with the Eisenhower matrix. The idea: each task is sorted by two questions, is it urgent, is it important? That gives four boxes, which tell you straight away what to do first and what can wait. You move a task from one box to another with a single gesture, and the “Today” view shows the task at hand, the rest of the day and an hour-by-hour plan.\n\nTo add a task, I just type a sentence like “call the garage tomorrow” and the app picks up the date and the priority. I can also take a photo of a paper list, even a handwritten one, and it suggests tasks for me to confirm. A timer helps me stay focused, notifications remind me of what is coming up, and every Sunday a review shows me what I got done during the week.\n\nIt installs on a phone like a real app, and I moved it to my own server so it no longer depends on outside services.",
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
          "Libfuel is my food tracking app. I log what I eat throughout the day, and it shows me how many calories I have left, broken down into protein, carbs and fat.\n\nTo add a food, I have a choice: search for it in the CIQUAL and Open Food Facts databases, scan its barcode, or take a photo of my plate so an AI can estimate what is on it and how much. I can also save my recipes so I don’t have to enter everything again.\n\nMy calorie target is calculated from my profile and updates every time I weigh myself. The weekly stats and the weight curve help me see whether my habits are heading in the right direction. The app was first called LibCalPilot.",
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
          "LibLeadIN is a prospecting tool for finding new clients. I describe the companies I am looking for, and it finds the people to contact and gathers their details.\n\nBased on what it has learned about each prospect, it writes a personalised message that I can read and edit before sending. Everything is stored in a spreadsheet, and a dashboard shows me where each contact stands and what has happened recently.\n\nBehind the scenes, four n8n automations share the work: research, email drafting, sending and contact tracking.",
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
          "I built LibJobPilot during my search for a job in data and AI, to save time sorting through offers. It collects listings from LinkedIn, Indeed and Glassdoor, then an AI compares them with my profile and tells me which ones are really worth it.\n\nI then follow each application on a board, from sending it to getting an answer, along with the follow-ups to do. On Indeed and Glassdoor, some application steps even fill themselves in.",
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
          "LiBrain is my personal cockpit: a single app that brings together my finances, the invoicing for my freelance work, my email, my calendar, my LibOrga tasks and the status of my server. The “Today” screen shows me at a glance my cash position, what is still to be paid and what is coming up, and a summary arrives on my phone every morning.\n\nI can also talk to it. If I ask “how much did I spend on groceries this month?”, it looks for the answer in my data and shows me where it comes from. It sorts my email every fifteen minutes, suggests replies and prepares my invoices as PDFs, ready to send from Gmail. But the AI only makes suggestions: nothing is sent or paid without my approval.\n\nThis is the second version. The first one was built on n8n automations; this one is a real app that installs on my Mac, iPad and iPhone.",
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
          "This is the site you are reading. It presents my background, my experience and my projects, in both French and English.\n\nAn AI assistant can answer visitors’ questions about my profile, and the contact form sends messages straight to my inbox. The site runs on my own server and updates as soon as I publish a change.",
        tags: ["React", "Vite", "Tailwind", "n8n", "Docker", "Nginx", "CI/CD"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Data extraction with n8n and DeepSeek",
        description:
          "A lot of information arrives in PDFs or emails, and copying it out by hand takes time. These automations read those documents, extract the requested information and file it neatly in a Google Sheet.\n\nThe DeepSeek AI reads the content and n8n chains the steps together. If a document fails, I get an alert so I can check what went wrong.",
        tags: ["n8n", "DeepSeek", "Agentic AI", "PDF", "Google Sheets"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Importing healthcare data into MariaDB",
        description:
          "A Python script that loads health data, delivered as CSV files, into a MariaDB database. The files don’t always match the database format, so the script adapts them, cleans the values, handles duplicates and spots inconsistencies before loading. It runs on a Linux server.",
        tags: ["Python", "MariaDB", "CSV", "ETL", "Linux"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Generating advertising videos",
        description:
          "An automation that produces advertising videos with AI. It generates the video with fal.ai and writes its title with OpenAI.\n\nA generation can take a while, so the workflow waits for it to finish, drops the video into Google Drive and logs the result in a spreadsheet. No more checking on each request by hand.",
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
          "This automation creates images for an online shop’s products. It starts from a product’s details in a Google Sheet and asks Gemini Imagen to generate a picture.\n\nOnce the image is ready, it saves it to Google Drive and adds its link to the product’s row. That way, images for a whole catalogue can be prepared without making them one by one.",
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
          "A small form for editing images with AI. You send one or more images with an instruction, such as “replace the background with a beach”, and a Google AI Studio model sends back the edited images. The n8n automation takes care of preparing the files and calling the model.",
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
          "Aide-moi is a simple app: you describe a problem in a form and an AI, DeepSeek, suggests an answer.\n\nAbove all, it is the project where I learned how a web interface talks to a server: how the request leaves the browser, how the server answers, and how to make a service running on my own computer reachable.",
        tags: ["React", "TypeScript", "n8n", "Cloudflare Tunnel", "DeepSeek"],
        repo: "#",
        demo: "#",
      },
      {
        title: "AI assistant on Telegram",
        description:
          "A Telegram assistant you write to as you would to a colleague. You ask it for information or an action; the AI understands the request, fetches the data from the company’s management software or triggers the action in Google tools, then replies right in the chat.",
        tags: ["Telegram", "n8n", "Grok API", "Webhooks", "Automation"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Decision trees and random forests",
        description:
          "A machine learning project in which I programmed decision trees and random forests myself in Python. I then compared their results to understand when one does better than the other.",
        tags: ["Python", "ML", "Decision Trees", "Random Forests"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Research communities in DBLP",
        description:
          "DBLP lists millions of computer science publications. From the links between researchers, I built a graph and looked for communities, meaning groups that are closely connected. Python visualisations make it possible to explore these groups and what links them.",
        tags: ["Graphs", "Visualization", "Python"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Clustering automotive data",
        description:
          "Working with a car dataset, I used principal component analysis to summarise their many characteristics, then clustering to group together models that are alike.",
        tags: ["PCA", "Clustering", "Multivariate Analysis"],
        repo: "#",
        demo: "#",
      },
      {
        title: "World Happiness Report analysis with SAS",
        description:
          "The World Happiness Report ranks countries every year by how happy their people are. I explored this data with SAS and presented the results in a report that puts them in context.",
        tags: ["SAS", "Statistics", "BI"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Exploratory analysis with Python",
        description:
          "An exploration of several datasets with Python and Pandas. I look at how each variable is spread and how they relate to one another, then sum up what I learned.",
        tags: ["EDA", "Python", "Pandas"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Undergraduate project — Quiz application",
        description:
          "My final undergraduate project: a quiz app. It draws questions from a database, keeps score as you answer and shows the results at the end. It was a chance to build both the interface and the data side.",
        tags: ["Fullstack", "UX", "Data"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Knowledge — Private tutoring",
        description:
          "Knowledge is a platform for private tutoring. Teachers plan their lessons, share resources, set homework and follow each student’s progress, skill by skill. Students, parents and teachers each have their own space, and it is the parent who creates and manages a minor child’s account.\n\nIt also helps families find a teacher: a public page lets them search by subject, compare profiles, prices and reviews, then send a request. For homework and resources, you can attach a file, a link or a document already in the app.",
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
          "I built LibTicket to keep track of requests from clients whose projects I manage, without email threads scattering everywhere. For each project, I send an invitation link: the client opens it, enters their name, and that’s it, no password to create. They can then report a bug or make a request, with screenshots.\n\nOn my side, I sort the tickets, assign them and move them along a five-column board, from “New” to “Done”. The client follows the progress and can act on their project’s tickets, and the history keeps the date and time of every change. The data is backed up every night.",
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
          "The starting idea: to have my own Higgsfield. That kind of platform brings the best AI models for creating images and videos together; I wanted a studio of my own, running on my machine, connected directly to Gemini, OpenAI, Claude and Kling with my own keys, where I stay in control of what I spend. I started OpenStudio in October, then gradually brought it closer to what Higgsfield offers, with my own design.\n\nToday, you can write a prompt from presets, compare several takes side by side, keep the same character from one image to the next and put shots together in a storyboard. A “Shorts” studio takes a short video through six steps, from script to final edit, with voice and music; an audio studio creates voices and music, and an avatar mode makes a character speak.\n\nSince every generation costs money, the app shows the price before starting and blocks anything over budget. By default, it runs with a simulated provider, so it can be tested without spending anything.",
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
          "LibMedoc, called Aminteu by the family who uses it, meets a real need: several people look after a relative’s medication and oxygen, and everyone needs to know who gave what, and when. Each person logs in with their own code; when someone ticks a dose, every phone updates straight away. If a dose is late, a notification alerts the family.\n\nAppointments and medical tests have their own tab, with reminders, and anyone can leave a note on a dose. Nothing is erased: a mistake is cancelled with a reason, and everything stays in the log, signed and timestamped. The same dose can’t be recorded twice, and two oxygen sessions can’t overlap.",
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
          "Praxio was built for a training organisation that works with healthcare professionals. Its goal: to build a national register of practitioners by cross-checking several public sources, such as the RPPS and the MSSanté directory. For each piece of information, you know where it comes from, when it was checked and how reliable it is.\n\nThe tricky part is that the same practitioner often appears in several sources: the app matches these records, and a dashboard lets you review the matches. Each sales rep has their own portfolio, set by profession and area, with exports and a tracking screen.",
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
          "I designed the mock-up of the new website for a shop that rents and sells medical equipment. The client wanted to get straight to the point: a short menu, no repetitive text and, for each product, what it is actually for.\n\nThe site has 25 pages, including thirteen product categories and advice articles. On the home page, a cutaway house is shown in 3D.",
        tags: ["HTML", "CSS", "JavaScript", "three.js", "Python", "Netlify"],
        repo: "#",
        demo: "#",
      },
      {
        title: "SerenityRituals — Landing page",
        description:
          "The landing page of an energy healing practitioner. It introduces the practitioner, her services, how a session works, testimonials and answers to common questions.\n\nVisitors can book a session right from the page, through Calendly. The site is deliberately light: a single page, with no build tool.",
        tags: ["React 18", "Babel Standalone", "HTML", "CSS", "Calendly"],
        repo: "https://github.com/libasselaye/serenityrituals",
        demo: "#",
      },
      {
        title: "Daily AI news digest with n8n",
        description:
          "I make short videos about AI, and keeping up with the news every day takes time. This automation does it for me: every morning at 6:30, it reads what happened in the last 24 hours on official blogs, release notes, Reddit, YouTube and Hacker News. It drops duplicates and anything I have already received, then ranks topics by how much interest they are getting.\n\nAround 7am, I get five video ideas by email or on Telegram, each with a summary, a “real or hype” verdict, two hooks and a 45 to 60-second outline. Every idea cites its sources, which stops the AI from making up a link.",
        tags: ["n8n", "Claude API", "LiteLLM", "RSS", "Reddit", "YouTube", "Hacker News", "Telegram", "Gmail"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Short-form video production with HyperFrames",
        description:
          "For my videos about AI, I broke down a reel format that works: the hook in the first seconds, the pacing, the visuals that appear while I talk and the captions. I turned it into my own method, with a script template, captioning rules and a checklist before publishing.\n\nI then made a one-minute presentation video with HyperFrames, a tool that turns animated web pages into video. I can polish it in DaVinci Resolve, which I drive directly from Claude.",
        tags: ["HyperFrames", "HTML", "DaVinci Resolve", "MCP", "Remotion", "Video editing"],
        repo: "#",
        demo: "#",
      },
      {
        title: "Showcase website — Takeaway restaurant",
        description:
          "The website of a small roast-chicken takeaway restaurant in the Var. All the content, from the menu to the opening hours, lives in a single file: editing it is enough to regenerate the pages, and the information is laid out so that Google understands it well.\n\nI also helped the restaurant beyond the website: a guide for its Google Business profile, and a thirty-day calendar of Instagram and TikTok posts, with the idea to film, the hook and the caption for each day.",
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

# LOT descriptions-naturelles — Réécrire les descriptions des projets dans un ton simple

**Branche :** `feat/descriptions-naturelles`, créée par le lead dev depuis `main` à `00831ef`.

## Le besoin

L'utilisateur trouve les descriptions des projets trop « robotiques » : trop de détails techniques, des phrases lourdes. Il veut un ton naturel et simple, qui décrit juste ce que fait chaque application. Les outils utilisés restent visibles dans les `tags`, qui ne changent pas.

## L'état actuel

- `src/content/fr.ts` et `src/content/en.ts` : `projects.subtitle` (ligne ~225) et `projects.items` (29 fiches, indices 0 à 28, même ordre dans les deux langues). Chaque fiche a `title`, `description` (paragraphes séparés par `\n\n`), `tags`, `repo`, `demo`.

## Fichiers autorisés

**Modifier :**
- `src/content/fr.ts`
- `src/content/en.ts`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

Pour chaque indice ci-dessous, remplacer **uniquement** la valeur de `description` par le texte donné, à la lettre (apostrophes typographiques `’`, guillemets `« »` et `“ ”` compris). Le symbole `¶` marque une séparation de paragraphes : l'écrire `\n\n` dans la chaîne. Ne rien changer à `title`, `tags`, `repo`, `demo`, ni à l'ordre des fiches.

### 0. `projects.subtitle`

- FR : `Des applications personnelles, des automatisations et des travaux d’analyse. Chaque fiche explique simplement ce que fait le projet.`
- EN : `Personal applications, automations and data analysis projects. Each overview simply explains what the project does.`

### Indice 0 — LibOrga

- FR : `LibOrga m’aide à organiser mes tâches. Je les range selon leur urgence et leur importance, je vois ce que j’ai à faire dans la journée et je fais le point chaque dimanche.¶Pour aller vite, je peux écrire une tâche comme une phrase, par exemple « appeler le garage demain », ou prendre en photo une liste papier : l’application la transforme en tâches. Elle s’installe sur le téléphone et m’envoie des rappels.`
- EN : `LibOrga helps me organise my tasks. I sort them by urgency and importance, see what I have to do today and take stock every Sunday.¶To save time, I can type a task as a sentence, such as “call the garage tomorrow”, or take a photo of a paper list, and the app turns it into tasks. It installs on my phone and sends me reminders.`

### Indice 1 — Libfuel

- FR : `Libfuel sert à suivre ce que je mange. Je note mes repas et l’application compte les calories, les protéines, les glucides et les lipides de la journée. Je peux chercher un aliment, scanner un code-barres ou simplement prendre mon assiette en photo.¶Je peux aussi enregistrer mes recettes, suivre mon poids et voir ma moyenne de la semaine. Mon objectif de calories s’ajuste tout seul quand mon poids change.`
- EN : `Libfuel keeps track of what I eat. I log my meals and the app counts the day’s calories, protein, carbs and fat. I can search for a food, scan a barcode or just take a photo of my plate.¶I can also save my recipes, track my weight and see my weekly average. My calorie target adjusts on its own when my weight changes.`

### Indice 2 — LibLeadIN

- FR : `LibLeadIN m’aide à trouver des clients. Je cherche des entreprises, l’application retrouve les bonnes personnes à contacter et leur adresse mail, puis prépare un message personnalisé pour chacune.¶Je relis chaque message avant de l’envoyer, et un tableau de bord me montre où en est chaque contact.`
- EN : `LibLeadIN helps me find clients. I search for companies, the app finds the right people to contact and their email address, then drafts a personalised message for each of them.¶I read every message before it goes out, and a dashboard shows me where each contact stands.`

### Indice 3 — LibJobPilot

- FR : `LibJobPilot m’a aidé à chercher un emploi en data et en IA. Il rassemble les offres de LinkedIn, Indeed et Glassdoor et me dit lesquelles correspondent le mieux à mon profil.¶Je suis mes candidatures et mes relances sur un tableau, et une partie des formulaires de candidature se remplit automatiquement.`
- EN : `LibJobPilot helped me look for a job in data and AI. It gathers offers from LinkedIn, Indeed and Glassdoor and tells me which ones best match my profile.¶I follow my applications and follow-ups on a board, and some of the application forms fill themselves in.`

### Indice 4 — LiBrain

- FR : `LiBrain, c’est mon tableau de bord personnel. Il regroupe au même endroit mes comptes, mes factures de freelance, mes mails, mon agenda et mes tâches. Chaque matin, il m’envoie un résumé de la journée.¶Je peux aussi lui poser des questions, comme « combien j’ai dépensé en courses ce mois-ci ? », et il me répond en montrant d’où vient l’information. Il trie mes mails, propose des réponses et prépare mes factures, mais rien ne part sans mon accord.`
- EN : `LiBrain is my personal dashboard. It brings my accounts, freelance invoices, email, calendar and tasks together in one place. Every morning, it sends me a summary of the day.¶I can also ask it questions, like “how much did I spend on groceries this month?”, and it answers while showing where the information comes from. It sorts my email, suggests replies and prepares my invoices, but nothing goes out without my approval.`

### Indice 5 — Portfolio

- FR : `Le site que vous êtes en train de lire. Il présente mon parcours et mes projets, en français et en anglais.¶Un assistant IA répond aux questions des visiteurs, et le formulaire de contact m’envoie directement les messages par mail.`
- EN : `The site you are reading. It presents my background and my projects, in French and English.¶An AI assistant answers visitors’ questions, and the contact form sends messages straight to my inbox.`

### Indice 6 — Extraction de données

- FR : `Ces automatisations lisent des PDF et des mails, en sortent les informations utiles et les rangent dans un tableau Google Sheets. Si un document pose problème, je reçois une alerte.`
- EN : `These automations read PDFs and emails, pull out the useful information and put it in a Google Sheet. If a document causes a problem, I get an alert.`

### Indice 7 — Import de données de santé

- FR : `Un script qui importe des fichiers de données de santé dans une base de données. Avant l’import, il nettoie les valeurs, retire les doublons et met de côté les lignes incohérentes.`
- EN : `A script that loads health data files into a database. Before loading them, it cleans the values, removes duplicates and sets aside inconsistent rows.`

### Indice 8 — Vidéos publicitaires

- FR : `Une automatisation qui crée des vidéos publicitaires avec l’IA. Elle génère la vidéo et son titre, la range dans Google Drive et note le résultat dans un tableau, sans que j’aie à surveiller chaque étape.`
- EN : `An automation that creates advertising videos with AI. It generates the video and its title, saves it to Google Drive and logs the result in a spreadsheet, so I don’t have to watch every step.`

### Indice 9 — Visuels e-commerce

- FR : `À partir de la fiche d’un produit dans un tableau, cette automatisation crée une image du produit avec l’IA, l’enregistre dans Google Drive et ajoute son lien au tableau.`
- EN : `Starting from a product’s details in a spreadsheet, this automation creates a product image with AI, saves it to Google Drive and adds its link to the sheet.`

### Indice 10 — Retouche d’images

- FR : `Un petit formulaire où l’on envoie une ou plusieurs images avec une consigne, par exemple « change le fond », et l’IA renvoie les images retouchées.`
- EN : `A small form where you send one or more images with an instruction, such as “change the background”, and the AI sends back the edited images.`

### Indice 11 — Aide-moi

- FR : `Aide-moi est une application toute simple : on décrit son problème et une IA propose une solution. C’est le projet qui m’a appris à faire communiquer une interface web avec un serveur.`
- EN : `Aide-moi is a very simple app: you describe your problem and an AI suggests a solution. It is the project where I learned how to connect a web interface to a server.`

### Indice 12 — Assistant Telegram

- FR : `Un assistant sur Telegram, à qui l’on écrit comme à une personne. Il comprend la demande, va chercher l’information dans le logiciel de gestion de l’entreprise ou lance l’action demandée, puis répond dans la conversation.`
- EN : `A Telegram assistant you write to as you would to a person. It understands the request, looks up the information in the company’s management software or carries out the action, then replies in the chat.`

### Indice 13 — Arbres de décision

- FR : `Un projet d’apprentissage automatique : j’ai programmé des arbres de décision et des forêts aléatoires, puis comparé leurs résultats.`
- EN : `A machine learning project: I programmed decision trees and random forests, then compared their results.`

### Indice 14 — DBLP

- FR : `À partir de DBLP, une base de publications scientifiques, j’ai repéré des groupes de chercheurs liés entre eux et je les ai représentés sous forme de graphes.`
- EN : `Using DBLP, a database of scientific publications, I found groups of connected researchers and drew them as graphs.`

### Indice 15 — Données automobiles

- FR : `J’ai étudié un jeu de données sur des voitures pour regrouper les modèles qui se ressemblent.`
- EN : `I studied a car dataset to group together models that are alike.`

### Indice 16 — World Happiness Report

- FR : `J’ai analysé les données du World Happiness Report avec SAS et présenté les résultats dans un rapport.`
- EN : `I analysed the World Happiness Report data with SAS and presented the results in a report.`

### Indice 17 — Analyse exploratoire

- FR : `J’explore plusieurs jeux de données avec Python pour voir comment les variables se répartissent et comment elles sont liées, puis je résume ce que j’ai trouvé.`
- EN : `I explore several datasets with Python to see how the variables are spread and how they relate to each other, then I sum up what I found.`

### Indice 18 — Application de quiz

- FR : `Pour mon projet de fin de licence, j’ai créé une application de quiz : on répond aux questions, le score se calcule et les résultats s’affichent à la fin.`
- EN : `For my final undergraduate project, I built a quiz app: you answer the questions, the score is calculated and the results are shown at the end.`

### Indice 19 — Knowledge

- FR : `Knowledge accompagne les cours particuliers. Le professeur planifie ses cours, donne des devoirs, partage des documents et suit les progrès de chaque élève. Élèves et parents ont chacun leur espace, et un parent gère le compte de son enfant.¶L’application sert aussi à trouver un professeur : les familles comparent les profils par matière, tarif et avis, puis envoient une demande.`
- EN : `Knowledge supports private tutoring. The teacher plans lessons, sets homework, shares documents and follows each student’s progress. Students and parents each have their own space, and a parent manages their child’s account.¶The app also helps families find a teacher: they compare profiles by subject, price and reviews, then send a request.`

### Indice 20 — LibTicket

- FR : `LibTicket me sert à suivre les demandes des clients dont je gère les projets. J’envoie un lien à un client : il l’ouvre, donne son nom et peut signaler un bug ou faire une demande, captures d’écran à l’appui, sans créer de mot de passe.¶De mon côté, je trie les demandes et les fais avancer sur un tableau, de « Nouveau » à « Terminé ». Le client voit où en est chaque ticket, et chaque changement reste dans l’historique.`
- EN : `LibTicket helps me keep track of requests from clients whose projects I manage. I send a client a link: they open it, enter their name and can report a bug or make a request, with screenshots, without creating a password.¶On my side, I sort the requests and move them along a board, from “New” to “Done”. The client can see where each ticket stands, and every change stays in the history.`

### Indice 21 — OpenStudio

- FR : `OpenStudio est mon studio pour créer des images et des vidéos avec l’IA. J’y écris une idée, je génère plusieurs versions, je les compare, je garde les mêmes personnages d’une image à l’autre et j’assemble les plans d’une vidéo.¶Un espace dédié aux vidéos courtes m’accompagne du script jusqu’au montage final, avec la voix et la musique. Avant chaque génération, l’application affiche ce qu’elle va coûter, et un budget maximum évite les mauvaises surprises.`
- EN : `OpenStudio is my studio for creating images and videos with AI. I write an idea, generate several versions, compare them, keep the same characters from one image to the next and put the shots of a video together.¶A space for short videos takes me from the script to the final edit, with voice and music. Before each generation, the app shows what it will cost, and a spending cap prevents nasty surprises.`

### Indice 22 — LibMedoc (Aminteu)

- FR : `LibMedoc, qui s’appelle Aminteu pour la famille qui l’utilise, aide plusieurs personnes à s’occuper ensemble des médicaments d’un proche. Quand quelqu’un donne un médicament, il le coche, et tout le monde le voit aussitôt sur son téléphone. Si une prise est oubliée, une notification le rappelle.¶L’application suit aussi les séances d’oxygène, les rendez-vous médicaux et les examens. Chacun peut laisser un mot, et tout ce qui a été fait reste visible dans un journal.`
- EN : `LibMedoc, called Aminteu by the family who uses it, helps several people look after a relative’s medication together. When someone gives a dose, they tick it, and everyone sees it straight away on their phone. If a dose is missed, a notification is sent as a reminder.¶The app also tracks oxygen sessions, medical appointments and tests. Anyone can leave a note, and everything that has been done stays visible in a log.`

### Indice 23 — Praxio

- FR : `Praxio a été réalisé pour un organisme de formation qui s’adresse aux professionnels de santé. L’application rassemble les praticiens de toute la France à partir de plusieurs annuaires publics, et indique d’où vient chaque information et quand elle a été vérifiée.¶Chaque commercial y retrouve les praticiens de son secteur, peut les exporter et suit son activité.`
- EN : `Praxio was built for a training organisation that works with healthcare professionals. The app gathers practitioners from across France using several public directories, and shows where each piece of information comes from and when it was checked.¶Each sales rep finds the practitioners in their area, can export them and keeps track of their activity.`

### Indice 24 — Site de matériel médical

- FR : `J’ai conçu la maquette du nouveau site d’un magasin qui loue et vend du matériel médical. Le client voulait un site simple et direct : un menu court et, pour chaque produit, à quoi il sert.¶On y trouve treize catégories de produits et des articles de conseils, et l’accueil montre une maison en 3D.`
- EN : `I designed the mock-up of the new website for a shop that rents and sells medical equipment. The client wanted a simple, straightforward site: a short menu and, for each product, what it is for.¶It has thirteen product categories and advice articles, and the home page shows a house in 3D.`

### Indice 25 — SerenityRituals

- FR : `La page de présentation d’une praticienne en harmonisation énergétique. Elle présente son approche, le déroulement d’une séance et des témoignages, répond aux questions fréquentes et permet de prendre rendez-vous en ligne.`
- EN : `The landing page of an energy healing practitioner. It presents her approach, how a session works and testimonials, answers common questions and lets visitors book an appointment online.`

### Indice 26 — Veille IA

- FR : `Chaque matin, cette automatisation lit l’actualité de l’IA des dernières 24 heures sur des blogs, Reddit, YouTube et Hacker News, et garde les sujets dont on parle le plus.¶Vers 7 h, je reçois par mail ou sur Telegram cinq idées de vidéos courtes, chacune avec un résumé, deux accroches et un plan. Chaque idée cite ses sources, pour que je puisse vérifier.`
- EN : `Every morning, this automation reads the last 24 hours of AI news on blogs, Reddit, YouTube and Hacker News, and keeps the topics people talk about most.¶Around 7am, I get five short-video ideas by email or on Telegram, each with a summary, two hooks and an outline. Every idea cites its sources, so I can check them.`

### Indice 27 — Vidéos courtes

- FR : `Pour mes vidéos sur l’IA, j’ai étudié des reels qui marchent bien (l’accroche, le rythme, les sous-titres) et j’en ai tiré une méthode pour écrire et monter les miens.¶J’ai ensuite réalisé une vidéo de présentation d’une minute à partir de pages web animées, que je peux retoucher dans DaVinci Resolve.`
- EN : `For my videos about AI, I studied reels that work well (the hook, the pacing, the captions) and turned it into a method for writing and editing my own.¶I then made a one-minute presentation video from animated web pages, which I can fine-tune in DaVinci Resolve.`

### Indice 28 — Restaurant à emporter

- FR : `Le site d’un petit restaurant de poulet rôti à emporter dans le Var : le menu, les horaires, l’adresse, et tout ce qu’il faut pour bien apparaître sur Google.¶J’ai aussi préparé pour le restaurant un mois d’idées de publications Instagram et TikTok, avec ce qu’il faut filmer et le texte à écrire.`
- EN : `The website of a small roast-chicken takeaway restaurant in the Var: the menu, opening hours, address and everything it needs to show up well on Google.¶I also prepared a month of Instagram and TikTok post ideas for the restaurant, with what to film and what to write.`

## Hors périmètre

- Ne pas toucher aux titres, tags, liens, à l’ordre des fiches, aux autres sections (`about`, `experience`, `research`…), ni à `editorial.ts`, aux composants ou aux images.

## Critères d'acceptation

- [ ] Les 29 descriptions et le `subtitle` des projets correspondent à la spécification, à la lettre, en FR et en EN.
- [ ] `projects.items` compte toujours 29 fiches dans chaque langue ; `title`, `tags`, `repo`, `demo` inchangés.
- [ ] Seuls `src/content/fr.ts` et `src/content/en.ts` sont modifiés.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- Un court script qui importe ou lit les deux fichiers et compte 29 fiches par langue.

## Rapport attendu

~~~
## Lot descriptions-naturelles — Réécrire les descriptions des projets

### Fichiers créés
- chemin — une ligne : ce qu'il contient

### Fichiers modifiés
- chemin — une ligne : ce qui a changé

### Écarts à la spécification
<Tout point non suivi à la lettre, et pourquoi. « Aucun » sinon.>

### Points d'attention pour le lead dev
<Régression possible, doute, décision prise seul. « Aucun » sinon.>

### Vérifications
- <commande> : OK / ÉCHEC (+ sortie si échec)
~~~

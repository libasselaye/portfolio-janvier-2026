# LOT descriptions-detaillees — Des descriptions de projets plus parlantes

**Branche :** `feat/descriptions-naturelles`, à `92efe73`.

## Le besoin

Le lot précédent a rendu les descriptions des projets simples, mais l'utilisateur les trouve maintenant trop courtes. Il veut des textes un peu plus développés, toujours naturels, qui expliquent le projet : par exemple le principe de la matrice d'Eisenhower pour LibOrga, ou l'histoire d'OpenStudio (reproduire son propre Higgsfield).

## L'état actuel

- `src/content/fr.ts` et `src/content/en.ts` : `projects.items` (29 fiches, indices 0 à 28, même ordre dans les deux langues). Chaque fiche a `title`, `description` (paragraphes séparés par `\n\n`), `tags`, `repo`, `demo`.

## Fichiers autorisés

**Modifier :**
- `src/content/fr.ts`
- `src/content/en.ts`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

Pour chaque indice ci-dessous, remplacer **uniquement** la valeur de `description` par le texte donné, à la lettre (apostrophes typographiques `’`, guillemets `« »` et `“ ”` compris). Le symbole `¶` marque une séparation de paragraphes : l'écrire `\n\n` dans la chaîne. Ne rien changer à `title`, `tags`, `repo`, `demo`, à `projects.subtitle`, ni à l'ordre des fiches.

### Indice 0 — LibOrga

- FR : `LibOrga, c’est mon application pour organiser mes tâches avec la matrice d’Eisenhower. Le principe : chaque tâche est rangée selon deux questions, est-elle urgente, est-elle importante ? Cela donne quatre cases, qui disent tout de suite quoi faire en premier et quoi remettre à plus tard. On déplace une tâche d’une case à l’autre d’un geste, et la vue « Aujourd’hui » montre la tâche du moment, la suite de la journée et le planning heure par heure.¶Pour noter une tâche, j’écris simplement une phrase comme « appeler le garage demain » : l’application reconnaît la date et la priorité. Je peux aussi prendre en photo une liste papier, même écrite à la main, et elle me propose les tâches à valider. Un minuteur m’aide à rester concentré, des notifications me rappellent ce qui arrive, et chaque dimanche un bilan me montre ce que j’ai accompli dans la semaine.¶Elle s’installe sur le téléphone comme une vraie application, et je l’ai déplacée sur mon propre serveur pour ne plus dépendre de services extérieurs.`
- EN : `LibOrga is my app for organising tasks with the Eisenhower matrix. The idea: each task is sorted by two questions, is it urgent, is it important? That gives four boxes, which tell you straight away what to do first and what can wait. You move a task from one box to another with a single gesture, and the “Today” view shows the task at hand, the rest of the day and an hour-by-hour plan.¶To add a task, I just type a sentence like “call the garage tomorrow” and the app picks up the date and the priority. I can also take a photo of a paper list, even a handwritten one, and it suggests tasks for me to confirm. A timer helps me stay focused, notifications remind me of what is coming up, and every Sunday a review shows me what I got done during the week.¶It installs on a phone like a real app, and I moved it to my own server so it no longer depends on outside services.`

### Indice 1 — Libfuel

- FR : `Libfuel est mon application de suivi alimentaire. Je note ce que je mange au fil de la journée, et elle me montre combien de calories il me reste, avec le détail des protéines, des glucides et des lipides.¶Pour ajouter un aliment, j’ai le choix : le chercher dans les bases CIQUAL et Open Food Facts, scanner son code-barres, ou prendre mon assiette en photo pour qu’une IA estime ce qu’elle contient et en quelle quantité. Je peux aussi enregistrer mes recettes pour ne pas tout ressaisir.¶Mon objectif de calories est calculé à partir de mon profil et se met à jour à chaque pesée. Les statistiques de la semaine et la courbe de poids m’aident à voir si mes habitudes vont dans le bon sens. L’application s’appelait d’abord LibCalPilot.`
- EN : `Libfuel is my food tracking app. I log what I eat throughout the day, and it shows me how many calories I have left, broken down into protein, carbs and fat.¶To add a food, I have a choice: search for it in the CIQUAL and Open Food Facts databases, scan its barcode, or take a photo of my plate so an AI can estimate what is on it and how much. I can also save my recipes so I don’t have to enter everything again.¶My calorie target is calculated from my profile and updates every time I weigh myself. The weekly stats and the weight curve help me see whether my habits are heading in the right direction. The app was first called LibCalPilot.`

### Indice 2 — LibLeadIN

- FR : `LibLeadIN est un outil de prospection pour trouver de nouveaux clients. Je lui décris les entreprises que je cherche, il trouve les personnes à contacter et récupère leurs coordonnées.¶À partir de ce qu’il a appris sur chaque prospect, il rédige un message personnalisé que je peux relire et modifier avant l’envoi. Tout est enregistré dans un tableau, et un tableau de bord me montre où en est chaque contact et ce qui s’est passé récemment.¶En coulisses, quatre automatisations n8n se partagent le travail : la recherche, la préparation des mails, l’envoi et le suivi des contacts.`
- EN : `LibLeadIN is a prospecting tool for finding new clients. I describe the companies I am looking for, and it finds the people to contact and gathers their details.¶Based on what it has learned about each prospect, it writes a personalised message that I can read and edit before sending. Everything is stored in a spreadsheet, and a dashboard shows me where each contact stands and what has happened recently.¶Behind the scenes, four n8n automations share the work: research, email drafting, sending and contact tracking.`

### Indice 3 — LibJobPilot

- FR : `J’ai créé LibJobPilot pendant ma recherche d’emploi en data et en IA, pour gagner du temps sur le tri des offres. Il récupère les annonces de LinkedIn, Indeed et Glassdoor, puis une IA les compare à mon profil et me dit lesquelles valent vraiment la peine.¶Je suis ensuite chaque candidature sur un tableau, de l’envoi jusqu’à la réponse, avec les relances à faire. Sur Indeed et Glassdoor, certaines étapes de candidature se remplissent même automatiquement.`
- EN : `I built LibJobPilot during my search for a job in data and AI, to save time sorting through offers. It collects listings from LinkedIn, Indeed and Glassdoor, then an AI compares them with my profile and tells me which ones are really worth it.¶I then follow each application on a board, from sending it to getting an answer, along with the follow-ups to do. On Indeed and Glassdoor, some application steps even fill themselves in.`

### Indice 4 — LiBrain

- FR : `LiBrain, c’est mon cockpit personnel : une seule application qui regroupe mes finances, la facturation de mon activité de freelance, mes mails, mon agenda, mes tâches LibOrga et l’état de mon serveur. L’écran « Aujourd’hui » me montre en un coup d’œil ma trésorerie, ce qui reste à encaisser et ce qui m’attend, et un résumé arrive chaque matin sur mon téléphone.¶Je peux aussi lui parler. Si je demande « combien j’ai dépensé en courses ce mois-ci ? », il va chercher la réponse dans mes données et me montre d’où elle vient. Il trie mes mails tous les quarts d’heure, me propose des réponses et prépare mes factures en PDF, prêtes à partir depuis Gmail. Mais l’IA ne fait que proposer : rien n’est envoyé ni payé sans mon accord.¶C’est la deuxième version. La première reposait sur des automatisations n8n ; celle-ci est une vraie application, qui s’installe sur mon Mac, mon iPad et mon iPhone.`
- EN : `LiBrain is my personal cockpit: a single app that brings together my finances, the invoicing for my freelance work, my email, my calendar, my LibOrga tasks and the status of my server. The “Today” screen shows me at a glance my cash position, what is still to be paid and what is coming up, and a summary arrives on my phone every morning.¶I can also talk to it. If I ask “how much did I spend on groceries this month?”, it looks for the answer in my data and shows me where it comes from. It sorts my email every fifteen minutes, suggests replies and prepares my invoices as PDFs, ready to send from Gmail. But the AI only makes suggestions: nothing is sent or paid without my approval.¶This is the second version. The first one was built on n8n automations; this one is a real app that installs on my Mac, iPad and iPhone.`

### Indice 5 — Portfolio

- FR : `C’est le site que vous êtes en train de lire. Il présente mon parcours, mes expériences et mes projets, en français comme en anglais.¶Un assistant IA peut répondre aux questions des visiteurs sur mon profil, et le formulaire de contact m’envoie les messages directement par mail. Le site tourne sur mon propre serveur et se met à jour dès que je publie une modification.`
- EN : `This is the site you are reading. It presents my background, my experience and my projects, in both French and English.¶An AI assistant can answer visitors’ questions about my profile, and the contact form sends messages straight to my inbox. The site runs on my own server and updates as soon as I publish a change.`

### Indice 6 — Extraction de données

- FR : `Beaucoup d’informations arrivent dans des PDF ou des mails, et les recopier à la main prend du temps. Ces automatisations lisent ces documents, en extraient les informations demandées, puis les rangent proprement dans un tableau Google Sheets.¶C’est l’IA DeepSeek qui lit le contenu, et n8n qui enchaîne les étapes. Si un document ne passe pas, je reçois une alerte pour aller voir ce qui s’est passé.`
- EN : `A lot of information arrives in PDFs or emails, and copying it out by hand takes time. These automations read those documents, extract the requested information and file it neatly in a Google Sheet.¶The DeepSeek AI reads the content and n8n chains the steps together. If a document fails, I get an alert so I can check what went wrong.`

### Indice 7 — Import de données de santé

- FR : `Un script Python qui importe des données de santé, livrées sous forme de fichiers CSV, dans une base MariaDB. Les fichiers ne correspondent pas toujours au format de la base : le script les adapte, nettoie les valeurs, gère les doublons et repère les incohérences avant l’import. Il tourne sur un serveur Linux.`
- EN : `A Python script that loads health data, delivered as CSV files, into a MariaDB database. The files don’t always match the database format, so the script adapts them, cleans the values, handles duplicates and spots inconsistencies before loading. It runs on a Linux server.`

### Indice 8 — Vidéos publicitaires

- FR : `Une automatisation qui produit des vidéos publicitaires avec l’IA. Elle génère la vidéo avec fal.ai et prépare son titre avec OpenAI.¶Une génération peut prendre du temps : le workflow attend qu’elle soit terminée, dépose la vidéo dans Google Drive et note le résultat dans un tableau. Plus besoin de surveiller chaque demande à la main.`
- EN : `An automation that produces advertising videos with AI. It generates the video with fal.ai and writes its title with OpenAI.¶A generation can take a while, so the workflow waits for it to finish, drops the video into Google Drive and logs the result in a spreadsheet. No more checking on each request by hand.`

### Indice 9 — Visuels e-commerce

- FR : `Cette automatisation crée des visuels pour les produits d’une boutique en ligne. Elle part des informations d’un produit dans un tableau Google Sheets et demande à Gemini Imagen de générer une image.¶Une fois l’image prête, elle l’enregistre dans Google Drive et ajoute son lien à la ligne du produit. On peut ainsi préparer les visuels de tout un catalogue sans les faire un par un.`
- EN : `This automation creates images for an online shop’s products. It starts from a product’s details in a Google Sheet and asks Gemini Imagen to generate a picture.¶Once the image is ready, it saves it to Google Drive and adds its link to the product’s row. That way, images for a whole catalogue can be prepared without making them one by one.`

### Indice 10 — Retouche d’images

- FR : `Un petit formulaire pour retoucher des images avec l’IA. On envoie une ou plusieurs images avec une consigne, par exemple « remplace le fond par une plage », et un modèle de Google AI Studio renvoie les images modifiées. L’automatisation n8n s’occupe de préparer les fichiers et d’appeler le modèle.`
- EN : `A small form for editing images with AI. You send one or more images with an instruction, such as “replace the background with a beach”, and a Google AI Studio model sends back the edited images. The n8n automation takes care of preparing the files and calling the model.`

### Indice 11 — Aide-moi

- FR : `Aide-moi est une application simple : on décrit un problème dans un formulaire et une IA, DeepSeek, propose une réponse.¶C’est surtout le projet qui m’a appris à faire dialoguer une interface web avec un serveur : comment la demande part du navigateur, comment le serveur répond, et comment rendre accessible un service qui tourne sur mon ordinateur.`
- EN : `Aide-moi is a simple app: you describe a problem in a form and an AI, DeepSeek, suggests an answer.¶Above all, it is the project where I learned how a web interface talks to a server: how the request leaves the browser, how the server answers, and how to make a service running on my own computer reachable.`

### Indice 12 — Assistant Telegram

- FR : `Un assistant sur Telegram, à qui l’on écrit comme à un collègue. On lui demande une information ou une action ; l’IA comprend la demande, va chercher les données dans le logiciel de gestion de l’entreprise ou déclenche l’action dans les outils Google, puis répond directement dans la conversation.`
- EN : `A Telegram assistant you write to as you would to a colleague. You ask it for information or an action; the AI understands the request, fetches the data from the company’s management software or triggers the action in Google tools, then replies right in the chat.`

### Indice 13 — Arbres de décision

- FR : `Un projet d’apprentissage automatique où j’ai programmé moi-même des arbres de décision et des forêts aléatoires en Python. J’ai ensuite comparé leurs résultats pour comprendre dans quels cas l’un fait mieux que l’autre.`
- EN : `A machine learning project in which I programmed decision trees and random forests myself in Python. I then compared their results to understand when one does better than the other.`

### Indice 14 — DBLP

- FR : `DBLP recense des millions de publications en informatique. À partir des liens entre chercheurs, j’ai construit un graphe et cherché les communautés, c’est-à-dire les groupes très liés entre eux. Des visualisations en Python permettent d’explorer ces groupes et ce qui les relie.`
- EN : `DBLP lists millions of computer science publications. From the links between researchers, I built a graph and looked for communities, meaning groups that are closely connected. Python visualisations make it possible to explore these groups and what links them.`

### Indice 15 — Données automobiles

- FR : `À partir d’un jeu de données sur des voitures, j’ai utilisé l’analyse en composantes principales pour résumer leurs nombreuses caractéristiques, puis le clustering pour regrouper les modèles qui se ressemblent.`
- EN : `Working with a car dataset, I used principal component analysis to summarise their many characteristics, then clustering to group together models that are alike.`

### Indice 16 — World Happiness Report

- FR : `Le World Happiness Report classe chaque année les pays selon le bien-être de leurs habitants. J’ai exploré ces données avec SAS et présenté les résultats dans un rapport qui les replace dans leur contexte.`
- EN : `The World Happiness Report ranks countries every year by how happy their people are. I explored this data with SAS and presented the results in a report that puts them in context.`

### Indice 17 — Analyse exploratoire

- FR : `Une exploration de plusieurs jeux de données avec Python et Pandas. Je regarde comment chaque variable se répartit et comment elles sont liées entre elles, puis je résume ce que j’en ai appris.`
- EN : `An exploration of several datasets with Python and Pandas. I look at how each variable is spread and how they relate to one another, then sum up what I learned.`

### Indice 18 — Application de quiz

- FR : `Mon projet de fin de licence : une application de quiz. Elle pioche les questions dans une base, calcule le score au fil des réponses et affiche les résultats à la fin. C’était l’occasion de construire à la fois l’interface et la gestion des données.`
- EN : `My final undergraduate project: a quiz app. It draws questions from a database, keeps score as you answer and shows the results at the end. It was a chance to build both the interface and the data side.`

### Indice 19 — Knowledge

- FR : `Knowledge est une plateforme pour les cours particuliers. Le professeur y planifie ses cours, partage des ressources, donne des devoirs et suit la progression de chaque élève, compétence par compétence. Élèves, parents et professeurs ont chacun leur espace, et c’est le parent qui crée et gère le compte de son enfant mineur.¶Elle sert aussi à trouver un professeur : une page publique permet de chercher par matière, de comparer les profils, les tarifs et les avis, puis d’envoyer une demande. Pour les devoirs et les ressources, on peut joindre un fichier, un lien ou un document déjà présent dans l’application.`
- EN : `Knowledge is a platform for private tutoring. Teachers plan their lessons, share resources, set homework and follow each student’s progress, skill by skill. Students, parents and teachers each have their own space, and it is the parent who creates and manages a minor child’s account.¶It also helps families find a teacher: a public page lets them search by subject, compare profiles, prices and reviews, then send a request. For homework and resources, you can attach a file, a link or a document already in the app.`

### Indice 20 — LibTicket

- FR : `J’ai créé LibTicket pour suivre les demandes des clients dont je gère les projets, sans échanges de mails qui s’éparpillent. Pour chaque projet, j’envoie un lien d’invitation : le client l’ouvre, donne son nom, et c’est tout, pas de mot de passe à créer. Il peut alors signaler un bug ou faire une demande, avec des captures d’écran.¶De mon côté, je trie les tickets, je les attribue et je les fais avancer sur un tableau à cinq colonnes, de « Nouveau » à « Terminé ». Le client suit l’avancement et peut agir sur les tickets de son projet, et l’historique garde la date et l’heure de chaque changement. Les données sont sauvegardées chaque nuit.`
- EN : `I built LibTicket to keep track of requests from clients whose projects I manage, without email threads scattering everywhere. For each project, I send an invitation link: the client opens it, enters their name, and that’s it, no password to create. They can then report a bug or make a request, with screenshots.¶On my side, I sort the tickets, assign them and move them along a five-column board, from “New” to “Done”. The client follows the progress and can act on their project’s tickets, and the history keeps the date and time of every change. The data is backed up every night.`

### Indice 21 — OpenStudio

- FR : `L’idée de départ : avoir mon propre Higgsfield. Ce genre de plateforme réunit les meilleurs modèles d’IA pour créer des images et des vidéos ; je voulais un studio à moi, installé sur ma machine, branché directement sur Gemini, OpenAI, Claude et Kling avec mes propres clés, et où je garde la main sur ce que je dépense. J’ai commencé OpenStudio en octobre, puis je l’ai rapproché peu à peu de ce que propose Higgsfield, avec mon propre design.¶Aujourd’hui, on y écrit un prompt à partir de préréglages, on compare plusieurs prises côte à côte, on garde le même personnage d’une image à l’autre et on assemble des plans dans un storyboard. Un studio « Shorts » mène une vidéo courte en six étapes, du script au montage final, avec la voix et la musique ; un studio audio crée des voix et des musiques, et un mode avatar fait parler un personnage.¶Comme chaque génération coûte de l’argent, l’application affiche le prix avant de lancer et bloque tout dépassement de budget. Par défaut, elle tourne avec un fournisseur simulé, ce qui permet de la tester sans rien dépenser.`
- EN : `The starting idea: to have my own Higgsfield. That kind of platform brings the best AI models for creating images and videos together; I wanted a studio of my own, running on my machine, connected directly to Gemini, OpenAI, Claude and Kling with my own keys, where I stay in control of what I spend. I started OpenStudio in October, then gradually brought it closer to what Higgsfield offers, with my own design.¶Today, you can write a prompt from presets, compare several takes side by side, keep the same character from one image to the next and put shots together in a storyboard. A “Shorts” studio takes a short video through six steps, from script to final edit, with voice and music; an audio studio creates voices and music, and an avatar mode makes a character speak.¶Since every generation costs money, the app shows the price before starting and blocks anything over budget. By default, it runs with a simulated provider, so it can be tested without spending anything.`

### Indice 22 — LibMedoc (Aminteu)

- FR : `LibMedoc, qui s’appelle Aminteu pour la famille qui l’utilise, répond à un besoin concret : plusieurs personnes s’occupent des médicaments et de l’oxygène d’un proche, et il faut savoir qui a donné quoi, et quand. Chacun se connecte avec son code personnel ; quand quelqu’un coche une prise, tous les téléphones se mettent à jour aussitôt. Si une prise est en retard, une notification prévient la famille.¶Les rendez-vous et les examens ont leur propre onglet, avec des rappels, et chacun peut laisser un mot sur une prise. Rien ne s’efface : une erreur s’annule avec un motif, et tout reste dans le journal, signé et horodaté. Une même prise ne peut pas être enregistrée deux fois, et deux séances d’oxygène ne peuvent pas se chevaucher.`
- EN : `LibMedoc, called Aminteu by the family who uses it, meets a real need: several people look after a relative’s medication and oxygen, and everyone needs to know who gave what, and when. Each person logs in with their own code; when someone ticks a dose, every phone updates straight away. If a dose is late, a notification alerts the family.¶Appointments and medical tests have their own tab, with reminders, and anyone can leave a note on a dose. Nothing is erased: a mistake is cancelled with a reason, and everything stays in the log, signed and timestamped. The same dose can’t be recorded twice, and two oxygen sessions can’t overlap.`

### Indice 23 — Praxio

- FR : `Praxio a été réalisé pour un organisme de formation qui s’adresse aux professionnels de santé. Son but : constituer un registre national des praticiens en croisant plusieurs sources publiques, comme le RPPS et l’annuaire MSSanté. Pour chaque information, on sait d’où elle vient, quand elle a été vérifiée et à quel point elle est fiable.¶La difficulté, c’est qu’un même praticien apparaît souvent dans plusieurs sources : l’application rapproche ces fiches, et un tableau de bord permet de contrôler ces rapprochements. Chaque commercial a son portefeuille, défini par profession et par territoire, avec des exports et un écran de suivi.`
- EN : `Praxio was built for a training organisation that works with healthcare professionals. Its goal: to build a national register of practitioners by cross-checking several public sources, such as the RPPS and the MSSanté directory. For each piece of information, you know where it comes from, when it was checked and how reliable it is.¶The tricky part is that the same practitioner often appears in several sources: the app matches these records, and a dashboard lets you review the matches. Each sales rep has their own portfolio, set by profession and area, with exports and a tracking screen.`

### Indice 24 — Site de matériel médical

- FR : `J’ai conçu la maquette du nouveau site d’un magasin qui loue et vend du matériel médical. Le client voulait aller droit au but : un menu court, des textes sans répétition et, pour chaque produit, à quoi il sert concrètement.¶Le site compte 25 pages, dont treize catégories de produits et des articles de conseils. Sur la page d’accueil, une maison en coupe s’affiche en 3D.`
- EN : `I designed the mock-up of the new website for a shop that rents and sells medical equipment. The client wanted to get straight to the point: a short menu, no repetitive text and, for each product, what it is actually for.¶The site has 25 pages, including thirteen product categories and advice articles. On the home page, a cutaway house is shown in 3D.`

### Indice 25 — SerenityRituals

- FR : `La page de présentation d’une praticienne en harmonisation énergétique. On y découvre la praticienne, ses accompagnements, le déroulement d’une séance, des témoignages et les réponses aux questions fréquentes.¶Les visiteurs peuvent réserver une séance directement depuis la page, grâce à Calendly. Le site est volontairement léger : une seule page, sans outil de construction.`
- EN : `The landing page of an energy healing practitioner. It introduces the practitioner, her services, how a session works, testimonials and answers to common questions.¶Visitors can book a session right from the page, through Calendly. The site is deliberately light: a single page, with no build tool.`

### Indice 26 — Veille IA

- FR : `Je fais des vidéos courtes sur l’IA, et suivre l’actualité chaque jour prend du temps. Cette automatisation s’en charge : chaque matin à 6 h 30, elle lit ce qui s’est passé dans les dernières 24 heures sur les blogs officiels, les notes de version, Reddit, YouTube et Hacker News. Elle écarte les doublons et ce que j’ai déjà reçu, puis classe les sujets selon l’intérêt qu’ils suscitent.¶Vers 7 h, je reçois par mail ou sur Telegram cinq idées de vidéos, chacune avec un résumé, un verdict « vrai ou hype », deux accroches et un plan de 45 à 60 secondes. Chaque idée cite ses sources, ce qui empêche l’IA d’inventer un lien.`
- EN : `I make short videos about AI, and keeping up with the news every day takes time. This automation does it for me: every morning at 6:30, it reads what happened in the last 24 hours on official blogs, release notes, Reddit, YouTube and Hacker News. It drops duplicates and anything I have already received, then ranks topics by how much interest they are getting.¶Around 7am, I get five video ideas by email or on Telegram, each with a summary, a “real or hype” verdict, two hooks and a 45 to 60-second outline. Every idea cites its sources, which stops the AI from making up a link.`

### Indice 27 — Vidéos courtes

- FR : `Pour mes vidéos sur l’IA, j’ai décortiqué un format de reels qui marche : l’accroche des premières secondes, le rythme, les images qui apparaissent pendant que je parle et les sous-titres. J’en ai tiré ma propre méthode, avec un modèle de script, des règles de sous-titrage et une liste de vérifications avant de publier.¶J’ai ensuite réalisé une vidéo de présentation d’une minute avec HyperFrames, un outil qui transforme des pages web animées en vidéo. Je peux la peaufiner dans DaVinci Resolve, que je pilote directement depuis Claude.`
- EN : `For my videos about AI, I broke down a reel format that works: the hook in the first seconds, the pacing, the visuals that appear while I talk and the captions. I turned it into my own method, with a script template, captioning rules and a checklist before publishing.¶I then made a one-minute presentation video with HyperFrames, a tool that turns animated web pages into video. I can polish it in DaVinci Resolve, which I drive directly from Claude.`

### Indice 28 — Restaurant à emporter

- FR : `Le site d’un petit restaurant de poulet rôti à emporter dans le Var. Tout le contenu, du menu aux horaires, tient dans un seul fichier : il suffit de le modifier pour que les pages se régénèrent, et les informations sont présentées pour que Google les comprenne bien.¶J’ai aussi accompagné le restaurant au-delà du site : un guide pour sa fiche Google, et un calendrier de trente jours de publications Instagram et TikTok, avec pour chaque jour l’idée à filmer, l’accroche et la légende.`
- EN : `The website of a small roast-chicken takeaway restaurant in the Var. All the content, from the menu to the opening hours, lives in a single file: editing it is enough to regenerate the pages, and the information is laid out so that Google understands it well.¶I also helped the restaurant beyond the website: a guide for its Google Business profile, and a thirty-day calendar of Instagram and TikTok posts, with the idea to film, the hook and the caption for each day.`

## Hors périmètre

- Ne pas toucher aux titres, tags, liens, à `projects.subtitle`, à l’ordre des fiches, aux autres sections, ni à `editorial.ts`, aux composants ou aux images.

## Critères d'acceptation

- [ ] Les 29 descriptions correspondent à la spécification, à la lettre, en FR et en EN.
- [ ] `projects.items` compte toujours 29 fiches dans chaque langue ; `title`, `tags`, `repo`, `demo` et `projects.subtitle` inchangés.
- [ ] Seuls `src/content/fr.ts` et `src/content/en.ts` sont modifiés.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- Un court script qui lit les deux fichiers, compte 29 fiches par langue et compare chaque description au texte du lot.

## Rapport attendu

~~~
## Lot descriptions-detaillees — Des descriptions de projets plus parlantes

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

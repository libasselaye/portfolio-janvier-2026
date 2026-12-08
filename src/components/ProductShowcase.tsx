import { useState } from "react";
import type { ReactNode } from "react";
import "./ProductShowcase.css";

export type Product =
  | "libfuel"
  | "leadin"
  | "librain"
  | "knowledge"
  | "libticket"
  | "openstudio"
  | "aminteu";

const base = `${import.meta.env.BASE_URL}projects/`;

function PhoneFrame({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={`phone-frame${className ? ` ${className}` : ""}`}>
    <div className="phone-tile">
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span className="phone-time">9:41</span>
          <span className="phone-icons">
            <svg viewBox="0 0 20 12" aria-hidden="true"><rect x="1" y="8" width="3" height="3" rx=".6" fill="currentColor" /><rect x="6" y="6" width="3" height="5" rx=".6" fill="currentColor" /><rect x="11" y="3" width="3" height="8" rx=".6" fill="currentColor" /><rect x="16" width="3" height="11" rx=".6" fill="currentColor" /></svg>
            <svg viewBox="0 0 20 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M2 5.2a13 13 0 0 1 16 0" /><path d="M5.2 8.3a8 8 0 0 1 9.6 0" /><path d="M8.7 11.2a3.1 3.1 0 0 1 2.6 0" /><circle cx="10" cy="12" r=".8" fill="currentColor" stroke="none" /></svg>
            <svg viewBox="0 0 24 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="1" y="1" width="19" height="10" rx="2.5" /><rect x="3" y="3" width="14" height="6" rx="1" fill="currentColor" stroke="none" /><rect x="21" y="4" width="2" height="4" rx=".8" fill="currentColor" stroke="none" /></svg>
          </span>
        </div>
        {children}
        <div className="phone-home" aria-hidden="true"><i /></div>
      </div>
    </div>
  </div>;
}
const products: Record<
  Product,
  {
    name: string;
    root: string;
    layout: "mobile" | "desktop";
    tone: "light" | "dark";
    titleFr: string;
    titleEn: string;
    screens: readonly {
      file: string;
      fr: string;
      en: string;
      textFr: string;
      textEn: string;
    }[];
  }
> = {
  libfuel: {
    name: "Libfuel",
    root: `${base}libfuel/`,
    layout: "mobile",
    tone: "light",
    titleFr: "Une journée, puis la tendance.",
    titleEn: "One day, then the trend.",
    screens: [
      { file: "today", fr: "La journée", en: "Today", textFr: "Calories restantes, macronutriments et repas se lisent sur un même écran.", textEn: "Remaining calories, macronutrients and meals come together on one screen." },
      { file: "stats", fr: "Les statistiques", en: "Statistics", textFr: "La moyenne de la semaine et la courbe de poids donnent du recul sur les habitudes.", textEn: "The weekly average and the weight curve put everyday habits into perspective." },
      { file: "manual", fr: "L’ajout", en: "Adding food", textFr: "On cherche un aliment, on règle la quantité et les valeurs nutritionnelles se calculent.", textEn: "Search for a food, set the quantity and the nutritional values are calculated." },
    ],
  },
  leadin: {
    name: "LibLeadIN",
    root: `${base}libleadin/`,
    layout: "desktop",
    tone: "dark",
    titleFr: "De la recherche au suivi.",
    titleEn: "From search to follow-up.",
    screens: [
      { file: "dashboard", fr: "Le pilotage", en: "Dashboard", textFr: "Le tableau de bord rassemble le volume de prospects, les envois et l’activité récente.", textEn: "The dashboard brings prospect volume, outreach and recent activity together." },
      { file: "prospects", fr: "Les prospects", en: "Prospects", textFr: "La liste centralise les contacts, leur secteur, leur ville et l’état de la prise de contact.", textEn: "The list centralises contacts, sector, location and outreach status." },
      { file: "search", fr: "La recherche", en: "Search", textFr: "Le ciblage se règle par activité, zone, volume, langue et ton du message.", textEn: "Targeting is set by activity, location, volume, language and message tone." },
    ],
  },
  librain: {
    name: "LiBrain",
    root: `${base}librain/`,
    layout: "desktop",
    tone: "light",
    titleFr: "Les chiffres, puis les actions.",
    titleEn: "The figures, then the actions.",
    screens: [
      { file: "today", fr: "Aujourd’hui", en: "Today", textFr: "Trésorerie, sommes à encaisser et opérations à classer, avec l’agenda et l’activité de la nuit.", textEn: "Cash, amounts to collect and transactions to sort, alongside the calendar and overnight activity." },
      { file: "finances", fr: "Les finances", en: "Finances", textFr: "Entrées, sorties et dépenses par catégorie, mois par mois, à partir des relevés importés.", textEn: "Income, spending and expenses by category, month by month, from imported statements." },
      { file: "mails", fr: "Les mails", en: "Email", textFr: "Chaque mail trié arrive avec un résumé et une réponse proposée, à valider avant l’envoi.", textEn: "Each sorted email comes with a summary and a suggested reply, to approve before sending." },
    ],
  },
  knowledge: {
    name: "Knowledge",
    root: `${base}knowledge/`,
    layout: "desktop",
    tone: "light",
    titleFr: "Trois espaces, un même suivi.",
    titleEn: "Three spaces, one shared record.",
    screens: [
      { file: "teacher", fr: "Le planning", en: "Schedule", textFr: "Le professeur voit sa semaine de cours, par élève et par matière.", textEn: "The teacher sees the week of lessons, by student and by subject." },
      { file: "student", fr: "La progression", en: "Progress", textFr: "L’élève suit ses résultats par compétence et leur évolution dans le temps.", textEn: "The student follows results by skill and how they change over time." },
      { file: "marketplace", fr: "La marketplace", en: "Marketplace", textFr: "Les familles comparent les professeurs par matière, format, tarif et avis.", textEn: "Families compare teachers by subject, format, price and reviews." },
    ],
  },
  libticket: {
    name: "LibTicket",
    root: `${base}libticket/`,
    layout: "desktop",
    tone: "light",
    titleFr: "Du signalement à la résolution.",
    titleEn: "From report to resolution.",
    screens: [
      { file: "board", fr: "Le tableau", en: "Board", textFr: "Les tickets d’un projet avancent sur cinq colonnes, de « Nouveau » à « Terminé ».", textEn: "A project’s tickets move across five columns, from “New” to “Done”." },
      { file: "ticket", fr: "Le ticket", en: "Ticket", textFr: "Statut, priorité, description et échanges avec le client tiennent dans un même panneau.", textEn: "Status, priority, description and the conversation with the client fit in one panel." },
      { file: "client", fr: "Le client", en: "Client view", textFr: "Invité par un lien, le client suit ses demandes et en crée de nouvelles, sans mot de passe.", textEn: "Invited through a link, the client follows requests and creates new ones, with no password." },
    ],
  },
  openstudio: {
    name: "LibStudio",
    root: `${base}openstudio/`,
    layout: "desktop",
    tone: "light",
    titleFr: "Du prompt au montage.",
    titleEn: "From prompt to final cut.",
    screens: [
      { file: "home", fr: "L’accueil", en: "Home", textFr: "Un lanceur rassemble les studios : image, vidéo, voix et musique, Shorts, effets caméra et storyboard.", textEn: "A launcher brings the studios together: image, video, voice and music, Shorts, camera effects and storyboard." },
      { file: "shorts", fr: "Le studio Shorts", en: "Shorts studio", textFr: "Une vidéo courte avance en six étapes, du script au montage, ici avec les images clés de chaque plan.", textEn: "A short video moves through six steps, from script to edit, shown here with each shot’s keyframes." },
      { file: "video", fr: "La vidéo", en: "Video", textFr: "Le studio vidéo crée, prolonge ou modifie un clip, et garde chaque prise dans un fil consultable.", textEn: "The video studio creates, extends or edits a clip, and keeps every take in a searchable feed." },
    ],
  },
  aminteu: {
    name: "LibMedoc (Aminteu)",
    root: `${base}aminteu/`,
    layout: "mobile",
    tone: "light",
    titleFr: "Chaque prise, vue par tous.",
    titleEn: "Every dose, seen by everyone.",
    screens: [
      { file: "today", fr: "La journée", en: "Today", textFr: "Les médicaments du matin, du midi et du soir, avec l’heure et le nom de la personne qui a coché.", textEn: "Morning, midday and evening medication, with the time and the name of the person who ticked it." },
      { file: "appointments", fr: "Les rendez-vous", en: "Appointments", textFr: "Rendez-vous et examens à venir ou passés ; un rendez-vous annulé reste visible avec son motif.", textEn: "Upcoming and past appointments and tests; a cancelled appointment stays visible with its reason." },
      { file: "history", fr: "Le journal", en: "Log", textFr: "Chaque action est signée et horodatée, y compris les mots laissés sur une prise.", textEn: "Every action is signed and timestamped, including notes left on a dose." },
    ],
  },
};

export function ProductScreenshotCover({ product, en }: { product: Product; en: boolean }) {
  const item = products[product];
  return <div className={`product-visual screenshot-cover screenshot-cover-${product} is-${item.layout} is-${item.tone}`}>
    <div className="screenshot-cover-copy">
      <span className="eyebrow">{item.name} / {en ? "THE APPLICATION" : "L’APPLICATION"}</span>
      <small>{en ? "Real screenshots · Demo data" : "Captures réelles · Données de démo"}</small>
    </div>
    <div className="screenshot-cover-media" aria-hidden="true">
      {item.screens.map((screen, index) => item.layout === "mobile"
        ? <PhoneFrame key={screen.file} className={`cover-shot cover-shot-${index + 1}`}><img src={`${item.root}${screen.file}.png`} alt="" loading="lazy" /></PhoneFrame>
        : <img key={screen.file} className={`cover-shot cover-shot-${index + 1}`} src={`${item.root}${screen.file}.png`} alt="" loading="lazy" />)}
    </div>
  </div>;
}

export default function ProductShowcase({ product, en }: { product: Product; en: boolean }) {
  const [active, setActive] = useState(0);
  const item = products[product];
  const screen = item.screens[active];

  return <section className={`screenshot-gallery screenshot-gallery-${product} is-${item.layout} is-${item.tone}`} aria-label={en ? `${item.name} screenshots` : `Captures de ${item.name}`}>
    <div className="screenshot-gallery-heading">
      <p className="eyebrow">{en ? "INSIDE THE APPLICATION" : "DANS L’APPLICATION"}</p>
      <h3>{en ? item.titleEn : item.titleFr}</h3>
      <p>{en ? "The real interface, with fictional data prepared for this presentation." : "L’interface réelle, avec des données fictives préparées pour cette présentation."}</p>
    </div>
    <div className="screenshot-gallery-tabs" aria-label={en ? "Choose a screen" : "Choisir un écran"}>
      {item.screens.map((entry, index) => <button key={entry.file} type="button" aria-pressed={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span>{en ? entry.en : entry.fr}</button>)}
    </div>
    <figure className={`is-${item.layout}`}>
      <a href={`${item.root}${screen.file}.png`} target="_blank" rel="noopener noreferrer" aria-label={en ? `Enlarge: ${screen.en} (new tab)` : `Agrandir : ${screen.fr} (nouvel onglet)`}>
        {item.layout === "mobile"
          ? <PhoneFrame><img src={`${item.root}${screen.file}.png`} alt={en ? `${item.name} — ${screen.en}, demo data` : `${item.name} — ${screen.fr}, données de démonstration`} /></PhoneFrame>
          : <img src={`${item.root}${screen.file}.png`} alt={en ? `${item.name} — ${screen.en}, demo data` : `${item.name} — ${screen.fr}, données de démonstration`} />}
      </a>
      <figcaption aria-live="polite"><span>{en ? screen.textEn : screen.textFr}</span><a href={`${item.root}${screen.file}.png`} target="_blank" rel="noopener noreferrer">{en ? "View full size ↗" : "Voir en grand ↗"}</a></figcaption>
    </figure>
  </section>;
}

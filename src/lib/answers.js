import { questions } from "../data/questions.js";
import { featured, projects } from "../data/projects.js";
import { cases } from "../data/cases.js";
import { explore } from "../data/explore.js";
import { products } from "../data/products.js";
import { experience } from "../data/experience.js";
import { certifications } from "../data/certifications.js";
import { education, skills } from "../data/about.js";
import { profile } from "../data/profile.js";
import { createIndex } from "./search.js";

const page = (id) => ({ label: `Open ${featured.find((p) => p.id === id).title}`, to: `/${id}/` });
const resume = { label: "Download résumé", href: profile.resume, download: true };
const mail = { label: "Send an email", href: `mailto:${profile.email}` };
const about = { label: "See my experience", to: "/about/#experience" };

const keys = [
  "current role job manager title position team lead brainlabs company work now promotion promoted",
  "genai llm generative experience",
  "rag rag experience approach retrieval vector evaluation hallucination embeddings cost",
  "agent agentic mcp langgraph protocol",
  "client tagging images catalogue taxonomy consumer products",
  "searchiq seo google keyword",
  "pyspark spark glue pipeline faster performance big data amazon cloud cost cut reduce save",
  "credit risk scorecard finance banking",
  "tech stack skills tools languages technologies python cloud",
];

// Questions, by position, that have a full case study.
const studies = { 4: "product-tagging", 5: "searchiq", 6: "data-pipelines" };

export const docs = [
  ...questions.map((item, i) => ({ title: item.q, keys: keys[i], text: item.a, links: i === 0 ? [about] : studies[i] ? [{ label: "Read the case study", to: `/work/${studies[i]}/` }] : [] })),
  ...featured.map((p) => ({
    title: p.title,
    keys: { waypoint: "navigation maps app android game worlds driving auto downloads popular biggest", stow: "backup phone usb storage offline android restore encryption", signalbound: "audiobook book voice narration epub pdf audio", wallmuse: "poster print design art quote photo wallmuse" }[p.id],
    text: `${products[p.id].intro}${p.proof ? ` So far: ${p.proof}.` : ""}`,
    links: [page(p.id), { label: "View code", href: p.repo }],
  })),
  ...projects.map((p) => ({ title: p.title, keys: p.group, text: explore[p.id] ? `${explore[p.id].intro}${explore[p.id].note ? ` ${explore[p.id].note}` : ""}` : p.desc, links: explore[p.id] ? [{ label: `Explore ${p.title}`, to: `/work/${p.id}/` }, { label: "View code", href: p.repo }] : p.study ? [{ label: "Read the case study", to: `/work/${p.study}/` }] : p.repo ? [{ label: "View code", href: p.repo }] : [] })),
  { title: "Which case studies can I read?", keys: "case client examples detail", text: `There are ${cases.length}: ${cases.map((c) => c.title).join(", ")}.`, links: cases.slice(0, 2).map((c) => ({ label: c.title, to: `/work/${c.id}/` })) },
  ...experience.slice(2).map((job) => ({ title: `${job.role} at ${job.org}`, keys: "experience career history previous past job prescience", text: `${job.dates}. ${job.points.slice(0, 2).join(" ")}`, links: [about] })),
  { title: "What is your career so far?", keys: "experience career history background journey years how long worked intern specialist", text: "I started as a data science intern at Prescience in June 2023, became an associate ML engineer there in August 2024, joined Brainlabs as a data science specialist in April 2025, and was promoted to manager in September 2026.", links: [about, resume] },
  { title: "What have you built outside work?", keys: "projects portfolio side personal open source apps built best favourite show", text: `Four main products: Waypoint for navigation, Stow for phone backups, Signalbound for audiobooks and WallMuse Studio for posters. There are ${projects.length} more on the projects page.`, links: [{ label: "See all projects", to: "/work/" }, page("waypoint")] },
  { title: "Where did you study?", keys: "education university college degree school btech graduate study studied", text: `${education.degree}, ${education.school}, ${education.dates}.`, links: [{ label: "About me", to: "/about/" }] },
  { title: "What certifications do you have?", keys: "certificate certified courses awards anthropic aws ibm", text: `I have ${certifications.length}, including Introduction to Model Context Protocol from Anthropic and AWS's Level 300 course on GenAI solutions. I was also in the top 200 in India for Amazon ML Summer School 2022.`, links: [{ label: "See certifications", to: "/about/#certifications" }] },
  { title: "How can I contact you?", keys: "contact email reach hire hiring available talk message linkedin call freelance", text: `Email ${profile.email}. I'm based in ${profile.location}.`, links: [mail, { label: "LinkedIn", href: profile.linkedin }] },
  { title: "Can I see your résumé?", keys: "resume cv download pdf", text: "Yes, here is the current version as a PDF.", links: [resume] },
  { title: "Where are you based?", keys: "location city country live india bengaluru bangalore", text: `${profile.location}.`, links: [] },
  { title: "Android and mobile development", keys: "mobile kotlin compose android app developer", text: "I build Android apps in Kotlin and Jetpack Compose. Waypoint and Stow are both on GitHub.", links: [page("waypoint"), page("stow")] },
  ...skills.map(([name, list]) => ({ title: name, keys: "skills", text: `${list}.`, links: [] })),
];

export const search = createIndex(docs);

export const starters = ["What do you do now?", "What have you built outside work?", "How do you approach RAG?", "How can I contact you?"];

export function answer(question) {
  const text = question.trim().toLowerCase();
  if (/^(hi|hey|hello|hola|namaste|yo|good (morning|afternoon|evening))\b[\s!.,]*(there)?[\s!.]*$/.test(text)) {
    return { text: "Hello! Ask me about my job, my projects, my skills or how to get in touch.", links: [] };
  }
  if (/^(thanks?|thank you|cheers|great|cool|nice|ok(ay)?)\b/.test(text) && text.length < 24) {
    return { text: "You're welcome. Anything else you'd like to know?", links: [] };
  }
  if (/\b(are you|is this) (an? )?(ai|bot|human|real|chatgpt|gemini|claude|llm)\b/.test(text)) {
    return { text: "This is a search over my résumé and project notes, not a live AI model. It finds the closest answer I've written.", links: [{ label: "See how it works", to: "/playground/#retrieval" }] };
  }
  if (/^(so )?(what (do|does) (you|he|aryaroop) do|who (are|is) (you|he|aryaroop))\b[^a-z]*$/.test(text)) {
    return { text: docs[0].text, links: docs[0].links };
  }
  const { combined } = search(question);
  const best = combined[0];
  if (!best || (best.known < 0.45 && best.cover < 0.6)) {
    return { text: "I don't have an answer for that here. Try one of these, or email me and I'll reply myself.", links: [mail], suggest: starters.slice(0, 3) };
  }
  return { text: best.doc.text, links: best.doc.links };
}

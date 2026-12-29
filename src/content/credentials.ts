// Verified facts from MD Ratul Hossen's CV (December 2026).
//
// This file is deliberately code, not admin-panel content: the credentials
// below are the evidence employers, research supervisors and admissions
// reviewers look for, so they ship with the site and cannot drift out of
// date in the database. Update this file when the CV changes — and keep
// every claim exactly as strong as the CV makes it (e.g. TiffinBox is not
// launched yet, FastAPI is beginner level).

export const credentialStats = [
  { value: "3.68 / 4.00", label: "CGPA — B.Sc. CSE, Daffodil International University" },
  { value: "INTI, Malaysia", label: "Exchange semester completed, Aug–Dec 2026" },
  { value: "IEEE ICADHI 2026", label: "Presented NeuroScan as team leader" },
  { value: "9th place", label: "Unlock The Algorithm final, DIU — Spring 2026" },
] as const;

export type AudiencePathway = {
  id: "employers" | "research" | "higher-studies";
  eyebrow: string;
  title: string;
  pitch: string;
  proof: string[];
  cta: { label: string; href: string };
};

export const audiencePathways: AudiencePathway[] = [
  {
    id: "employers",
    eyebrow: "For employers",
    title: "Hiring for an internship or junior AI role?",
    pitch:
      "I build bilingual (Bangla–English) AI assistants and mobile products from idea to deployment — and I lead the teams that ship them.",
    proof: [
      "TiffinBox: team leader of an Android home-cooked food marketplace (Kotlin, Jetpack Compose, Firebase)",
      "MERCY: hybrid-RAG assistant live in production (Next.js, Neon pgvector, Gemini & Groq)",
      "Duke AI: deployed chatbot for DIU's Office of Students' Affairs",
      "Python (advanced), PyTorch, scikit-learn; FastAPI at beginner level and learning fast",
    ],
    cta: { label: "See the projects", href: "/#projects" },
  },
  {
    id: "research",
    eyebrow: "For research supervisors",
    title: "Looking for a research assistant or collaborator?",
    pitch:
      "My interests sit where LLMs meet real users: retrieval-augmented generation, AI agents, and AI for health and education in Bangla and English. I am actively seeking research experience and supervision as I prepare for a Master's abroad.",
    proof: [
      "Presented NeuroScan, a webcam-based early stroke-sign screening tool, at IEEE ICADHI 2026 (team leader)",
      "Machine Learning at INTI Malaysia — lecturer-noted strength in concepts and data-driven reasoning",
      "Supervised learning and data analysis are my strongest areas; unsupervised learning and RL are growing",
      "Executive Member & AI Developer, Daffodil AI Club — AI community building and hands-on workshops",
    ],
    cta: { label: "Research interests", href: "/#research" },
  },
  {
    id: "higher-studies",
    eyebrow: "For higher studies",
    title: "Reviewing a Master's application?",
    pitch:
      "A CSE undergraduate aiming for an Erasmus Mundus Joint Master's in Europe: an international exchange semester already completed, conference presentation experience, and a record of leading teams to shipped products.",
    proof: [
      "CGPA 3.68 / 4.00 at DIU (expected 2028); A+ in Programming & Problem Solving, Mathematics I & II, Physics II, Data Structures Lab",
      "Student Mobility Programme at INTI International University, Malaysia (24 Aug – 20 Dec 2026) — ML, AI, Android development",
      "Participated in ICIT 2026, the 9th International Conference on Innovation and Technopreneurship",
      "Duke of Edinburgh's International Award, Bronze — completed 2026; Bengali native, English B2, Hindi & Urdu B1",
    ],
    cta: { label: "Academic profile", href: "/academic" },
  },
];

export const competitionsAndConferences = [
  {
    result: "Presenter · Team leader",
    title: "IEEE ICADHI 2026 — NeuroScan",
    detail:
      "Presented NeuroScan, a webcam-based early stroke-sign screening tool, as team leader.",
    year: "2026",
  },
  {
    result: "9th place",
    title: "Unlock The Algorithm Programming Contest (Final Round)",
    detail: "Daffodil International University, Spring 2026.",
    year: "2026",
  },
  {
    result: "Participant",
    title: "ICIT 2026 — International Conference on Innovation and Technopreneurship",
    detail: "9th edition, attended during the INTI exchange semester in Malaysia.",
    year: "2026",
  },
  {
    result: "Participant",
    title: "Infinity AI BuildFest 2026",
    detail: "CloudCamp Bangladesh.",
    year: "2026",
  },
  {
    result: "Submitted",
    title: "International AI Builders Congress 2026 — TiffinBox",
    detail:
      "Hackathon submission of the TiffinBox home-cooked food marketplace; not yet launched to the public.",
    year: "2026",
  },
] as const;

export const certifications = [
  {
    title: "Student Mobility Programme — Certificate of Participation",
    issuer: "INTI International University, Malaysia",
    year: "Dec 2026",
  },
  {
    title: "Unlock The Algorithm — 9th place certificate",
    issuer: "Daffodil International University",
    year: "2026",
  },
  {
    title: "Infinity AI BuildFest 2026 — Certificate of Participation",
    issuer: "CloudCamp Bangladesh",
    year: "2026",
  },
  {
    title: "Duke of Edinburgh's International Award — Bronze",
    issuer: "DIU Award programme (skill, physical recreation, voluntary service, Cox's Bazar expedition)",
    year: "2026",
  },
] as const;

export const semesterGpas = [
  { term: "Spring 2025", gpa: 3.69 },
  { term: "Summer 2025", gpa: 3.56 },
  { term: "Fall 2025", gpa: 3.86 },
  { term: "Spring 2026", gpa: 3.61 },
  { term: "Summer 2026", gpa: 3.66 },
] as const;

export const educationSummary = [
  {
    title: "B.Sc. in Computer Science & Engineering",
    organization: "Daffodil International University, Dhaka",
    period: "2025 – 2028 (expected)",
    grade: "CGPA 3.68 / 4.00 (current)",
  },
  {
    title: "Exchange Student — Student Mobility Programme",
    organization: "INTI International University, Nilai, Malaysia",
    period: "24 Aug – 20 Dec 2026 (completed)",
    grade: "Machine Learning · Artificial Intelligence · Android Development",
  },
  {
    title: "HSC (Science)",
    organization: "Noapara Govt. College",
    period: "2023",
    grade: "GPA 4.58 / 5.00",
  },
  {
    title: "SSC (Science)",
    organization: "Noapara Model Secondary School",
    period: "2021",
    grade: "GPA 5.00 / 5.00",
  },
] as const;

export const languages = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "B2 (CEFR)" },
  { name: "Hindi & Urdu", level: "B1 (CEFR)" },
] as const;

export const references = [
  {
    name: "Ms. Fahmi Hasan",
    role: "Senior Administrative Officer & DofE Award Leader",
    organization: "Daffodil International University",
    email: "saoffice2@daffodilvarsity.edu.bd",
  },
  {
    name: "Mr. Mehadi Hasan",
    role: "Lecturer, Department of CSE",
    organization: "Daffodil International University",
    email: "mehadihasan.cse@diu.edu.bd",
  },
  {
    name: "Dr. Zeyad A. T. Ahmed",
    role: "Senior Lecturer",
    organization: "INTI International University, Malaysia",
    email: "zeyad.abdulhameed@newinti.edu.my",
  },
] as const;

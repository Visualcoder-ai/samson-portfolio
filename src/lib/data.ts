// ─── Single source of truth for all portfolio content ──────────────────────
// Every name, number, date, company, and link comes from the résumé PDF.
// Components import from here — never hardcode content.

export const PROFILE = {
  name: "Samson Baraka",
  firstName: "Samson",
  lastName: "Baraka",
  initials: "SB",
  role: "Civil Engineer & Technology Leader",
  email: "samsonbaraka32@gmail.com",
  phone: "+(254) 113922434",
  phoneHref: "tel:+254113922434",
  location: "Nairobi 00200, Kenya",
  linkedin: "https://www.linkedin.com/in/samson-baraka-8671b4435",
  resumePath: "/Samson_Baraka_Resume.pdf",
  resumeSummary:
    "Civil Engineering student and technology project leader with experience coordinating teams, supporting web application development, and engaging students through STEM initiatives. Led the recruitment of more than 50 Science Coding Club members and developed an award-recognized machine-learning healthcare concept. Skilled in project management, community outreach, Git, Linux, React, Python, and AI innovation, with a strong interest in helping students explore Claude and responsible AI.",
  portraitAlt: "Samson Baraka — portrait photo",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

// ─── Skills ────────────────────────────────────────────────────────────────

export interface Skill {
  symbol: string;
  name: string;
  family: string;
  number: number;
}

export interface SkillGroup {
  family: string;
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    family: "Languages",
    skills: [
      { symbol: "Py", name: "Python", family: "Languages", number: 1 },
      { symbol: "Js", name: "JavaScript", family: "Languages", number: 2 },
      { symbol: "C", name: "C", family: "Languages", number: 3 },
      { symbol: "Ht", name: "HTML", family: "Languages", number: 4 },
      { symbol: "Cs", name: "CSS", family: "Languages", number: 5 },
    ],
  },
  {
    family: "Frontend",
    skills: [
      { symbol: "Re", name: "React", family: "Frontend", number: 6 },
      { symbol: "Wa", name: "Web App Dev", family: "Frontend", number: 7 },
    ],
  },
  {
    family: "Tools",
    skills: [
      { symbol: "Gi", name: "Git", family: "Tools", number: 8 },
      { symbol: "Gh", name: "GitHub", family: "Tools", number: 9 },
      { symbol: "Lx", name: "Linux", family: "Tools", number: 10 },
      { symbol: "Ex", name: "Excel", family: "Tools", number: 11 },
      { symbol: "Gs", name: "Google Sheets", family: "Tools", number: 12 },
    ],
  },
  {
    family: "Data & Analysis",
    skills: [
      { symbol: "St", name: "Statistics", family: "Data & Analysis", number: 13 },
      { symbol: "Pr", name: "Probability", family: "Data & Analysis", number: 14 },
      { symbol: "Rg", name: "Regression", family: "Data & Analysis", number: 15 },
      { symbol: "Ht", name: "Hypothesis Testing", family: "Data & Analysis", number: 16 },
    ],
  },
  {
    family: "Concepts",
    skills: [
      { symbol: "Fp", name: "First Principles", family: "Concepts", number: 17 },
      { symbol: "Sc", name: "Sustainability", family: "Concepts", number: 18 },
      { symbol: "Ep", name: "Engineering Problem-Solving", family: "Concepts", number: 19 },
      { symbol: "Pm", name: "Project Management", family: "Concepts", number: 20 },
      { symbol: "Tc", name: "Task Coordination", family: "Concepts", number: 21 },
      { symbol: "Tm", name: "Timeline Mgmt", family: "Concepts", number: 22 },
    ],
  },
];

export const ALL_SKILLS: Skill[] = SKILL_GROUPS.flatMap((g) => g.skills);
export const SKILL_FAMILIES: string[] = SKILL_GROUPS.map((g) => g.family);

// ─── Projects (from experience descriptions) ──────────────────────────────

export interface Project {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "waste-intelligence",
    index: "01",
    title: "Waste Intelligence Project",
    kicker: "MCN & UN Academic Impact",
    description:
      "IoT sensors with real-time bin monitoring and AI-assisted waste management prototype initiatives that aim to reduce land pollution and promote cleaner, healthier community environments.",
    features: [
      "Real-time bin monitoring",
      "AI-assisted waste management",
      "IoT sensor integration",
      "Community environment impact",
    ],
    tech: ["Python", "IoT", "AI"],
  },
  {
    id: "health-advocate",
    index: "02",
    title: "HealthAdvocate",
    kicker: "ALX Kenya",
    description:
      "An AI web application prototype focused on promoting health advocacy of patients, built using Python and Jupyter notebook platforms.",
    features: [
      "AI-powered health advocacy",
      "Patient-focused interface",
      "Data-driven insights",
      "Web application prototype",
    ],
    tech: ["Python", "Jupyter", "AI"],
  },
  {
    id: "brain-cancer-deepfocus",
    index: "03",
    title: "Brain Cancer DeepFocus System",
    kicker: "Young Scientists Kenya",
    description:
      "A Machine Learning diagnostic framework concept designed to automate and enhance the identification of malignant brain tumors and improve patient prognosis and clinical outcomes by radiologists. Earned an exhibition award at the 2024 Young Scientists Kenya Science Fair.",
    features: [
      "ML-powered tumor identification",
      "Clinical outcome improvement",
      "Automated diagnostics",
      "Award-winning concept",
    ],
    tech: ["Python", "Machine Learning", "AI"],
  },
];

// ─── Experience ────────────────────────────────────────────────────────────

export interface ExperienceItem {
  type: "work" | "education";
  title: string;
  organization: string;
  location: string;
  period: string;
  startYear: number;
  details: string[];
  score?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    type: "education",
    title: "High School Diploma (KCSE)",
    organization: "Kanga High School",
    location: "Migori, Kenya",
    period: "Aug 2021 – Nov 2024",
    startYear: 2021,
    details: ["Overall grade: A-"],
    score: "A-",
  },
  {
    type: "work",
    title: "Assistant Instructor",
    organization: "CODEJIKA STEM Bootcamp",
    location: "Migori, Kenya",
    period: "Sept 2022 – Nov 2022",
    startYear: 2022,
    details: [
      "Supported over 50 students during coding boot camp sessions by simplifying technical concepts and guiding learners through practical web programming activities.",
      "Cooperated with the lead organizer and mentor during project development activities, problem-solving initiatives, creativity challenges and teamwork.",
    ],
  },
  {
    type: "education",
    title: "Pathway Program Certificate",
    organization: "African Leadership Experience",
    location: "Nairobi, Kenya",
    period: "Apr 2025 – Dec 2025",
    startYear: 2025,
    details: [
      "Average Score: 87% out of 100%",
      "A rigorous foundation program designed to prepare learners to excel in university and in future careers in technology and entrepreneurship.",
    ],
    score: "87%",
  },
  {
    type: "work",
    title: "Team Project Lead Manager",
    organization: "African Leadership Experience (ALX) Kenya",
    location: "Nairobi",
    period: "Apr 2025 – Dec 2025",
    startYear: 2025,
    details: [
      "Contributed to the development of an AI web application prototype (HealthAdvocate) using Python and Jupyter notebook platforms.",
      "Formulated the design and development of the web app, translating ideas into practical technical answers and supporting product deployment.",
      "Developed an agile team framework, led with servant leadership, collaboration, active communication, conflict management and reflective thinking.",
    ],
  },
  {
    type: "education",
    title: "Bachelor of Engineering, Civil Engineering",
    organization: "Technical University of Kenya",
    location: "Nairobi",
    period: "Sept 2025 – Present",
    startYear: 2025,
    details: [],
  },
  {
    type: "education",
    title: "Bachelor of Science in Software Engineering",
    organization: "Frontier Institute of Technology",
    location: "Jackson, Wyoming (WY)",
    period: "Aug 2026 – Present",
    startYear: 2026,
    details: [],
  },
  {
    type: "work",
    title: "Millennium Fellow",
    organization: "Millennium Campus Network (MCN) & UN Academic Impact",
    location: "Nairobi, Kenya",
    period: "Aug 2026 – Dec 2026",
    startYear: 2026,
    details: [
      "Selected to advance the UN Sustainable Development Goals focusing on Industry, Innovation and Infrastructure (SDG 9) and Sustainable Cities and Communities (SDG 11).",
      "Collaborating on a Waste Intelligence Project to develop IoT sensors with real-time bin monitoring and AI-assisted waste management.",
    ],
  },
];

// ─── Certifications ───────────────────────────────────────────────────────

export interface Certification {
  title: string;
  issuer: string;
  period: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Aspire Leaders Program",
    issuer: "Aspire Institute",
    period: "Feb 2026 – Apr 2026",
  },
  {
    title: "ALX Pathway Foundations",
    issuer: "ALX Kenya",
    period: "Apr 2025 – Dec 2025",
  },
];

// ─── Achievements ─────────────────────────────────────────────────────────

export interface Achievement {
  title: string;
  caption: string;
  detail: string;
  index: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Aspire Institute Award",
    caption: "Leadership & Collaboration",
    detail: "2026 Cohort",
    index: "01",
  },
  {
    title: "ALA Finalist",
    caption: "African Leadership Academy",
    detail: "2023–2024, demonstrating servant leadership, collaboration, innovation and sustainability",
    index: "02",
  },
  {
    title: "Exhibition Award",
    caption: "Brain Cancer DeepFocus System",
    detail: "2024 Young Scientists Kenya Science Fair",
    index: "03",
  },
  {
    title: "Participatory Excellence",
    caption: "CEMASTEA — IoT Field",
    detail: "2022–2023",
    index: "04",
  },
  {
    title: "Top Contributor",
    caption: "CodeJIKA Coding Bootcamp",
    detail: "Performance award, 2022",
    index: "05",
  },
];

// ─── Quick facts for About section ────────────────────────────────────────

export const QUICK_FACTS = [
  { label: "Location", value: PROFILE.location },
  { label: "Education", value: "B.Eng Civil Engineering — TU Kenya" },
  { label: "Also studying", value: "B.Sc Software Engineering — Frontier Institute" },
  { label: "Email", value: PROFILE.email },
] as const;


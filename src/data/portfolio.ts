export type ProjectLink = {
  label: string;
  href: string;
  kind: "code" | "demo";
};

export type Project = {
  id: string;
  name: string;
  version: string;
  tagline: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  glyph: "map" | "shield" | "chain" | "pulse";
  status: "shipped" | "exploration";
  install: string;
  preview: string[];
  problem: string;
  features: string[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  detail: string;
  commit: string;
  branch: string;
};

export type Service = {
  name: string;
  detail: string;
  capabilities: string[];
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const RESUME_PATH = `${BASE_PATH}/Vedant_Jannu_FullStack_Resume%20(1).pdf`;

export type CommandId =
  | "help"
  | "whoami"
  | "about"
  | "stack"
  | "work"
  | "path"
  | "services"
  | "contact"
  | "resume"
  | "theme"
  | "ls"
  | "cat"
  | "sudo"
  | "clear";

export const SITE = {
  name: "Vedant Jannu",
  role: "Full-Stack Developer",
  location: "Mumbai, India",
  email: "vedantjannu.work@gmail.com",
  github: "https://github.com/VedantJannu-009",
  linkedin: "https://linkedin.com/in/vedant-jannu",
  availability: "Open to full-time roles and freelance work",
  intro:
    "IT engineering graduate with a cybersecurity focus, building responsive web applications, reliable backends, and AI-powered features.",
} as const;

export const COMMANDS: Record<
  CommandId,
  {
    label: string;
    description: string;
    sectionId: string | null;
    summary: string;
    meta: Array<[string, string]>;
  }
> = {
  help: {
    label: "help",
    description: "List the available commands",
    sectionId: null,
    summary: "A keyboard-first index of everything you can inspect.",
    meta: [
      ["mode", "read-only"],
      ["hint", "open <command>"],
      ["shortcuts", "↑ ↓ history"],
    ],
  },
  whoami: {
    label: "whoami",
    description: "Identity and availability",
    sectionId: "about",
    summary: "Vedant Jannu — full-stack developer based in Mumbai.",
    meta: [
      ["focus", "web + AI + security"],
      ["status", "available"],
      ["location", "Mumbai, India"],
    ],
  },
  about: {
    label: "about",
    description: "Background and approach",
    sectionId: "about",
    summary: "IT graduate, full-stack builder, cybersecurity-minded problem solver.",
    meta: [
      ["base", "Mumbai"],
      ["work", "full-time + freelance"],
      ["angle", "clean architecture"],
    ],
  },
  stack: {
    label: "stack",
    description: "Tools and technologies",
    sectionId: "stack",
    summary: "Frontend, backend, databases, tooling, and security fundamentals.",
    meta: [
      ["core", "React · Node · TypeScript"],
      ["data", "MongoDB · MySQL · PostgreSQL"],
      ["extra", "Docker · Git · Python"],
    ],
  },
  work: {
    label: "work",
    description: "Featured projects",
    sectionId: "work",
    summary: "Four concrete projects across mobile, AI, blockchain, and local-first web.",
    meta: [
      ["count", "4 highlighted"],
      ["range", "Flutter → Solidity → React"],
      ["proof", "code + demo links"],
    ],
  },
  path: {
    label: "path",
    description: "Experience and education",
    sectionId: "path",
    summary: "Two internships and an IT engineering foundation.",
    meta: [
      ["internships", "2"],
      ["education", "B.E. in Information Technology (BE IT)"],
      ["signal", "teaching + security audit"],
    ],
  },
  services: {
    label: "services",
    description: "What I can help with",
    sectionId: "services",
    summary: "Full-stack delivery, frontend craft, and practical AI integration.",
    meta: [
      ["delivery", "web + AI"],
      ["style", "product-minded"],
      ["mode", "roles + freelance"],
    ],
  },
  contact: {
    label: "contact",
    description: "Reach Vedant directly",
    sectionId: "contact",
    summary: "Email, GitHub, LinkedIn, and a terminal-style contact draft — no gate.",
    meta: [
      ["email", SITE.email],
      ["social", "GitHub · LinkedIn"],
      ["reply", "full-time + freelance"],
    ],
  },
  resume: {
    label: "resume",
    description: "Open the resume PDF",
    sectionId: null,
    summary: "Direct PDF access with view and download actions.",
    meta: [
      ["path", RESUME_PATH],
      ["format", "pdf"],
      ["action", "view + download"],
    ],
  },
  theme: {
    label: "theme",
    description: "Switch the accent color",
    sectionId: null,
    summary: "Four restrained terminal accents: amber, green, cyan, and purple.",
    meta: [
      ["usage", "theme <color>"],
      ["bare", "cycle accent"],
      ["saved", "local storage"],
    ],
  },
  ls: {
    label: "ls",
    description: "List virtual files",
    sectionId: null,
    summary: "A small imaginary filesystem that points back to real portfolio data.",
    meta: [
      ["root", "/portfolio"],
      ["entries", "7 files"],
      ["next", "cat <file>"],
    ],
  },
  cat: {
    label: "cat",
    description: "Read a virtual file",
    sectionId: null,
    summary: "Prints a file from the console filesystem, or explains that it does not exist.",
    meta: [
      ["usage", "cat <file>"],
      ["format", "plain text"],
      ["source", "portfolio data"],
    ],
  },
  sudo: {
    label: "sudo",
    description: "Request elevated access",
    sectionId: null,
    summary: "One carefully gated joke: sudo hire-me. No privileges are actually granted.",
    meta: [
      ["usage", "sudo hire-me"],
      ["state", "pending approval"],
      ["effect", "confetti"],
    ],
  },
  clear: {
    label: "clear",
    description: "Clear the console",
    sectionId: null,
    summary: "Reset the output log without leaving the workbench.",
    meta: [
      ["effect", "console only"],
      ["history", "preserved"],
      ["state", "inspector holds"],
    ],
  },
};

export const COMMAND_ORDER: CommandId[] = [
  "help",
  "whoami",
  "about",
  "stack",
  "work",
  "path",
  "services",
  "contact",
  "resume",
  "theme",
  "clear",
];

export const EXTRA_COMMAND_ORDER: CommandId[] = ["ls", "cat", "sudo"];

export const QUICK_COMMANDS: CommandId[] = ["work", "contact", "help"];

export const SUGGESTION_CHIPS: ReadonlyArray<{ label: string; value: string; primary?: boolean }> = [
  { label: "help", value: "help" },
  { label: "skills", value: "skills" },
  { label: "projects", value: "projects" },
  { label: "experience", value: "experience" },
  { label: "contact", value: "contact" },
  { label: "resume", value: "resume" },
  { label: "theme", value: "theme" },
  { label: "sudo hire-me", value: "sudo hire-me" },
];

export const VIRTUAL_FILES = [
  "about.txt",
  "skills.json",
  "projects.md",
  "experience.txt",
  "contact.txt",
  "resume.txt",
  "theme.css",
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "REST APIs"],
  },
  {
    label: "Data",
    items: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    label: "Tools",
    items: ["Git", "Docker", "Vercel"],
  },
  { label: "Security", items: ["Cybersecurity fundamentals"] },
];

export const PROJECTS: Project[] = [
  {
    id: "tour-buddy",
    name: "Tour Buddy",
    version: "v1.0.0",
    tagline: "Travel safety, made tangible",
    summary:
      "A Flutter travel companion with MongoDB-backed data and Google Maps integration, built around SOS alerts, location sharing, and route awareness.",
    stack: ["Flutter", "MongoDB", "Google Maps API"],
    links: [
      {
        label: "View code",
        href: "https://github.com/VedantJannu-009/packurbag",
        kind: "code",
      },
    ],
    glyph: "map",
    status: "shipped",
    install: "$ git clone https://github.com/VedantJannu-009/packurbag.git",
    preview: ["map.ready()", "sos.dispatch()", "location.share()"],
    problem: "Travel safety information is scattered when a trip stops going to plan.",
    features: ["SOS alerts", "Location sharing", "Map-based route awareness"],
  },
  {
    id: "toxic-behavior-detection",
    name: "Toxic Behavior Detection",
    version: "v1.0.0",
    tagline: "Language under inspection",
    summary:
      "An NLP and machine-learning project that detects toxic language, paired with a Discord bot for applying the classifier in a real community setting.",
    stack: ["Python", "NLP", "Machine Learning"],
    links: [
      {
        label: "Detection code",
        href: "https://github.com/VedantJannu-009/Toxicity_detector",
        kind: "code",
      },
      {
        label: "Discord bot",
        href: "https://github.com/VedantJannu-009/discord_bot",
        kind: "code",
      },
    ],
    glyph: "shield",
    status: "shipped",
    install: "$ git clone https://github.com/VedantJannu-009/Toxicity_detector.git",
    preview: ["model.predict(text)", "label: toxic | safe", "discord.moderate()"],
    problem: "Manual moderation does not scale to fast-moving community channels.",
    features: ["Toxicity classifier", "Discord bot integration", "Python training workflow"],
  },
  {
    id: "healthcare-blockchain",
    name: "Healthcare Blockchain",
    version: "v1.0.0",
    tagline: "Records with provenance",
    summary:
      "A Solidity and Ethereum healthcare management system exploring patient-record integrity, with a deployed demo available to try.",
    stack: ["Solidity", "Ethereum", "Blockchain"],
    links: [
      {
        label: "View code",
        href: "https://github.com/VedantJannu-009/Blockchain-healthcaremanagementsystem",
        kind: "code",
      },
      {
        label: "Live demo",
        href: "https://healthcaremanagementsystem.vercel.app/",
        kind: "demo",
      },
    ],
    glyph: "chain",
    status: "shipped",
    install: "$ git clone https://github.com/VedantJannu-009/Blockchain-healthcaremanagementsystem.git",
    preview: ["record.write()", "hash(record)", "verify(owner)"],
    problem: "Patient records need a verifiable trail of who changed what and when.",
    features: ["Solidity record contract", "Ethereum-backed integrity", "Deployed demo"],
  },
  {
    id: "fitness-tracker",
    name: "Personal Fitness Tracker",
    version: "v1.0.0",
    tagline: "Local-first progress",
    summary:
      "A React and Dexie.js fitness tracker that keeps workout data in the browser, designed for fast offline-friendly interactions with a focused CSS interface.",
    stack: ["React", "JavaScript", "Dexie.js", "CSS"],
    links: [],
    glyph: "pulse",
    status: "shipped",
    install: "$ npm install ./fitness-tracker",
    preview: ["db.workouts.put()", "offline: true", "streak.sync()"],
    problem: "Logging workouts should not require an account or a network round trip.",
    features: ["Dexie.js local storage", "Offline-friendly UI", "Focused CSS interface"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Developer Intern",
    organization: "Engineering Future",
    period: "Internship",
    detail: "Trained and guided 200+ students in software development fundamentals.",
    commit: "feat: trained 200+ students",
    branch: "teaching",
  },
  {
    role: "Cyber Security Intern",
    organization: "Exposy Data Lab",
    period: "Internship",
    detail: "Assessed 15+ systems and identified 50+ security gaps.",
    commit: "fix: surfaced 50+ security gaps",
    branch: "security",
  },
];

export const EDUCATION: ExperienceItem = {
  role: "B.E. in Information Technology (BE IT)",
  organization: "Education",
  period: "2025",
  detail: "IT graduate with an interest in cybersecurity, problem-solving, and dependable software.",
  commit: "chore: completed BE IT degree",
  branch: "education",
};

export const SERVICES: Service[] = [
  {
    name: "Web Development",
    detail: "End-to-end web applications with performance and security in mind.",
    capabilities: ["Full-stack builds", "Responsive layouts", "Production deploys"],
  },
  {
    name: "Frontend Development",
    detail: "Interactive React and TypeScript interfaces with precise visual craft.",
    capabilities: ["Component architecture", "Micro-interactions", "Accessibility"],
  },
  {
    name: "Backend Development",
    detail: "Reliable APIs, authentication, and data models for real products.",
    capabilities: ["Node.js + Express", "REST APIs", "Database design"],
  },
  {
    name: "AI Integration",
    detail: "Practical AI features connected to real product workflows.",
    capabilities: ["LLM workflows", "Agents + automation", "Python tooling"],
  },
];

export const STATS = [
  { value: "04", label: "highlighted projects" },
  { value: "02", label: "internships" },
  { value: "10+", label: "technologies used" },
] as const;

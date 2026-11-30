import {
  COMMANDS,
  COMMAND_ORDER,
  EXPERIENCE,
  EXTRA_COMMAND_ORDER,
  PROJECTS,
  RESUME_PATH,
  SERVICES,
  SITE,
  SKILL_GROUPS,
  VIRTUAL_FILES,
  type CommandId,
} from "@/data/portfolio";
import { ACCENT_LABELS, ACCENTS, getAccent, isAccent } from "@/lib/theme";

export type LineKind =
  | "system"
  | "prompt"
  | "accent"
  | "text"
  | "muted"
  | "success"
  | "error"
  | "link";

export type LineAction = "copy-email" | "download-resume";

export type TerminalLine = {
  kind: LineKind;
  text: string;
  href?: string;
  command?: CommandId;
  action?: LineAction;
};

export type ParsedInput =
  | { type: "command"; command: CommandId }
  | { type: "open"; command: CommandId }
  | { type: "project"; projectId: string }
  | { type: "resume-download" }
  | { type: "cat"; file: string }
  | { type: "theme"; accent?: string }
  | { type: "sudo" }
  | { type: "unknown"; value: string }
  | { type: "empty" };

export const HERO_COMMAND = "npx vedant-jannu";

export const HERO_INSTALL_LINES = [
  "resolved skills",
  `loaded ${PROJECTS.length} projects`,
  "ready",
] as const;

export const HERO_BANNER = [
  " __     __  _____   ____       _      _   _   _____ ",
  " \\ \\   / / | ____| |  _ \\     / \\    | \\ | | |_   _|",
  "  \\ \\ / /  |  _|   | | | |   / _ \\   |  \\| |   | |  ",
  "   \\ V /   | |___  | |_| |  / ___ \\  | |\\  |   | |  ",
  "    \\_/    |_____| |____/  /_/   \\_  |_| \\_|   |_|  ",
  "",
  "      _      _      _   _   _   _   _   _ ",
  "     | |    / \\    | \\ | | | \\ | | | | | |",
  "  _  | |   / _ \\   |  \\| | |  \\| | | | | |",
  " | |_| |  / ___ \\  | |\\  | | |\\  | | |_| |",
  "  \\___/  /_/   \\_  |_| \\_| |_| \\_|  \\___/ ",
] as const;


const ALIASES: Record<string, CommandId> = {
  "?": "help",
  me: "whoami",
  skills: "stack",
  tech: "stack",
  projects: "work",
  experience: "path",
  education: "path",
  services: "services",
  hire: "contact",
  email: "contact",
  cv: "resume",
  cls: "clear",
};

function normalize(raw: string): string {
  return raw
    .trim()
    .replace(/^\$/, "")
    .replace(/^npx\s+vedant(?:-jannu)?(?:\s+--(?:interactive|help))?\s*/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function resolveCommand(value: string): CommandId | null {
  const ids: readonly string[] = [...COMMAND_ORDER, ...EXTRA_COMMAND_ORDER];
  if (ids.includes(value)) {
    return value as CommandId;
  }
  return ALIASES[value] ?? null;
}

function findProject(query: string) {
  const value = query.trim().toLowerCase();
  return PROJECTS.find(
    (project) =>
      project.id === value ||
      project.name.toLowerCase() === value ||
      project.id.includes(value) ||
      project.name.toLowerCase().includes(value),
  );
}

export function parseInput(raw: string): ParsedInput {
  const value = raw.trim();

  if (/^npx\s+vedant(?:-jannu)?(?:\s+--(?:interactive|help))?$/i.test(value)) {
    return { type: "command", command: "help" };
  }

  const normalized = normalize(value);

  if (!normalized) {
    return { type: "empty" };
  }

  if (normalized === "resume --download" || normalized === "cv --download") {
    return { type: "resume-download" };
  }

  if (normalized.startsWith("open ")) {
    const target = normalize(normalized.slice(5));
    const command = resolveCommand(target);
    return command ? { type: "open", command } : { type: "unknown", value };
  }

  if (normalized === "sudo hire-me" || normalized.startsWith("sudo hire")) {
    return { type: "sudo" };
  }

  if (normalized.startsWith("project ")) {
    const project = findProject(normalized.slice(8));
    return project ? { type: "project", projectId: project.id } : { type: "unknown", value };
  }

  if (normalized.startsWith("cat ")) {
    const file = normalized.slice(4).trim();
    return file ? { type: "cat", file } : { type: "unknown", value };
  }

  if (normalized.startsWith("theme ")) {
    return { type: "theme", accent: normalized.slice(6).trim() };
  }

  const command = resolveCommand(normalized);
  return command ? { type: "command", command } : { type: "unknown", value };
}

export function getBootLines(): TerminalLine[] {
  return [
    { kind: "system", text: "vedant@portfolio — session initialized" },
    { kind: "muted", text: "type a command, or use the rail on the left" },
    { kind: "prompt", text: `$ ${HERO_COMMAND}` },
  ];
}

export function getCommandLines(command: CommandId): TerminalLine[] {
  switch (command) {
    case "help":
      return [
        { kind: "accent", text: "AVAILABLE COMMANDS" },
        ...[...COMMAND_ORDER, ...EXTRA_COMMAND_ORDER]
          .filter((id) => id !== "clear")
          .map<TerminalLine>((id) => ({
            kind: "text",
            text: `${COMMANDS[id].label.padEnd(10)} ${COMMANDS[id].description}`,
            command: id,
          })),
        { kind: "muted", text: "aliases: skills · projects · experience · hire · cv" },
        { kind: "muted", text: "try: project tour-buddy  |  tab complete  |  ⌘/Ctrl+K palette" },
        { kind: "muted", text: "open <command> jumps to proof  |  ↑ ↓ history" },
      ];

    case "whoami":
      return [
        { kind: "accent", text: SITE.name },
        { kind: "text", text: SITE.role },
        { kind: "muted", text: `${SITE.location} · ${SITE.availability}` },
        { kind: "text", text: SITE.intro },
      ];

    case "about":
      return [
        { kind: "accent", text: "ABOUT / VEDANT" },
        { kind: "text", text: SITE.intro },
        { kind: "muted", text: "Approach: clean architecture, careful performance, and interfaces that feel deliberate." },
        { kind: "muted", text: "Focus: full-stack web, AI-powered features, and security fundamentals." },
      ];

    case "stack":
      return [
        { kind: "accent", text: "STACK / VERIFIED" },
        ...SKILL_GROUPS.flatMap<TerminalLine>((group) => [
          { kind: "muted", text: `${group.label.toUpperCase()}: ${group.items.join(" · ")}` },
        ]),
      ];

    case "work":
      return [
        { kind: "accent", text: "WORK / 4 HIGHLIGHTED PROJECTS" },
        ...PROJECTS.flatMap<TerminalLine>((project) => [
          { kind: "text", text: `${project.name} — ${project.tagline}` },
          { kind: "muted", text: `  ${project.stack.join(" · ")}` },
          ...project.links.map<TerminalLine>((link) => ({
            kind: "link",
            text: `  ↗ ${link.label}`,
            href: link.href,
          })),
          ...(project.links.length === 0
            ? [{ kind: "muted" as const, text: "  no public link supplied" }]
            : []),
        ]),
      ];

    case "path":
      return [
        { kind: "accent", text: "PATH / EXPERIENCE" },
        ...EXPERIENCE.flatMap<TerminalLine>((item) => [
          { kind: "text", text: `${item.role} · ${item.organization}` },
          { kind: "muted", text: `  ${item.period} — ${item.detail}` },
        ]),
        { kind: "muted", text: "Education · B.E. in Information Technology (BE IT)" },
      ];

    case "services":
      return [
        { kind: "accent", text: "SERVICES / AVAILABLE" },
        ...SERVICES.flatMap<TerminalLine>((service) => [
          { kind: "text", text: `${service.name} — ${service.detail}` },
          { kind: "muted", text: `  ${service.capabilities.join(" · ")}` },
        ]),
      ];

    case "contact":
      return [
        { kind: "accent", text: "CONTACT / DIRECT ROUTES" },
        { kind: "link", text: SITE.email, action: "copy-email" },
        { kind: "muted", text: "click the email line to copy it" },
        { kind: "link", text: "GitHub ↗", href: SITE.github },
        { kind: "link", text: "LinkedIn ↗", href: SITE.linkedin },
        { kind: "success", text: SITE.availability },
      ];

    case "resume":
      return [
        { kind: "muted", text: "opening resume..." },
        { kind: "muted", text: "download: run `resume --download`" },
      ];

    case "theme":
      return getThemeLines(getAccent());

    case "ls":
      return [
        { kind: "accent", text: "VIRTUAL FILESYSTEM / PORTFOLIO" },
        ...VIRTUAL_FILES.map<TerminalLine>((file) => ({
          kind: "text",
          text: `  ${file}`,
          command: file === "about.txt" ? "about" : file === "skills.json" ? "stack" : undefined,
        })),
        { kind: "muted", text: `try: cat ${VIRTUAL_FILES[0]}` },
      ];

    case "cat":
      return [
        { kind: "accent", text: "CAT / READ FILE" },
        { kind: "muted", text: `usage: cat <file>  |  run ls to list files` },
      ];

    case "sudo":
      return [
        { kind: "accent", text: "SUDO / HIRE-ME" },
        { kind: "text", text: "privilege escalation declined; enthusiasm accepted" },
        { kind: "success", text: `recruitment request queued → ${SITE.email}` },
        { kind: "muted", text: "no servers were touched in the making of this joke" },
      ];

    case "clear":
      return [{ kind: "system", text: "Console cleared." }];
  }
}

export function getThemeLines(accent: string): TerminalLine[] {
  const active = isAccent(accent) ? accent : "amber";
  return [
    { kind: "accent", text: `ACCENT / ${ACCENT_LABELS[active].toUpperCase()}` },
    { kind: "text", text: `active accent: ${active}` },
    { kind: "muted", text: `options: ${ACCENTS.join(" · ")}` },
    { kind: "muted", text: "run `theme <color>` or just `theme` to cycle" },
  ];
}

export function getProjectLines(projectId: string): TerminalLine[] {
  const project = findProject(projectId);
  if (!project) {
    return [
      { kind: "error", text: `no project named '${projectId}' in the index` },
      { kind: "muted", text: `run projects to see ${PROJECTS.length} valid names` },
    ];
  }

  return [
    { kind: "accent", text: `PROJECT / ${project.name.toUpperCase()}` },
    { kind: "text", text: project.tagline },
    { kind: "text", text: project.summary },
    { kind: "muted", text: `stack: ${project.stack.join(" · ")}` },
    { kind: "muted", text: `status: ${project.status}` },
    ...project.links.map<TerminalLine>((link) => ({
      kind: "link",
      text: `↗ ${link.label}`,
      href: link.href,
    })),
    ...(project.links.length === 0
      ? [{ kind: "muted" as const, text: "no public link supplied" }]
      : []),
  ];
}

export function getFileLines(file: string): TerminalLine[] {
  const name = file.trim().toLowerCase().replace(/^\.\//, "");

  switch (name) {
    case "about.txt":
      return [{ kind: "accent", text: `cat ${name}` }, ...getCommandLines("about")];
    case "skills.json":
      return [{ kind: "accent", text: `cat ${name}` }, ...getCommandLines("stack")];
    case "projects.md":
      return [{ kind: "accent", text: `cat ${name}` }, ...getCommandLines("work")];
    case "experience.txt":
      return [{ kind: "accent", text: `cat ${name}` }, ...getCommandLines("path")];
    case "contact.txt":
      return [{ kind: "accent", text: `cat ${name}` }, ...getCommandLines("contact")];
    case "resume.txt":
      return [{ kind: "accent", text: `cat ${name}` }, ...getCommandLines("resume")];
    case "theme.css":
      return [{ kind: "accent", text: `cat ${name}` }, ...getThemeLines(getAccent())];
    default:
      return [
        { kind: "error", text: `cat: ${name}: no such virtual file` },
        { kind: "muted", text: `run ls to see ${VIRTUAL_FILES.length} files that do exist` },
      ];
  }
}

export function getInvalidThemeLines(value: string): TerminalLine[] {
  return [
    { kind: "error", text: `theme: '${value}' is not an accent` },
    { kind: "muted", text: `valid accents: ${ACCENTS.join(" · ")}` },
  ];
}

export function getUnknownLines(value: string): TerminalLine[] {
  const responses = [
    `command not found: ${value}. even the shell raised an eyebrow.`,
    `${value}: no such command. try 'help' before the terminal gets opinionated.`,
    `unknown command '${value}'. the grep fairies are on break.`,
  ];
  return [
    { kind: "error", text: responses[value.length % responses.length] },
    { kind: "muted", text: "run `help` to list available commands" },
  ];
}

export function getResumeDownloadLines(): TerminalLine[] {
  return [
    { kind: "accent", text: "RESUME / DOWNLOAD" },
    { kind: "success", text: `downloaded: ${RESUME_PATH}` },
  ];
}

export function getCopyLines(success: boolean): TerminalLine[] {
  return success
    ? [{ kind: "success", text: `copied: ${SITE.email}` }]
    : [{ kind: "error", text: "clipboard unavailable — select the email manually" }];
}

export function getOpenNotice(command: CommandId): TerminalLine {
  const sectionId = COMMANDS[command].sectionId;
  return {
    kind: "muted",
    text: sectionId ? `scrolled to #${sectionId}` : "no section attached — output only",
  };
}

export function completeInput(raw: string): string | null {
  const input = raw.replace(/^\$/, "").trimStart();
  if (!input.trim()) return null;

  const lower = input.toLowerCase();

  if (lower.startsWith("project ")) {
    const partial = lower.slice(8).trim();
    const match = PROJECTS.find(
      (project) => project.id.startsWith(partial) || project.name.toLowerCase().startsWith(partial),
    );
    return match ? `project ${match.id}` : null;
  }

  if (lower.startsWith("cat ")) {
    const partial = lower.slice(4).trim();
    const match = VIRTUAL_FILES.find((file) => file.startsWith(partial));
    return match ? `cat ${match}` : null;
  }

  if (lower.startsWith("theme ")) {
    const partial = lower.slice(6).trim();
    const match = ACCENTS.find((accent) => accent.startsWith(partial));
    return match ? `theme ${match}` : null;
  }

  const candidates = [
    ...COMMAND_ORDER,
    "resume --download",
    ...EXTRA_COMMAND_ORDER,
    ...Object.keys(ALIASES),
    "sudo hire-me",
    ...PROJECTS.map((project) => `project ${project.id}`),
  ];

  const match = candidates.find((candidate) => candidate.startsWith(lower) && candidate !== lower);
  return match ?? null;
}

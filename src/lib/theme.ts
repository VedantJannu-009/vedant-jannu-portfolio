export const ACCENTS = ["amber", "green", "cyan", "purple"] as const;

export type AccentName = (typeof ACCENTS)[number];

export const ACCENT_LABELS: Record<AccentName, string> = {
  amber: "amber",
  green: "green",
  cyan: "cyan",
  purple: "purple",
};

export const MODES = ["dark", "light"] as const;

export type Mode = (typeof MODES)[number];

const STORAGE_KEY = "portfolio:accent";
const MODE_STORAGE_KEY = "portfolio:mode";

export function isAccent(value: string): value is AccentName {
  return (ACCENTS as readonly string[]).includes(value);
}

export function getAccent(): AccentName {
  if (typeof window === "undefined") return "amber";

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && isAccent(stored)) return stored;

  const fromDocument = document.documentElement.dataset.accent;
  if (fromDocument && isAccent(fromDocument)) return fromDocument;

  return "amber";
}

export function applyAccent(accent: AccentName): void {
  if (typeof window === "undefined") return;

  document.documentElement.dataset.accent = accent;
  window.localStorage.setItem(STORAGE_KEY, accent);
  window.dispatchEvent(new CustomEvent("portfolio:accent-change", { detail: accent }));
}

export function cycleAccent(current: AccentName): AccentName {
  const index = ACCENTS.indexOf(current);
  return ACCENTS[(index + 1) % ACCENTS.length];
}

export function isMode(value: string): value is Mode {
  return (MODES as readonly string[]).includes(value);
}

export function getMode(): Mode {
  if (typeof window === "undefined") return "dark";

  const stored = window.localStorage.getItem(MODE_STORAGE_KEY);
  if (stored && isMode(stored)) return stored;

  const fromDocument = document.documentElement.dataset.mode;
  if (fromDocument && isMode(fromDocument)) return fromDocument;

  return "dark";
}

export function applyMode(mode: Mode): void {
  if (typeof window === "undefined") return;

  document.documentElement.dataset.mode = mode;
  window.localStorage.setItem(MODE_STORAGE_KEY, mode);
  window.dispatchEvent(new CustomEvent("portfolio:mode-change", { detail: mode }));
}

export function toggleMode(current: Mode): Mode {
  return current === "dark" ? "light" : "dark";
}

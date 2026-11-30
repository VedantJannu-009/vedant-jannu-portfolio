"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, FileDown, Link2, Mail, Moon, Palette, Search, Sun } from "lucide-react";
import { PROJECTS, RESUME_PATH, SITE, type Project } from "@/data/portfolio";
import {
  ACCENTS,
  ACCENT_LABELS,
  applyAccent,
  applyMode,
  type AccentName,
  type Mode,
} from "@/lib/theme";

type PaletteItem = {
  id: string;
  label: string;
  hint: string;
  group: string;
  keywords: string;
  icon: typeof Search;
  action: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const notify = useCallback((text: string) => {
    window.dispatchEvent(new CustomEvent("portfolio:notify", { detail: text }));
  }, []);

  const scrollToId = useCallback((id: string) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      notify(`copied: ${SITE.email}`);
    } catch {
      notify("clipboard unavailable — select the email manually");
    }
  }, [notify]);

  const openExternal = useCallback(
    (label: string, href: string) => {
      window.open(href, "_blank", "noreferrer");
      notify(`opened ${label}`);
    },
    [notify],
  );

  const viewResume = useCallback(() => {
    const link = document.createElement("a");
    link.href = RESUME_PATH;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
    notify(`opened resume: ${RESUME_PATH}`);
  }, [notify]);

  const downloadResume = useCallback(() => {
    const link = document.createElement("a");
    link.href = RESUME_PATH;
    link.download = "Vedant_Jannu_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    notify(`downloaded: ${RESUME_PATH}`);
  }, [notify]);

  const setTheme = useCallback(
    (accent: AccentName) => {
      applyAccent(accent);
      notify(`accent set to ${accent}`);
    },
    [notify],
  );

  const setMode = useCallback(
    (mode: Mode) => {
      applyMode(mode);
      notify(`mode set to ${mode}`);
    },
    [notify],
  );

  const items = useMemo<PaletteItem[]>(() => {
    const navigation: PaletteItem[] = [
      { id: "nav-about", label: "Go to about", hint: "#about", group: "Navigate", keywords: "about identity whoami", icon: Search, action: () => scrollToId("about") },
      { id: "nav-stack", label: "Go to skills", hint: "#stack", group: "Navigate", keywords: "skills stack tech", icon: Search, action: () => scrollToId("stack") },
      { id: "nav-work", label: "Go to projects", hint: "#work", group: "Navigate", keywords: "projects work", icon: Search, action: () => scrollToId("work") },
      { id: "nav-path", label: "Go to experience", hint: "#path", group: "Navigate", keywords: "experience path internships", icon: Search, action: () => scrollToId("path") },
      { id: "nav-services", label: "Go to services", hint: "#services", group: "Navigate", keywords: "services help", icon: Search, action: () => scrollToId("services") },
      { id: "nav-contact", label: "Go to contact", hint: "#contact", group: "Navigate", keywords: "contact email hire", icon: Search, action: () => scrollToId("contact") },
    ];

    const projects: PaletteItem[] = PROJECTS.map((project: Project) => ({
      id: `project-${project.id}`,
      label: project.name,
      hint: project.tagline,
      group: "Projects",
      keywords: `${project.name} ${project.stack.join(" ")}`,
      icon: ArrowUpRight,
      action: () => scrollToId(`project-${project.id}`),
    }));

    const themes: PaletteItem[] = ACCENTS.map((accent) => ({
      id: `theme-${accent}`,
      label: `Theme: ${ACCENT_LABELS[accent]}`,
      hint: "switch accent",
      group: "Theme",
      keywords: `theme accent color ${accent}`,
      icon: Palette,
      action: () => setTheme(accent),
    }));

    const modes: PaletteItem[] = [
      { id: "mode-dark", label: "Mode: dark", hint: "terminal default", group: "Mode", keywords: "mode dark theme light", icon: Moon, action: () => setMode("dark") },
      { id: "mode-light", label: "Mode: light", hint: "paper terminal", group: "Mode", keywords: "mode light theme dark", icon: Sun, action: () => setMode("light") },
    ];

    const actions: PaletteItem[] = [
      { id: "copy-email", label: "Copy email", hint: SITE.email, group: "Actions", keywords: "copy email contact", icon: Mail, action: () => void copyEmail() },
      { id: "open-github", label: "Open GitHub", hint: "external", group: "Actions", keywords: "github code profile", icon: Link2, action: () => openExternal("GitHub", SITE.github) },
      { id: "open-linkedin", label: "Open LinkedIn", hint: "external", group: "Actions", keywords: "linkedin profile", icon: Link2, action: () => openExternal("LinkedIn", SITE.linkedin) },
      {
        id: "view-resume",
        label: "View resume",
        hint: "new tab",
        group: "Actions",
        keywords: "resume cv view pdf",
        icon: Link2,
        action: viewResume,
      },
      {
        id: "download-resume",
        label: "Download resume",
        hint: RESUME_PATH,
        group: "Actions",
        keywords: "resume cv download",
        icon: FileDown,
        action: downloadResume,
      },
    ];

    return [...navigation, ...projects, ...themes, ...modes, ...actions];
  }, [copyEmail, downloadResume, openExternal, scrollToId, setMode, setTheme, viewResume]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
        return;
      }

      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("portfolio:open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("portfolio:open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }

    setSelected(0);
    const timer =       window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 0);

    return () => window.clearTimeout(timer);
  }, [open]);

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint} ${item.group} ${item.keywords}`.toLowerCase().includes(value),
    );
  }, [items, query]);

  const runItem = (item: PaletteItem) => {
    item.action();
    setOpen(false);
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }

    if (event.key === "ArrowDown" && filtered.length > 0) {
      event.preventDefault();
      setSelected((current) => (current + 1) % filtered.length);
      return;
    }

    if (event.key === "ArrowUp" && filtered.length > 0) {
      event.preventDefault();
      setSelected((current) => (current - 1 + filtered.length) % filtered.length);
      return;
    }

    if (event.key === "Enter" && filtered.length > 0) {
      event.preventDefault();
      runItem(filtered[Math.min(selected, filtered.length - 1)]);
    }
  };

  if (!open) {
    return null;
  }

  return (
    <div
      className="palette-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          setOpen(false);
        }
      }}
    >
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="palette__search">
          <Search aria-hidden="true" size={16} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelected(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search sections, projects, actions..."
            aria-label="Search commands"
            aria-activedescendant={filtered.length > 0 ? `palette-item-${Math.min(selected, filtered.length - 1)}` : undefined}
            inputMode="search"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          <kbd>esc</kbd>
        </div>

        <div className="palette__results" role="listbox" aria-label="Available actions">
          {filtered.length === 0 ? (
            <p className="palette__empty">no matching action — try a project name or “theme”</p>
          ) : (
            filtered.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  id={`palette-item-${index}`}
                  type="button"
                  role="option"
                  aria-selected={index === selected}
                  className={`palette__item${index === selected ? " is-selected" : ""}`}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setSelected(index);
                  }}
                  onClick={() => runItem(item)}
                >
                  <span className="palette__icon" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  <span className="palette__label">{item.label}</span>
                  <span className="palette__hint">{item.hint}</span>
                  <span className="palette__group">{item.group}</span>
                </button>
              );
            })
          )}
        </div>

        <footer className="palette__footer">
          <span>↑ ↓ navigate</span>
          <span>↵ run</span>
          <span>⌘K toggle</span>
        </footer>
      </div>
    </div>
  );
}

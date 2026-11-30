"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronRight, Copy, FileDown, TerminalSquare } from "lucide-react";
import {
  COMMANDS,
  COMMAND_ORDER,
  RESUME_PATH,
  SITE,
  SUGGESTION_CHIPS,
  type CommandId,
} from "@/data/portfolio";
import {
  completeInput,
  getCommandLines,
  getCopyLines,
  getFileLines,
  getInvalidThemeLines,
  getOpenNotice,
  getProjectLines,
  getResumeDownloadLines,
  getThemeLines,
  getUnknownLines,
  parseInput,
  type TerminalLine,
} from "@/lib/terminal";
import { applyAccent, cycleAccent, getAccent, isAccent } from "@/lib/theme";
import { ConfettiBurst } from "@/components/terminal/ConfettiBurst";
import { HeroSequence } from "@/components/terminal/HeroSequence";

type RenderLine = TerminalLine & { id: string };

function LineView({
  line,
  index,
  reduceMotion,
  onCommand,
  onCopy,
  onDownload,
}: {
  line: RenderLine;
  index: number;
  reduceMotion: boolean;
  onCommand: (command: CommandId) => void;
  onCopy: () => void;
  onDownload: () => void;
}) {
  let content: React.ReactNode = line.text;

  if (line.action === "copy-email") {
    content = (
      <button type="button" className="line__action" onClick={onCopy}>
        <Copy aria-hidden="true" size={13} />
        {line.text}
      </button>
    );
  } else if (line.action === "download-resume") {
    content = (
      <button type="button" className="line__action" onClick={onDownload}>
        <FileDown aria-hidden="true" size={13} />
        {line.text}
      </button>
    );
  } else if (line.href) {
    const external = line.href.startsWith("http");
    content = (
      <a
        className="line__action"
        href={line.href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {line.text}
        <ArrowUpRight aria-hidden="true" size={13} />
      </a>
    );
  } else if (line.command) {
    content = (
      <button type="button" className="line__action" onClick={() => onCommand(line.command!)}>
        {line.text}
      </button>
    );
  }

  return (
    <motion.li
      className={`line line--${line.kind}`}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.22, delay: reduceMotion ? 0 : Math.min(index * 0.008, 0.12) }}
    >
      <span className="line__index" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="line__content">{content}</span>
    </motion.li>
  );
}

export function TerminalWorkbench() {
  const reduceMotion = Boolean(useReducedMotion());
  const [lines, setLines] = useState<RenderLine[]>([]);
  const [input, setInput] = useState("");
  const [active, setActive] = useState<CommandId>("help");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [showHero, setShowHero] = useState(true);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const idRef = useRef(0);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const userTypedRef = useRef(false);

  const append = useCallback((next: TerminalLine[]) => {
    setLines((previous) => [
      ...previous,
      ...next.map((line) => ({ ...line, id: `line-${idRef.current++}` })),
    ]);
  }, []);

  const scrollToSection = useCallback((sectionId: string | null) => {
    if (!sectionId) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.requestAnimationFrame(() => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    });
  }, []);

  const focusTerminalInput = useCallback(() => {
    const input = inputRef.current;
    if (!input) return;
    input.focus({ preventScroll: true });
    window.requestAnimationFrame(() => {
      const rect = input.getBoundingClientRect();
      if (rect.top < 72 || rect.bottom > window.innerHeight - 16) {
        input.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }
    });
  }, [reduceMotion]);

  const downloadResume = useCallback(() => {
    const link = document.createElement("a");
    link.href = RESUME_PATH;
    link.download = "Vedant_Jannu_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, []);

  const openResume = useCallback(() => {
    const link = document.createElement("a");
    link.href = RESUME_PATH;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, []);

  const execute = useCallback(
    (raw: string) => {
      const value = raw.trim();
      if (!value) return;

      userTypedRef.current = true;
      const parsed = parseInput(value);
      if (parsed.type === "empty") return;

      setHistory((previous) => [...previous, value]);
      setHistoryIndex(null);
      setInput("");

      const prompt: TerminalLine = { kind: "prompt", text: `$ ${value}` };

      if (parsed.type === "unknown") {
        append([prompt, ...getUnknownLines(parsed.value)]);
        return;
      }

      if (parsed.type === "project") {
        setActive("work");
        append([prompt, ...getProjectLines(parsed.projectId)]);
        return;
      }

      if (parsed.type === "cat") {
        setActive("cat");
        append([prompt, ...getFileLines(parsed.file)]);
        return;
      }

      if (parsed.type === "resume-download") {
        setActive("resume");
        append([prompt, ...getResumeDownloadLines()]);
        downloadResume();
        return;
      }

      if (parsed.type === "theme") {
        setActive("theme");
        const requested = parsed.accent?.trim().toLowerCase() ?? "";
        if (!requested) {
          const next = cycleAccent(getAccent());
          applyAccent(next);
          append([prompt, ...getThemeLines(next)]);
          return;
        }

        if (!isAccent(requested)) {
          append([prompt, ...getInvalidThemeLines(requested)]);
          return;
        }

        applyAccent(requested);
        append([prompt, ...getThemeLines(requested)]);
        return;
      }

      if (parsed.type === "sudo") {
        setActive("sudo");
        setConfettiTrigger((current) => current + 1);
        append([prompt, ...getCommandLines("sudo")]);
        return;
      }

      const command = parsed.command;
      setActive(command);

      if (command === "clear") {
        setShowHero(false);
        setLines([{ id: `line-${idRef.current++}`, kind: "system", text: "Console cleared." }]);
        return;
      }

      append([prompt, ...getCommandLines(command)]);

      if (command === "resume") {
        openResume();
      }

      if (parsed.type === "open") {
        append([getOpenNotice(command)]);
        scrollToSection(COMMANDS[command].sectionId);
      }
    },
    [append, downloadResume, openResume, scrollToSection],
  );

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
  }, []);

  useEffect(() => {
    const output = outputRef.current;
    if (output && userTypedRef.current) {
      output.scrollTop = output.scrollHeight;
      userTypedRef.current = false;
    }
  }, [lines, showHero]);

  useEffect(() => {
    const onNotify = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) {
        append([{ kind: "success", text: detail }]);
      }
    };
    const onRun = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) {
        execute(detail);
      }
    };
    const onKonami = () => {
      setConfettiTrigger((current) => current + 1);
      append([{ kind: "success", text: "secret unlocked: the real feature was discipline all along." }]);
    };
    const onFocusTerminal = () => {
      focusTerminalInput();
    };

    window.addEventListener("portfolio:notify", onNotify);
    window.addEventListener("portfolio:run-command", onRun);
    window.addEventListener("portfolio:konami", onKonami);
    window.addEventListener("portfolio:focus-terminal", onFocusTerminal);
    return () => {
      window.removeEventListener("portfolio:notify", onNotify);
      window.removeEventListener("portfolio:run-command", onRun);
      window.removeEventListener("portfolio:konami", onKonami);
      window.removeEventListener("portfolio:focus-terminal", onFocusTerminal);
    };
  }, [append, execute, focusTerminalInput]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    execute(input);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Tab") {
      const completion = completeInput(input);
      if (completion) {
        event.preventDefault();
        setInput(completion);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const next = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next]);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === null) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(null);
        setInput("");
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
      return;
    }

    if (event.key === "Escape") {
      setInput("");
      setHistoryIndex(null);
    }
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      append(getCopyLines(true));
    } catch {
      append(getCopyLines(false));
    }
  };

  const activeCommand = COMMANDS[active];

  return (
    <section className="workbench cli-shell" id="top" aria-label="Interactive portfolio console">
      <div className="workbench__frame">
        <header className="workbench__titlebar">
          <div className="workbench__title">
            <TerminalSquare aria-hidden="true" size={15} />
            <span>vedant@portfolio</span>
          </div>
          <div className="workbench__path">~/console</div>
          <div className="workbench__mode">
            <span className="workbench__mode-dot" aria-hidden="true" />
            interactive
          </div>
        </header>

        <div className="workbench__grid">
          <nav className="command-rail" aria-label="Portfolio commands">
            <p className="command-rail__heading">commands</p>
            {COMMAND_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                className={`command-rail__item${active === id ? " is-active" : ""}`}
                onClick={() => execute(id)}
                data-cli-command={id}
              >
                <span className="command-rail__name">{COMMANDS[id].label}</span>
                <span className="command-rail__desc">{COMMANDS[id].description}</span>
                <ChevronRight aria-hidden="true" size={14} />
              </button>
            ))}
          </nav>

          <section className="console" aria-label="Console output">
            <header className="console__header">
              <span className="console__tab">session 01</span>
              <span className="console__hint">tab complete · ↑ ↓ history · ⌘/Ctrl+K palette</span>
              <button
                type="button"
                className="inspector-toggle"
                onClick={() => setInspectorOpen((open) => !open)}
                aria-expanded={inspectorOpen}
                aria-controls="terminal-inspector"
              >
                inspector
                <ChevronRight aria-hidden="true" size={14} />
              </button>
            </header>

            <div className="console__output" ref={outputRef} role="log" aria-live="polite">
              {showHero ? <HeroSequence /> : null}
              <ol className="console__lines">
                {lines.map((line, index) => (
                  <LineView
                    key={line.id}
                    line={line}
                    index={index}
                    reduceMotion={reduceMotion}
                    onCommand={(command) => execute(command)}
                    onCopy={onCopy}
                    onDownload={downloadResume}
                  />
                ))}
              </ol>
            </div>

            <form className="console__prompt" onSubmit={onSubmit}>
              <label className="sr-only" htmlFor="terminal-input">
                Enter a portfolio command
              </label>
              <span className="console__sigil" aria-hidden="true">
                $
              </span>
              <input
                id="terminal-input"
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="try: project tour-buddy"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="send"
              />
              <button type="submit">
                run
                <ArrowUpRight aria-hidden="true" size={14} />
              </button>
            </form>

            <footer className="console__actions" aria-label="Quick commands">
              {SUGGESTION_CHIPS.map((chip) => (
                <button
                  key={chip.value}
                  type="button"
                  className={`quick-action${chip.primary ? " is-primary" : ""}`}
                  onClick={() => execute(chip.value)}
                  data-cli-command={chip.value === "projects" ? "projects" : chip.value.split(" ")[0]}
                >
                  {chip.label}
                </button>
              ))}
            </footer>
          </section>

          <motion.aside
            id="terminal-inspector"
            className={`inspector${inspectorOpen ? " is-open" : ""}`}
            key={active}
            aria-label="Current command inspector"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          >
            <p className="inspector__eyebrow">inspector / {activeCommand.label}</p>
            <h2 className="inspector__title">{activeCommand.label}</h2>
            <p className="inspector__summary">{activeCommand.summary}</p>

            <dl className="inspector__meta">
              {activeCommand.meta.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="inspector__footer">
              <span>location</span>
              <strong>{SITE.location}</strong>
            </div>
          </motion.aside>
        </div>
      </div>
      <ConfettiBurst trigger={confettiTrigger} />
    </section>
  );
}

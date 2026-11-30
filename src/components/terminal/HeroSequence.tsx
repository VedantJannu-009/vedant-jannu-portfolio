"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { RESUME_PATH, SITE } from "@/data/portfolio";
import { HERO_BANNER, HERO_COMMAND, HERO_INSTALL_LINES } from "@/lib/terminal";

export function HeroSequence() {
  const reduceMotion = Boolean(useReducedMotion());
  const [typedIndex, setTypedIndex] = useState(0);
  const [stage, setStage] = useState(0);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    const reduceActivity =
      reduceMotion || window.matchMedia("(max-width: 640px), (pointer: coarse)").matches;
    if (reduceActivity) {
      setTypedIndex(HERO_COMMAND.length);
      setStage(4);
      return;
    }

    let index = 0;
    const typing = window.setInterval(() => {
      index += 1;
      setTypedIndex(index);
      if (index >= HERO_COMMAND.length) {
        window.clearInterval(typing);
      }
    }, 70);

    const timers = [
      window.setTimeout(() => setStage(1), 1250),
      window.setTimeout(() => setStage(2), 2050),
      window.setTimeout(() => setStage(3), 2750),
      window.setTimeout(() => setStage(4), 3350),
    ];

    return () => {
      window.clearInterval(typing);
      timers.forEach((timer) => window.clearTimeout(timer));
      if (copyTimer.current !== null) {
        window.clearTimeout(copyTimer.current);
      }
    };
  }, [reduceMotion]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(HERO_COMMAND);
      setCopied(true);
      if (copyTimer.current !== null) {
        window.clearTimeout(copyTimer.current);
      }
      copyTimer.current = window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  const visibleInstallLines = stage >= 4 ? 3 : stage >= 3 ? 2 : stage >= 2 ? 1 : 0;

  return (
    <section className="hero-sequence" aria-label="Portfolio install sequence">
      <div className="hero-command">
        <span className="hero-command__sigil" aria-hidden="true">
          $
        </span>
        <code className="hero-command__text">{HERO_COMMAND.slice(0, typedIndex)}</code>
        {stage < 1 ? <span className="hero-command__cursor" aria-hidden="true" /> : null}
        {stage >= 1 ? (
          <button type="button" className="hero-command__copy" onClick={onCopy}>
            {copied ? <Check aria-hidden="true" size={13} /> : <Copy aria-hidden="true" size={13} />}
            {copied ? "copied" : "copy"}
          </button>
        ) : null}
      </div>

      <div
        className="hero-install"
        role="progressbar"
        aria-label="Portfolio modules loaded"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={stage >= 1 ? 100 : 0}
      >
        <div className="hero-install__track" aria-hidden="true">
          <span className={stage >= 1 ? "is-complete" : ""} />
        </div>
        <div className="hero-install__lines">
          {HERO_INSTALL_LINES.slice(0, visibleInstallLines).map((line, index) => (
            <p key={line} className={index === HERO_INSTALL_LINES.length - 1 ? "is-ready" : ""}>
              <span aria-hidden="true">✔</span> {line}
            </p>
          ))}
        </div>
      </div>

      {stage >= 4 ? (
        <div className="hero-identity">
          <div className="hero-banner-wrap" role="img" aria-label={`${SITE.name} name banner`}>
            <pre className="hero-banner" aria-hidden="true">
              {HERO_BANNER.join("\n")}
            </pre>
            <span className="hero-banner__plain" aria-hidden="true">
              {SITE.name}
            </span>
          </div>
          <div className="hero-identity__copy">
            <p className="hero-identity__label">{SITE.role} · {SITE.location}</p>
            <p className="hero-identity__intro">{SITE.intro}</p>
            <p className="hero-identity__availability">{SITE.availability}</p>
            <div className="hero-actions" aria-label="Portfolio next steps">
              <a className="hero-action is-primary" href="#work">
                View my work
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
              <a className="hero-action" href={`mailto:${SITE.email}`}>
                Hire me
                <Mail aria-hidden="true" size={14} />
              </a>
              <a
                className="hero-action"
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
                <FileText aria-hidden="true" size={14} />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

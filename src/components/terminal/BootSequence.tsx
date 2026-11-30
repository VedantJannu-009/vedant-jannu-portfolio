"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { applyAccent, applyMode, getAccent, getMode } from "@/lib/theme";

const BOOT_KEY = "portfolio:booted:v1";

const BOOT_STEPS = [
  "initializing portfolio...",
  "loading modules",
  "mounting console",
  "ready",
] as const;

type Phase = "hidden" | "visible" | "exiting";

export function BootSequence() {
  const [phase, setPhase] = useState<Phase>("hidden");
  const [step, setStep] = useState(1);
  const exitTimer = useRef<number | null>(null);

  const finish = useCallback(() => {
    setPhase((current) => (current === "hidden" ? current : "exiting"));
    if (exitTimer.current !== null) {
      window.clearTimeout(exitTimer.current);
    }
    exitTimer.current = window.setTimeout(() => setPhase("hidden"), 320);
  }, []);

  useEffect(() => {
    applyAccent(getAccent());
    applyMode(getMode());

    const reduceIntro = window
      .matchMedia("(prefers-reduced-motion: reduce), (max-width: 1180px), (pointer: coarse)")
      .matches;
    if (reduceIntro || window.sessionStorage.getItem(BOOT_KEY) === "1") {
      return;
    }

    window.sessionStorage.setItem(BOOT_KEY, "1");
    setPhase("visible");

    const timers = BOOT_STEPS.map((_item, index) =>
      window.setTimeout(() => setStep(index + 2), 420 + index * 560),
    );
    const done = window.setTimeout(finish, 2400);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      window.clearTimeout(done);
      if (exitTimer.current !== null) {
        window.clearTimeout(exitTimer.current);
      }
    };
  }, [finish]);

  if (phase === "hidden") {
    return null;
  }

  return (
    <div className={`boot-screen${phase === "exiting" ? " is-exiting" : ""}`} role="status" aria-live="polite">
      <div className="boot-screen__panel">
        <header className="boot-screen__head">
          <span>vedant@portfolio</span>
          <button type="button" onClick={finish}>
            skip intro
          </button>
        </header>

        <div className="boot-screen__lines">
          {BOOT_STEPS.slice(0, Math.min(step, BOOT_STEPS.length)).map((text, index) => (
            <p
              key={text}
              className={index < step - 1 ? "is-done" : index === step - 1 ? "is-current" : ""}
            >
              <span aria-hidden="true">{index < step - 1 ? "✓" : "›"}</span>
              {text}
            </p>
          ))}
        </div>

        <div className="boot-screen__track" aria-hidden="true">
          <span style={{ width: `${Math.min(step / BOOT_STEPS.length, 1) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

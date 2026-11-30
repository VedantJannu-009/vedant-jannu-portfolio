"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { applyMode, getMode, toggleMode, type Mode } from "@/lib/theme";

export function AmbientBackground() {
  return (
    <div className="ambient-layer" aria-hidden="true">
      <span className="ambient-layer__grid" />
      <span className="ambient-layer__spot" />
      <span className="ambient-layer__noise" />
    </div>
  );
}

export function CursorGlow() {
  const reduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (
      reduceMotion ||
      window.matchMedia("(pointer: coarse)").matches ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }

    const root = document.documentElement;
    const onMove = (event: PointerEvent) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
      root.dataset.cursor = "on";
    };
    const onLeave = () => {
      root.dataset.cursor = "off";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      delete root.dataset.cursor;
    };
  }, [reduceMotion]);

  return <div className="cursor-glow" aria-hidden="true" />;
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />;
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

export function LiveClock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        }).format(new Date()),
      );
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="live-clock" suppressHydrationWarning>
      {time} IST
    </span>
  );
}

export function KonamiListener() {
  useEffect(() => {
    const sequence = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let index = 0;

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === sequence[index]) {
        index += 1;
        if (index === sequence.length) {
          window.dispatchEvent(new CustomEvent("portfolio:konami"));
          index = 0;
        }
        return;
      }
      index = key === sequence[0] ? 1 : 0;
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}

export function ModeToggle() {
  const [mode, setMode] = useState<Mode>("dark");

  useEffect(() => {
    setMode(getMode());
    const onModeChange = (event: Event) => {
      const detail = (event as CustomEvent<Mode>).detail;
      setMode(detail);
    };
    window.addEventListener("portfolio:mode-change", onModeChange);
    return () => window.removeEventListener("portfolio:mode-change", onModeChange);
  }, []);

  const nextMode = toggleMode(mode);

  return (
    <button
      type="button"
      className="mode-toggle"
      aria-label={`Switch to ${nextMode} mode`}
      onClick={() => {
        applyMode(nextMode);
        setMode(nextMode);
      }}
    >
      {mode === "dark" ? <Sun aria-hidden="true" size={13} /> : <Moon aria-hidden="true" size={13} />}
      <span>{mode}</span>
    </button>
  );
}

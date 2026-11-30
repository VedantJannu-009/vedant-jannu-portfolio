"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Mail } from "lucide-react";
import { SITE } from "@/data/portfolio";

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "ready";

const STEPS: { field: Field; prompt: string; hint: string; placeholder: string }[] = [
  {
    field: "name",
    prompt: "What should I call you?",
    hint: "Used only to sign the draft.",
    placeholder: "Ada Lovelace",
  },
  {
    field: "email",
    prompt: "What is your reply address?",
    hint: "Used as the reply-to address in your mail client.",
    placeholder: "ada@example.com",
  },
  {
    field: "message",
    prompt: "What do you want to say?",
    hint: "Keep it specific. Ten characters minimum.",
    placeholder: "I'd like to talk about...",
  },
];

export function CliContactForm() {
  const reduceMotion = Boolean(useReducedMotion());
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const timerRef = useRef<number | null>(null);
  const focusAfterStepRef = useRef(false);

  const current = STEPS[step];
  const fieldInputMode = current?.field === "email" ? "email" : "text";
  const fieldAutoComplete =
    current?.field === "name" ? "name" : current?.field === "email" ? "email" : "off";
  const fieldAutoCapitalize =
    current?.field === "name" ? "words" : current?.field === "email" ? "off" : "sentences";
  const fieldEnterKeyHint = current?.field === "message" ? "send" : "next";
  const mailto = useMemo(() => {
    const subject = `Portfolio message from ${values.name.trim() || "unknown sender"}`;
    const body = `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`;
    return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [values]);

  useEffect(() => {
    if (!focusAfterStepRef.current) return;
    focusAfterStepRef.current = false;
    const input = inputRef.current;
    if (!input) return;
    input.focus({ preventScroll: true });
    window.requestAnimationFrame(() => {
      const rect = input.getBoundingClientRect();
      if (rect.top < 72 || rect.bottom > window.innerHeight - 16) {
        input.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }
    });
  }, [step, reduceMotion]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const validate = () => {
    if (!current) return false;
    const value = values[current.field].trim();

    if (current.field === "name" && value.length < 2) {
      setError("Name needs at least two characters.");
      return false;
    }
    if (current.field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email address.");
      return false;
    }
    if (current.field === "message" && value.length < 10) {
      setError("Message needs at least ten characters.");
      return false;
    }

    setError("");
    return true;
  };

  const advance = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus("idle");
    focusAfterStepRef.current = true;
    setStep((value) => Math.min(value + 1, STEPS.length));
  };

  const update = (value: string) => {
    if (!current) return;
    setValues((state) => ({ ...state, [current.field]: value }));
    if (error) setError("");
  };

  const send = () => {
    setStatus("sending");
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("ready"), 850);
  };

  return (
    <div className="cli-contact">
      <div className="cli-contact__bar" aria-hidden="true">
        <span>contact.exe</span>
        <span>secure draft</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {current ? (
          <motion.form
            key={current.field}
            className="cli-contact__prompt"
            onSubmit={advance}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            <p className="cli-contact__step">
              prompt {step + 1}/{STEPS.length}
            </p>
            <label htmlFor={`contact-${current.field}`}>{current.prompt}</label>
            <p className="cli-contact__hint">{current.hint}</p>

            <span className="cli-contact__caret" aria-hidden="true">
              ›
            </span>
            {current.field === "message" ? (
              <textarea
                id="contact-message"
                ref={inputRef as RefObject<HTMLTextAreaElement>}
                value={values.message}
                onChange={(event) => update(event.target.value)}
                placeholder={current.placeholder}
                rows={4}
                inputMode={fieldInputMode}
                autoComplete={fieldAutoComplete}
                autoCapitalize={fieldAutoCapitalize}
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint={fieldEnterKeyHint}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "contact-error" : undefined}
              />
            ) : (
              <input
                id={`contact-${current.field}`}
                ref={inputRef as RefObject<HTMLInputElement>}
                type={current.field === "email" ? "email" : "text"}
                value={values[current.field]}
                onChange={(event) => update(event.target.value)}
                placeholder={current.placeholder}
                inputMode={fieldInputMode}
                autoComplete={fieldAutoComplete}
                autoCapitalize={fieldAutoCapitalize}
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint={fieldEnterKeyHint}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "contact-error" : undefined}
              />
            )}

            {error ? (
              <p className="cli-contact__error" id="contact-error" role="alert">
                {error}
              </p>
            ) : null}

            <button type="submit">
              {step === STEPS.length - 1 ? "review draft" : "continue"}
              <ArrowRight aria-hidden="true" size={14} />
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="review"
            className="cli-contact__review"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            <div className="cli-contact__review-head">
              <Mail aria-hidden="true" size={16} />
              <span>draft ready</span>
            </div>

            <dl>
              <div>
                <dt>to</dt>
                <dd>{SITE.email}</dd>
              </div>
              <div>
                <dt>from</dt>
                <dd>{values.name} · {values.email}</dd>
              </div>
              <div>
                <dt>message</dt>
                <dd>{values.message}</dd>
              </div>
            </dl>

            <div className="cli-contact__actions">
              <button
                type="button"
                className="cli-contact__back"
                onClick={() => {
                  setStatus("idle");
                  focusAfterStepRef.current = true;
                  setStep(STEPS.length - 1);
                }}
              >
                <ArrowLeft aria-hidden="true" size={14} />
                edit
              </button>
              <a href={mailto} onClick={send}>
                {status === "idle" ? "open in mail client" : status === "sending" ? "opening..." : "draft opened"}
                {status === "ready" ? <Check aria-hidden="true" size={14} /> : <ArrowRight aria-hidden="true" size={14} />}
              </a>
            </div>

            <p className="cli-contact__status" role="status" aria-live="polite">
              {status === "idle"
                ? "No message is sent from this page. Your mail client opens with the draft filled in."
                : status === "sending"
                  ? "Opening your mail client..."
                  : "Draft opened. Send it from your mail client to deliver it."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

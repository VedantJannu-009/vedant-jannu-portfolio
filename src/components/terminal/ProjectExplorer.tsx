"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Package, X } from "lucide-react";
import type { Project } from "@/data/portfolio";

function PackageCard({
  project,
  onOpen,
  reduceMotion,
}: {
  project: Project;
  onOpen: (project: Project) => void;
  reduceMotion: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [preview, setPreview] = useState(false);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion || !cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    cardRef.current.style.setProperty("--pointer-x", `${x * 100}%`);
    cardRef.current.style.setProperty("--pointer-y", `${y * 100}%`);
    cardRef.current.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
    cardRef.current.style.setProperty("--tilt-y", `${(x - 0.5) * 7}deg`);
  };

  const resetTilt = () => {
    setPreview(false);
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--tilt-x", "0deg");
    cardRef.current.style.setProperty("--tilt-y", "0deg");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen(project);
    }
  };

  return (
    <motion.article
      ref={cardRef}
      id={`project-${project.id}`}
      layout
      initial={false}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
      transition={{ duration: reduceMotion ? 0 : 0.22 }}
      className="package-card"
      role="button"
      tabIndex={0}
      aria-label={`Open README for ${project.name}`}
      onPointerMove={onPointerMove}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPreview(true);
      }}
      onPointerLeave={resetTilt}
      onFocus={() => setPreview(true)}
      onBlur={resetTilt}
      onClick={() => onOpen(project)}
      onKeyDown={onKeyDown}
    >
      <span className="package-card__glow" aria-hidden="true" />
      <header className="package-card__head">
        <span className="package-card__icon" aria-hidden="true">
          <Package size={18} />
        </span>
        <div className="package-card__identity">
          <h3>{project.name}</h3>
          <p>{project.tagline}</p>
        </div>
        <div className="package-card__meta">
          <span className="package-card__version">{project.version}</span>
          <div className="package-card__preview" aria-hidden="true">
            {project.preview.map((line, index) => (
              <motion.span
                key={line}
                initial={false}
                animate={preview && !reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0.78, x: 4 }}
                transition={{ duration: reduceMotion ? 0 : 0.24, delay: index * 0.05 }}
              >
                {line}
              </motion.span>
            ))}
          </div>
        </div>
      </header>

      <p className="package-card__summary">{project.summary}</p>

      <ul className="package-card__tags" aria-label={`${project.name} technologies`}>
        {project.stack.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <p className="package-card__install">
        <span aria-hidden="true">$</span> {project.install.replace(/^\$\s*/, "")}
      </p>

      <footer className="package-card__foot">
        <span className="package-card__status">
          <strong>{project.status}</strong>
          <span>{project.stack[0]}</span>
        </span>
        <button
          type="button"
          className="package-card__readme"
          onClick={(event) => {
            event.stopPropagation();
            onOpen(project);
          }}
        >
          read README
        </button>
      </footer>

      <div className="package-card__links" onClick={(event) => event.stopPropagation()}>
        {project.links.length > 0 ? (
          project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
              <ArrowUpRight aria-hidden="true" size={13} />
            </a>
          ))
        ) : (
          <span>no public link supplied</span>
        )}
      </div>
    </motion.article>
  );
}

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const reduceMotion = Boolean(useReducedMotion());
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<Project | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const filters = useMemo(() => {
    const tags = new Set<string>();
    projects.forEach((project) => project.stack.forEach((tag) => tags.add(tag)));
    return ["all", ...Array.from(tags).sort()];
  }, [projects]);

  const visible = filter === "all" ? projects : projects.filter((project) => project.stack.includes(filter));

  useEffect(() => {
    if (!active) return;

    closeRef.current?.focus();
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  return (
    <div className="project-explorer">
      <div className="project-filters" role="group" aria-label="Filter packages by technology">
        {filters.map((tag) => (
          <button
            key={tag}
            type="button"
            className={filter === tag ? "is-active" : ""}
            onClick={() => setFilter(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <motion.div className="package-grid" layout>
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <PackageCard key={project.id} project={project} onOpen={setActive} reduceMotion={reduceMotion} />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="readme-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActive(null);
            }}
          >
            <motion.aside
              className="readme-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="readme-title"
              initial={reduceMotion ? false : { x: 32, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={reduceMotion ? undefined : { x: 24, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <header className="readme-panel__head">
                <span>README.md</span>
                <button ref={closeRef} type="button" onClick={() => setActive(null)} aria-label="Close README">
                  <X aria-hidden="true" size={16} />
                </button>
              </header>

              <div className="readme-panel__body">
                <p className="readme-panel__path">packages/{active.id}/README.md</p>
                <h2 id="readme-title">{active.name}</h2>
                <p className="readme-panel__subtitle">
                  {active.version} · {active.status}
                </p>

                <section>
                  <h3>Problem</h3>
                  <p>{active.problem}</p>
                  <p className="readme-panel__muted">{active.summary}</p>
                </section>

                <section>
                  <h3>Stack</h3>
                  <ul className="readme-panel__chips">
                    {active.stack.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3>Features</h3>
                  <ul className="readme-panel__features">
                    {active.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3>Install</h3>
                  <pre className="readme-panel__code">{active.install}</pre>
                </section>

                <section>
                  <h3>Links</h3>
                  <div className="readme-panel__links">
                    {active.links.length > 0 ? (
                      active.links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                          {link.label}
                          <ArrowUpRight aria-hidden="true" size={13} />
                        </a>
                      ))
                    ) : (
                      <p className="readme-panel__muted">No public link supplied.</p>
                    )}
                  </div>
                </section>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

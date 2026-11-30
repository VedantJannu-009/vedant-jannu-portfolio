"use client";

import { Fragment, useMemo, useState, type PointerEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

function highlightJsonLine(line: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /("(?:[^"\\]|\\.)*")(\s*:)?/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > cursor) {
      nodes.push(<Fragment key={`plain-${cursor}`}>{line.slice(cursor, match.index)}</Fragment>);
    }
    const isKey = Boolean(match[2]);
    nodes.push(
      <Fragment key={`token-${match.index}`}>
        <span className={isKey ? "json-key" : "json-string"}>{match[1]}</span>
        {match[2] ? <span className="json-punctuation">{match[2]}</span> : null}
      </Fragment>,
    );
    cursor = pattern.lastIndex;
  }

  if (cursor < line.length) {
    nodes.push(<Fragment key={`plain-${cursor}`}>{line.slice(cursor)}</Fragment>);
  }

  return nodes;
}

export function SkillsDependencyTree() {
  const reduceMotion = Boolean(useReducedMotion());
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [pinnedSkill, setPinnedSkill] = useState<string | null>(null);

  const packageJson = useMemo(
    () =>
      JSON.stringify(
        {
          name: "vedant-jannu",
          version: "1.0.0",
          private: true,
          skills: Object.fromEntries(SKILL_GROUPS.map((group) => [group.label, group.items])),
        },
        null,
        2,
      ).split("\n"),
    [],
  );

  const skillLines = useMemo(() => {
    const map = new Map<string, number[]>();
    packageJson.forEach((line, index) => {
      SKILL_GROUPS.forEach((group) => {
        group.items.forEach((item) => {
          if (line.includes(`"${item}"`)) {
            const lines = map.get(item) ?? [];
            lines.push(index);
            map.set(item, lines);
          }
        });
      });
    });
    return map;
  }, [packageJson]);

  const currentSkill = activeSkill ?? pinnedSkill;
  const activeGroup = SKILL_GROUPS.find((group) => group.items.includes(currentSkill ?? ""));
  const relatedSkills = activeGroup?.items ?? [];
  const highlightedLines = new Set(
    relatedSkills.flatMap((skill) => skillLines.get(skill) ?? []),
  );

  return (
    <div className="skills-tree">
      <div className="skills-tree__code" aria-label="Skills declared as package.json">
        <div className="skills-tree__code-head">
          <span>package.json</span>
          <span>{SKILL_GROUPS.reduce((total, group) => total + group.items.length, 0)} packages</span>
        </div>
        <ol className="skills-tree__lines">
          {packageJson.map((line, index) => (
            <motion.li
              key={`${index}-${line}`}
              initial={false}
              animate={{
                opacity: highlightedLines.size === 0 || highlightedLines.has(index) ? 1 : 0.38,
                backgroundColor: highlightedLines.has(index) ? "var(--accent-soft)" : "transparent",
              }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            >
              <span aria-hidden="true">{String(index + 1)}</span>
              <code>{highlightJsonLine(line)}</code>
            </motion.li>
          ))}
        </ol>
      </div>

      <div className="skills-tree__graph">
        <div className="skills-tree__graph-head">
          <span>dependency graph</span>
          <span aria-live="polite">
            {currentSkill ? `${currentSkill} · ${activeGroup?.label ?? "skill"}` : "hover a node"}
          </span>
        </div>

        <div className="skills-tree__groups">
          {SKILL_GROUPS.map((group) => {
            const dimmed = Boolean(currentSkill && !group.items.includes(currentSkill));
            return (
              <section key={group.label} className="skills-tree__group" aria-label={group.label}>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => {
                    const highlighted = currentSkill === item;
                    const related = Boolean(currentSkill && !highlighted && group.items.includes(currentSkill));
                    return (
                      <li key={item}>
                        <motion.button
                          type="button"
                          initial={false}
                          animate={{
                            opacity: dimmed ? 0.42 : 1,
                            scale: highlighted && !reduceMotion ? 1.05 : 1,
                          }}
                          transition={{ duration: reduceMotion ? 0 : 0.18 }}
                          className={`${highlighted ? "is-active" : ""} ${related ? "is-related" : ""}`}
                          aria-pressed={pinnedSkill === item}
                          onPointerEnter={(event: PointerEvent<HTMLButtonElement>) => {
                            if (event.pointerType === "mouse") setActiveSkill(item);
                          }}
                          onPointerLeave={(event: PointerEvent<HTMLButtonElement>) => {
                            if (event.pointerType === "mouse") setActiveSkill(null);
                          }}
                          onFocus={() => setActiveSkill(item)}
                          onBlur={() => setActiveSkill(null)}
                          onClick={() => setPinnedSkill((current) => (current === item ? null : item))}
                        >
                          <span aria-hidden="true" />
                          {item}
                        </motion.button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        <p className="skills-tree__hint">Click a node to pin its dependency path.</p>
      </div>
    </div>
  );
}

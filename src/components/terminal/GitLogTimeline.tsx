"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CircleDot, GitBranch } from "lucide-react";
import { EDUCATION, EXPERIENCE, type ExperienceItem } from "@/data/portfolio";

function shortHash(value: string): string {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}

export function GitLogTimeline() {
  const reduceMotion = Boolean(useReducedMotion());
  const entries: ExperienceItem[] = [...EXPERIENCE, EDUCATION];

  return (
    <div className="git-log">
      <div className="git-log__command" aria-hidden="true">
        git log --graph --oneline --all
      </div>

      <ol className="git-log__entries">
        {entries.map((entry, index) => (
          <motion.li
            key={`${entry.role}-${entry.period}`}
            className="git-log__entry"
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, delay: index * 0.04 }}
          >
            <div className="git-log__graph" aria-hidden="true">
              <span className="git-log__line" />
              <span className="git-log__node">
                <CircleDot size={14} />
              </span>
            </div>

            <div className="git-log__body">
              <p className="git-log__meta">
                <span className="git-log__hash">{shortHash(`${entry.role}${entry.period}`)}</span>
                <span className="git-log__branch">
                  <GitBranch aria-hidden="true" size={12} />
                  {entry.branch}
                </span>
                <span>{entry.period}</span>
              </p>
              <h3>{entry.commit}</h3>
              <p className="git-log__role">
                {entry.role} · {entry.organization}
              </p>
              <p className="git-log__detail">{entry.detail}</p>
            </div>
          </motion.li>
        ))}
      </ol>

      <p className="git-log__head" aria-label="Current position">
        <span aria-hidden="true">HEAD</span> → building what comes next
      </p>
    </div>
  );
}

"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Piece = {
  id: number;
  left: string;
  delay: string;
  drift: string;
  color: string;
  rotation: string;
};

const COLORS = ["var(--accent)", "var(--signal)", "var(--success)", "var(--danger)"];

export function ConfettiBurst({ trigger }: { trigger: number }) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (trigger === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setPieces(
      Array.from({ length: 36 }, (_item, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 0.35}s`,
        drift: `${Math.random() * 12 - 6}rem`,
        color: COLORS[index % COLORS.length],
        rotation: `${Math.random() * 180}deg`,
      })),
    );

    const timer = window.setTimeout(() => setPieces([]), 2600);
    return () => window.clearTimeout(timer);
  }, [trigger]);

  if (pieces.length === 0) {
    return null;
  }

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti__piece"
          style={
            {
              left: piece.left,
              animationDelay: piece.delay,
              "--drift": piece.drift,
              "--piece-color": piece.color,
              "--rotation": piece.rotation,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

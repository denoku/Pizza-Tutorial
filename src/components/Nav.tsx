import { useState } from "react";
import type { Level } from "../App";

const LEVELS: {
  id: Level;
  shortLabel: string;
  fullLabel: string;
  color: string;
}[] = [
  {
    id: "beginner",
    shortLabel: "L1",
    fullLabel: "BEGINNER",
    color: "var(--color-pink)",
  },
  {
    id: "intermediate",
    shortLabel: "L2",
    fullLabel: "INTERMEDIATE",
    color: "var(--color-cyan)",
  },
  {
    id: "advanced",
    shortLabel: "L3",
    fullLabel: "ADVANCED",
    color: "var(--color-mint)",
  },
];

export function Nav({
  level,
  onLevelChange,
}: {
  level: Level;
  onLevelChange: (l: Level) => void;
}) {
  const [shaking, setShaking] = useState<Level | null>(null);

  function handleHover(id: Level) {
    if (id === level || id === shaking) return;
    setShaking(id);
    setTimeout(() => setShaking(null), 400);
  }

  function handleClick(id: Level) {
    onLevelChange(id);
    document
      .getElementById("level-content")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav
      className="bg-[--color-space] border-b-2 border-[--color-pink] sticky top-0 z-50 px-4 sm:px-8 py-3 flex items-center justify-between gap-4"
      style={{ boxShadow: "0 2px 12px var(--color-pink)" }}
    >
      {/* ── Logo ── */}
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="font-[family-name:--font-pixel] text-sm sm:text-base leading-none shrink-0 cursor-pointer select-none"
        style={{ animation: "color-cycle-text 4s linear infinite" }}
        aria-label="PIZZA.EXE — scroll to top"
      >
        🍕 PIZZA.EXE
      </a>

      {/* ── Level buttons ── */}
      <div className="flex gap-2 sm:gap-3 items-center">
        {LEVELS.map(({ id, shortLabel, fullLabel, color }) => {
          const isActive = level === id;
          const isShaking = shaking === id && !isActive;

          const activeStyle = {
            backgroundColor: color,
            color: "var(--color-space)",
            borderColor: color,
            boxShadow: `0 0 12px ${color}, 0 0 28px ${color}`,
          };

          const inactiveStyle = isShaking
            ? {
                color,
                borderColor: color,
                animation: "shake 0.4s ease",
              }
            : {
                color,
                borderColor: color,
              };

          return (
            <button
              key={id}
              onMouseEnter={() => handleHover(id)}
              onClick={() => handleClick(id)}
              style={isActive ? activeStyle : inactiveStyle}
              className={[
                "font-[family-name:--font-pixel] text-[8px] sm:text-xs px-3 py-2 border-2 transition-all duration-150 cursor-pointer",
                isActive ? "" : "bg-transparent",
              ].join(" ")}
            >
              <span className="sm:hidden">{shortLabel}</span>
              <span className="hidden sm:inline">{fullLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

import { useState } from "react";
import type { Level } from "../App";

interface StageCard {
  id: Level;
  number: string;
  emoji: string;
  title: string;
  stars: string;
  description: string;
  tags: string[];
  color: string;
  colorVar: string;
}

const STAGES: StageCard[] = [
  {
    id: "beginner",
    number: "01",
    emoji: "🍕",
    title: "BEGINNER",
    stars: "★★★☆☆",
    description:
      "Your very first pizza. Simple steps, 6 ingredients, done in 3 hours. Perfect starting point.",
    tags: ["EASY", "~3 HOURS", "BASIC TOOLS"],
    color: "var(--color-pink)",
    colorVar: "--color-pink",
  },
  {
    id: "intermediate",
    number: "02",
    emoji: "🔥",
    title: "INTERMEDIATE",
    stars: "★★★★☆",
    description:
      "Cold fermentation, hand shaping, sauce variations. You've done it once — now do it right.",
    tags: ["MODERATE", "24HR FERMENT", "PIZZA STONE"],
    color: "var(--color-cyan)",
    colorVar: "--color-cyan",
  },
  {
    id: "advanced",
    number: "03",
    emoji: "🏆",
    title: "ADVANCED",
    stars: "★★★★★",
    description:
      "00 flour, 72-hour cold ferment, pizza steels, and mastering Neapolitan technique.",
    tags: ["EXPERT", "72HR FERMENT", "PIZZA STEEL"],
    color: "var(--color-mint)",
    colorVar: "--color-mint",
  },
];

export function LevelSelector({
  level,
  onLevelChange,
}: {
  level: Level;
  onLevelChange: (l: Level) => void;
}) {
  const [wobbling, setWobbling] = useState<Level | null>(null);

  function handleHover(id: Level) {
    if (id === level || id === wobbling) return;
    setWobbling(id);
    setTimeout(() => setWobbling(null), 520);
  }

  function handleSelect(id: Level) {
    onLevelChange(id);
    setTimeout(() => {
      document
        .getElementById("level-content")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }

  return (
    <section
      id="level-selector"
      className="bg-[--color-space-2] py-16 px-4 sm:px-8"
    >
      {/* ── Section header ── */}
      <div className="text-center mb-3">
        <h2
          className="font-[family-name:--font-pixel] text-sm sm:text-2xl text-[--color-lemon]"
          style={{ textShadow: "0 0 20px var(--color-lemon)" }}
        >
          ◀ SELECT YOUR STAGE ▶
        </h2>
      </div>
      <p className="font-[family-name:--font-body] text-white/40 text-sm text-center mb-12 tracking-widest uppercase">
        Choose your skill level to begin
      </p>

      {/* ── Cards grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {STAGES.map(
          ({ id, number, emoji, title, stars, description, tags, color }) => {
            const isActive = level === id;

            return (
              <div
                key={id}
                onMouseEnter={() => handleHover(id)}
                onClick={() => handleSelect(id)}
                style={
                  isActive
                    ? {
                        borderColor: color,
                        boxShadow: `0 0 25px ${color}, 0 0 60px ${color}40, inset 0 0 20px ${color}10`,
                        transform: "scale(1.05)",
                      }
                    : wobbling === id
                      ? {
                          borderColor: color,
                          animation: "wobble 0.5s ease",
                        }
                      : {
                          borderColor: color + "60",
                        }
                }
                className="relative border-2 bg-[--color-space-3] cursor-pointer transition-all duration-300 p-6 flex flex-col gap-3 select-none"
              >
                {/* Stage number badge */}
                <span
                  className="font-[family-name:--font-pixel] text-[9px] sm:text-[10px] leading-none"
                  style={{ color }}
                >
                  {number}
                </span>

                {/* Emoji */}
                <span
                  className="text-5xl leading-none [animation:float_3s_ease-in-out_infinite]"
                  aria-hidden="true"
                >
                  {emoji}
                </span>

                {/* Title */}
                <h3
                  className="font-[family-name:--font-pixel] text-sm sm:text-base leading-snug"
                  style={{
                    color,
                    textShadow: isActive ? `0 0 10px ${color}` : undefined,
                  }}
                >
                  {title}
                </h3>

                {/* Difficulty stars */}
                <p
                  className="font-[family-name:--font-pixel] text-sm tracking-widest"
                  style={{ color }}
                >
                  {stars}
                </p>

                {/* Description */}
                <p className="font-[family-name:--font-body] text-sm text-white/65 leading-relaxed flex-1">
                  {description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-[family-name:--font-pixel] text-[7px] px-2 py-1 border"
                      style={{
                        color,
                        borderColor: color + "80",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Active "SELECTED" badge */}
                {isActive && (
                  <div
                    className="absolute top-2 right-2 font-[family-name:--font-pixel] text-[7px] px-2 py-1 bg-[--color-space] [animation:blink_2s_step-end_infinite]"
                    style={{ color, border: `1px solid ${color}` }}
                  >
                    ✓ ON
                  </div>
                )}
              </div>
            );
          },
        )}
      </div>

      {/* ── Press start ── */}
      <p
        className="font-[family-name:--font-pixel] text-[10px] text-[--color-lemon] text-center mt-14 [animation:blink_1.5s_step-end_infinite]"
        style={{ textShadow: "0 0 10px var(--color-lemon)" }}
      >
        PRESS START
      </p>
    </section>
  );
}

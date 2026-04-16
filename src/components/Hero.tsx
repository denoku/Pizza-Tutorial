const STARS: [number, number, number, number][] = [
  [8, 12, 0, 2],
  [92, 5, 1.2, 1],
  [45, 8, 2.4, 2],
  [17, 35, 0.8, 1],
  [78, 22, 3.1, 2],
  [33, 55, 1.6, 1],
  [61, 18, 4.2, 2],
  [5, 70, 0.4, 3],
  [88, 48, 2.8, 1],
  [22, 80, 1.9, 2],
  [50, 90, 3.5, 1],
  [74, 65, 0.6, 2],
  [38, 42, 2.1, 1],
  [95, 78, 4.8, 2],
  [12, 95, 1.3, 1],
  [67, 32, 3.9, 2],
  [28, 15, 0.2, 3],
  [83, 85, 2.6, 1],
  [55, 50, 1.1, 2],
  [41, 72, 4.4, 1],
  [70, 10, 0.9, 2],
  [15, 60, 3.2, 1],
  [90, 38, 1.7, 2],
  [3, 28, 4.6, 1],
  [60, 95, 2.3, 3],
];

export function Hero() {
  return (
    <section className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-4 py-20 bg-[--color-space]">
      {/* ── Starfield ─────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {STARS.map(([x, y, delay, size], i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              width: `${size}px`,
              height: `${size}px`,
              borderRadius: "50%",
              backgroundColor: "white",
              animationDelay: `${delay}s`,
              animation: `twinkle ${2 + (i % 5)}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* ── Floating pizza top-left ────────────────────────────── */}
      <span
        className="pointer-events-none select-none absolute top-12 left-6 sm:left-16 text-[5rem] sm:text-[8rem] leading-none opacity-30 [animation:float-spin_4s_ease-in-out_infinite]"
        aria-hidden="true"
      >
        🍕
      </span>

      {/* ── Floating pizza bottom-right ────────────────────────── */}
      <span
        className="pointer-events-none select-none absolute bottom-16 right-6 sm:right-20 text-[4rem] sm:text-[6rem] leading-none opacity-20 [animation:float_3s_ease-in-out_infinite]"
        aria-hidden="true"
      >
        🍕
      </span>

      {/* ── Spinning star top-right ────────────────────────────── */}
      <span
        className="pointer-events-none select-none absolute top-24 right-4 sm:right-32 text-[3rem] leading-none opacity-40 text-[--color-lemon] [animation:spin-slow_10s_linear_infinite]"
        aria-hidden="true"
      >
        ⭐
      </span>

      {/* ── Main content ──────────────────────────────────────── */}
      <div className="relative z-10 text-center flex flex-col items-center">
        {/* Eyebrow label */}
        <p className="font-[family-name:--font-pixel] text-[8px] sm:text-[10px] text-[--color-cyan] tracking-[0.3em] mb-6 [animation:blink_2s_step-end_infinite]">
          ▶ LEVEL SELECT ◀
        </p>

        {/* Glitch title block */}
        <div className="mb-4">
          {/* PIZZA — three-layer glitch */}
          <div className="relative inline-block">
            {/* Glitch layer 1 — cyan */}
            <div
              aria-hidden="true"
              className="absolute inset-0 font-[family-name:--font-pixel] text-5xl sm:text-7xl lg:text-8xl text-[--color-cyan] [animation:glitch-1_3s_step-end_infinite] pointer-events-none select-none"
            >
              PIZZA
            </div>
            {/* Glitch layer 2 — mint */}
            <div
              aria-hidden="true"
              className="absolute inset-0 font-[family-name:--font-pixel] text-5xl sm:text-7xl lg:text-8xl text-[--color-mint] [animation:glitch-2_3.7s_step-end_infinite] pointer-events-none select-none"
            >
              PIZZA
            </div>
            {/* Base text — pink */}
            <h1
              className="relative font-[family-name:--font-pixel] text-5xl sm:text-7xl lg:text-8xl text-[--color-pink]"
              style={{
                textShadow:
                  "0 0 20px var(--color-pink), 0 0 60px var(--color-pink)",
              }}
            >
              PIZZA
            </h1>
          </div>

          {/* FOR BEGINNERS */}
          <div
            className="font-[family-name:--font-pixel] text-xl sm:text-3xl text-[--color-lemon] mt-3"
            style={{ textShadow: "0 0 15px var(--color-lemon)" }}
          >
            FOR BEGINNERS
          </div>
        </div>

        {/* Subtitle */}
        <p className="font-[family-name:--font-body] text-base sm:text-lg text-white/70 max-w-lg mx-auto mt-6 mb-10 leading-relaxed">
          No fancy equipment. No chef experience. Just you, some flour, and a
          hungry stomach.
        </p>

        {/* CTA buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() =>
              document
                .getElementById("level-selector")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="font-[family-name:--font-pixel] text-[10px] sm:text-xs px-6 sm:px-8 py-3 sm:py-4 bg-[--color-pink] text-[--color-space] transition-all duration-150 hover:scale-105 hover:brightness-110 cursor-pointer"
            style={{
              boxShadow:
                "0 0 20px var(--color-pink), 4px 4px 0px rgba(255,110,180,0.4)",
            }}
          >
            ▶ START COOKING
          </button>

          <button
            onClick={() =>
              document
                .getElementById("level-selector")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="font-[family-name:--font-pixel] text-[10px] sm:text-xs px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-[--color-cyan] text-[--color-cyan] transition-all duration-150 hover:scale-105 cursor-pointer"
            style={{ boxShadow: "0 0 0px transparent" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 16px var(--color-cyan)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 0px transparent")
            }
          >
            ◎ PICK YOUR LEVEL
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-12 flex gap-8 justify-center flex-wrap">
          {/* Stat 1 */}
          <div className="flex flex-col items-center">
            <span
              className="font-[family-name:--font-pixel] text-2xl sm:text-4xl text-[--color-pink]"
              style={{ textShadow: "0 0 12px var(--color-pink)" }}
            >
              6
            </span>
            <span className="font-[family-name:--font-body] text-xs text-white/50 uppercase tracking-wider mt-1">
              INGREDIENTS
            </span>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center">
            <span
              className="font-[family-name:--font-pixel] text-2xl sm:text-4xl text-[--color-cyan]"
              style={{ textShadow: "0 0 12px var(--color-cyan)" }}
            >
              3 HRS
            </span>
            <span className="font-[family-name:--font-body] text-xs text-white/50 uppercase tracking-wider mt-1">
              START TO EAT
            </span>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center">
            <span
              className="font-[family-name:--font-pixel] text-2xl sm:text-4xl text-[--color-mint]"
              style={{ textShadow: "0 0 12px var(--color-mint)" }}
            >
              0
            </span>
            <span className="font-[family-name:--font-body] text-xs text-white/50 uppercase tracking-wider mt-1">
              CHEF SKILLS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

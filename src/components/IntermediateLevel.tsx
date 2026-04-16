import { ImagePlaceholder } from "./ImagePlaceholder";

const upgradeCards = [
  {
    emoji: "❄️",
    title: "COLD FERMENT",
    body: "Instead of 1–2 hours at room temp, your dough rests in the fridge for 24 hours. This develops incredible flavor you just can't rush.",
  },
  {
    emoji: "🎯",
    title: "PROPER SHAPING",
    body: "No more rolling pin. You'll stretch the dough by hand using gravity and your knuckles. This preserves the air bubbles from fermentation.",
  },
  {
    emoji: "🪨",
    title: "PIZZA STONE",
    body: "A baking stone or steel stores heat and transfers it instantly to the base of your pizza. You get a restaurant-quality crispy bottom at home.",
  },
];

const shapingSteps = [
  {
    title: "FLOUR THE SURFACE GENEROUSLY",
    body: "Use a mix of flour AND semolina if you have it. Semolina won't burn as easily and helps the pizza slide.",
  },
  {
    title: "START FROM THE CENTER",
    body: "Press the dough flat from the center outward with your fingertips. Leave a 2cm border untouched — that becomes the crust.",
  },
  {
    title: "STRETCH OVER YOUR KNUCKLES",
    body: "Drape the dough over both fists. Move your fists apart gently while rotating the dough. Gravity does most of the work. Keep it moving.",
  },
  {
    title: "FIX TEARS IMMEDIATELY",
    body: "If a hole appears, fold that section over itself and press to seal. Then continue stretching from other areas.",
  },
  {
    title: "AIM FOR EVEN THICKNESS",
    body: "Thick in the middle = doughy center. Go for uniform 4–6mm thickness across the pizza.",
  },
  {
    title: "TRANSFER TO YOUR LAUNCH SURFACE",
    body: "Slide it onto a floured peel or baking paper. Work quickly once it's on — the longer it sits, the more it sticks.",
  },
];

export function IntermediateLevel() {
  return (
    <section id="level-content" className="bg-[--color-crust]">
      {/* ── PART A: Level Header Banner ───────────────────────────────── */}
      <div className="relative bg-[--color-orange] border-y-[3px] border-[--color-char] py-12 px-6 text-center overflow-hidden">
        {/* "02" watermark */}
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-[family-name:--font-display] text-[12rem] leading-none text-[--color-char] opacity-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          02
        </span>

        <div className="relative z-10 flex flex-col items-center gap-4">
          <span className="text-6xl" aria-hidden="true">
            🔥
          </span>

          <h2 className="font-[family-name:--font-display] text-6xl sm:text-8xl text-[--color-char] leading-none uppercase">
            INTERMEDIATE LEVEL
          </h2>

          <p className="font-[family-name:--font-body] text-xl text-[--color-char] font-semibold mt-2 max-w-2xl">
            Cold fermentation, proper shaping, and real technique. You've made
            pizza before — now make it great.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {[
              "24HR COLD FERMENT",
              "PROPER SHAPING",
              "PIZZA STONE OPTIONAL",
            ].map((tag) => (
              <span
                key={tag}
                className="border-[2px] border-[--color-char] text-[--color-char] text-xs font-bold px-3 py-1 font-[family-name:--font-body]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── PART B: What Changes at This Level ───────────────────────── */}
      <div className="bg-[--color-crust] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-char] uppercase leading-none">
              WHAT'S DIFFERENT
            </h3>
            <div className="w-40 h-[4px] bg-[--color-orange] mt-3 border-b-4 border-[--color-orange]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {upgradeCards.map((card) => (
              <div
                key={card.title}
                className="bg-[--color-char] text-white border-[3px] border-[--color-orange] shadow-[5px_5px_0px_var(--color-orange)] p-6 hover:-translate-y-1 transition-transform cursor-default"
              >
                <span className="text-4xl block mb-3" aria-hidden="true">
                  {card.emoji}
                </span>
                <h4 className="font-[family-name:--font-display] text-2xl text-[--color-orange] mb-3 leading-none uppercase">
                  {card.title}
                </h4>
                <p className="font-[family-name:--font-body] text-sm leading-relaxed text-white">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── PART C: The Dough (Intermediate) ─────────────────────────── */}
      <div className="bg-[--color-smoke] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-char] uppercase leading-none">
              THE DOUGH — UPGRADED
            </h3>
            <div className="w-48 h-[4px] bg-[--color-orange] mt-3" />
          </div>

          <div className="mb-8">
            <ImagePlaceholder
              label="Ingredients for intermediate pizza dough — bread flour, yeast, salt, olive oil"
              pixabaySearch="bread flour ingredients wooden board"
              aspect="video"
              bg="bg-[--color-orange]"
              border="border-[--color-char]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Ingredients card */}
            <div className="bg-[--color-crust] border-[3px] border-[--color-orange] shadow-[5px_5px_0px_var(--color-orange)] p-6">
              <h4 className="font-[family-name:--font-display] text-3xl text-[--color-orange] uppercase mb-5 leading-none">
                INGREDIENTS
              </h4>
              <ul className="font-[family-name:--font-body] text-[--color-char] text-base space-y-3">
                <li>
                  🌾 500g (4 cups) all-purpose flour{" "}
                  <span className="opacity-60 text-sm">
                    (or use bread flour for more chew)
                  </span>
                </li>
                <li>
                  🧪 5g (¾ packet) instant dry yeast{" "}
                  <span className="opacity-60 text-sm font-semibold">
                    — less than beginner for slower rise
                  </span>
                </li>
                <li>🧂 10g (2 tsp) salt</li>
                <li>
                  🍬 3g (½ tsp) sugar{" "}
                  <span className="opacity-60 text-sm">
                    — optional, omit for more complex flavor
                  </span>
                </li>
                <li>💧 325ml (1⅓ cups) water, room temp ~22°C</li>
                <li>🫒 2 tbsp olive oil</li>
              </ul>
            </div>

            {/* Process changes card */}
            <div className="bg-[--color-crust] border-[3px] border-[--color-char] shadow-[5px_5px_0px_#111] p-6">
              <h4 className="font-[family-name:--font-display] text-3xl text-[--color-char] uppercase mb-5 leading-none">
                THE PROCESS CHANGES
              </h4>
              <ul className="font-[family-name:--font-body] text-[--color-char] text-base space-y-3">
                <li className="flex gap-2">
                  <span className="text-[--color-orange] font-bold shrink-0">
                    →
                  </span>{" "}
                  Use slightly cooler water (room temp ~22°C is fine for cold
                  ferment)
                </li>
                <li className="flex gap-2">
                  <span className="text-[--color-orange] font-bold shrink-0">
                    →
                  </span>{" "}
                  Mix and knead as before, but after kneading, refrigerate
                  immediately
                </li>
                <li className="flex gap-2">
                  <span className="text-[--color-orange] font-bold shrink-0">
                    →
                  </span>{" "}
                  Rest 24 hours (up to 48 hours) in the fridge in a covered
                  container
                </li>
                <li className="flex gap-2">
                  <span className="text-[--color-orange] font-bold shrink-0">
                    →
                  </span>{" "}
                  Take out 2–3 hours before baking to come to room temp
                </li>
                <li className="flex gap-2">
                  <span className="text-[--color-orange] font-bold shrink-0">
                    →
                  </span>{" "}
                  Result: incredible flavor depth, better texture, easier to
                  stretch
                </li>
              </ul>
            </div>
          </div>

          {/* Science callout */}
          <div className="bg-[--color-orange] border-[3px] border-[--color-char] shadow-[6px_6px_0px_#111] p-6">
            <p className="font-[family-name:--font-body] text-[--color-char] text-base font-bold leading-relaxed">
              🧪{" "}
              <span className="font-[family-name:--font-display] text-xl tracking-wide">
                THE SCIENCE:{" "}
              </span>
              Cold slows the yeast down dramatically. Instead of consuming all
              sugars quickly, it works slowly over 24+ hours producing more
              complex flavor compounds and CO2 — which means better taste AND
              texture.
            </p>
          </div>
        </div>
      </div>

      {/* ── PART D: The Window Pane Test ──────────────────────────────── */}
      <div className="bg-[--color-crust] py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-[--color-orange] border-[4px] border-[--color-char] shadow-[6px_6px_0px_#111] p-8 mb-8">
            <h3 className="font-[family-name:--font-display] text-5xl text-[--color-char] uppercase leading-none mb-4">
              THE WINDOW PANE TEST
            </h3>
            <p className="font-[family-name:--font-body] text-[--color-char] text-lg font-semibold leading-relaxed">
              Take a small piece of dough. Gently stretch it between your
              fingers until it's very thin. Hold it up to a light. If you can
              see light through it without it tearing — your gluten is properly
              developed. If it tears immediately, keep kneading. This is the
              single best way to know your dough is ready.
            </p>
          </div>

          <ImagePlaceholder
            label="Close-up of pizza dough stretched thin showing window pane test"
            pixabaySearch="pizza dough window pane test gluten"
            aspect="video"
            bg="bg-[--color-smoke]"
          />
        </div>
      </div>

      {/* ── PART E: Shaping Technique ─────────────────────────────────── */}
      <div className="bg-[--color-char] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-cheese] uppercase leading-none">
              HOW TO SHAPE LIKE A PRO
            </h3>
            <div className="w-48 h-[4px] bg-[--color-orange] mt-3" />
          </div>

          <div className="max-w-3xl mx-auto mb-10">
            {shapingSteps.map((step, index) => (
              <div
                key={step.title}
                className="flex gap-4 items-start bg-[--color-crust] border-[3px] border-[--color-orange] p-5 mb-4 shadow-[4px_4px_0px_var(--color-orange)]"
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-[--color-orange] border-[2px] border-[--color-char] flex items-center justify-center">
                  <span className="font-[family-name:--font-display] text-xl text-[--color-char] leading-none">
                    {index + 1}
                  </span>
                </div>
                <div>
                  <h4 className="font-[family-name:--font-display] text-2xl text-[--color-char] uppercase leading-none mb-2">
                    {step.title}
                  </h4>
                  <p className="font-[family-name:--font-body] text-[--color-char] text-sm leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <ImagePlaceholder
            label="Pizza dough being stretched over knuckles by two hands"
            pixabaySearch="pizza dough hand stretching knuckles technique"
            aspect="video"
            bg="bg-[--color-smoke]"
          />
        </div>
      </div>

      {/* ── PART F: Sauce Variations ──────────────────────────────────── */}
      <div className="bg-[--color-smoke] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-char] uppercase leading-none">
              BEYOND BASIC TOMATO
            </h3>
            <div className="w-48 h-[4px] bg-[--color-orange] mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Classic Marinara */}
            <div className="bg-[--color-sauce] border-[3px] border-[--color-char] shadow-[4px_4px_0px_#111] p-6">
              <span className="text-4xl block mb-3" aria-hidden="true">
                🍅
              </span>
              <h4 className="font-[family-name:--font-display] text-2xl text-white uppercase mb-3 leading-none">
                CLASSIC MARINARA
              </h4>
              <p className="font-[family-name:--font-body] text-white text-sm leading-relaxed">
                The standard. Crushed San Marzano tomatoes (if you can find
                them), garlic, olive oil, salt, a pinch of oregano. Blend or
                leave chunky. Apply raw — it cooks in the oven.
              </p>
            </div>

            {/* White Pizza */}
            <div className="bg-[--color-crust] border-[3px] border-[--color-char] shadow-[4px_4px_0px_#111] p-6">
              <span className="text-4xl block mb-3" aria-hidden="true">
                🤍
              </span>
              <h4 className="font-[family-name:--font-display] text-2xl text-[--color-char] uppercase mb-3 leading-none">
                WHITE PIZZA (BIANCA)
              </h4>
              <p className="font-[family-name:--font-body] text-[--color-char] text-sm leading-relaxed">
                No tomatoes at all. Instead: ricotta cheese spread thin, garlic,
                olive oil, and fresh rosemary or thyme. Top with mozzarella.
                Finish with black pepper and honey.
              </p>
            </div>

            {/* Pesto Base */}
            <div className="bg-[--color-basil] border-[3px] border-[--color-char] shadow-[4px_4px_0px_#111] p-6">
              <span className="text-4xl block mb-3" aria-hidden="true">
                🌿
              </span>
              <h4 className="font-[family-name:--font-display] text-2xl text-white uppercase mb-3 leading-none">
                PESTO BASE
              </h4>
              <p className="font-[family-name:--font-body] text-white text-sm leading-relaxed">
                Spread a thin layer of basil pesto instead of tomato. Pairs
                brilliantly with mozzarella, sun-dried tomatoes, and pine nuts.
                Do NOT cook pesto — add it raw and bake briefly.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── PART G: Pizza Stone Guide ─────────────────────────────────── */}
      <div className="bg-[--color-orange] border-y-[3px] border-[--color-char] py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-char] uppercase leading-none">
              USING A PIZZA STONE
            </h3>
            <div className="w-40 h-[4px] bg-[--color-char] mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Tips list */}
            <div>
              <ul className="font-[family-name:--font-body] text-[--color-char] text-base space-y-4">
                <li className="flex gap-3 items-start">
                  <span className="text-xl shrink-0">🌡️</span>
                  <span>
                    <strong>
                      Put the stone in the COLD oven, then turn it on.
                    </strong>{" "}
                    Never add a cold stone to a hot oven — it can crack.
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-xl shrink-0">⏱️</span>
                  <span>
                    <strong>Preheat at max temp for 45–60 minutes.</strong> The
                    stone needs to be fully saturated with heat.
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-xl shrink-0">🌾</span>
                  <span>
                    <strong>Use semolina or flour on your peel</strong> to help
                    the pizza slide onto the stone.
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-xl shrink-0">⚡</span>
                  <span>
                    <strong>Bake time is shorter than a tray:</strong> 6–9
                    minutes for a perfectly crispy base.
                  </span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="text-xl shrink-0">🧹</span>
                  <span>
                    <strong>Clean with a dry brush</strong> — never soap or
                    water on a hot stone.
                  </span>
                </li>
              </ul>
            </div>

            {/* Image */}
            <div>
              <ImagePlaceholder
                label="Pizza stone in oven with pizza baking on it"
                pixabaySearch="pizza stone oven baking"
                aspect="square"
                bg="bg-[--color-crust]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── PART H: Next Level Teaser ─────────────────────────────────── */}
      <div className="relative bg-[--color-purple] border-y-[3px] border-[--color-char] py-12 px-6 text-center overflow-hidden">
        {/* "03" watermark */}
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-[family-name:--font-display] text-[14rem] leading-none text-white opacity-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          03
        </span>

        <div className="relative z-10 flex flex-col items-center gap-6">
          <h3 className="font-[family-name:--font-display] text-5xl sm:text-7xl text-white leading-none uppercase">
            THINK YOU'RE READY FOR ADVANCED?
          </h3>

          <p className="font-[family-name:--font-body] text-lg text-white font-semibold max-w-2xl">
            00 flour, 72-hour fermentation, pizza steels, and learning the
            difference between Neapolitan, New York, and Detroit styles.
          </p>

          <button
            onClick={() =>
              document
                .getElementById("level-selector")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-[--color-cheese] text-[--color-char] border-[3px] border-[--color-char] shadow-[5px_5px_0px_#111] font-[family-name:--font-display] text-2xl px-8 py-4 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#111] transition-all cursor-pointer"
          >
            GO ADVANCED →
          </button>
        </div>
      </div>
    </section>
  );
}

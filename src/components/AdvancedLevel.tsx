import { ImagePlaceholder } from "./ImagePlaceholder";

const flourCards = [
  {
    title: "ALL-PURPOSE FLOUR",
    bg: "bg-[--color-smoke]",
    border: "border-[--color-char]",
    shadow: "shadow-[4px_4px_0px_#111]",
    textColor: "text-[--color-char]",
    bodyColor: "text-[--color-char]",
    badge: null,
    details: [
      { label: "Protein", value: "~10–12%" },
      { label: "Best for", value: "Beginners, casual home pizza" },
      { label: "Result", value: "Decent texture, soft crust" },
    ],
    pros: ["Widely available, affordable"],
    cons: ["Less chew than pizza-specific flours"],
  },
  {
    title: "BREAD FLOUR",
    bg: "bg-[--color-crust]",
    border: "border-[--color-char]",
    shadow: "shadow-[4px_4px_0px_#111]",
    textColor: "text-[--color-char]",
    bodyColor: "text-[--color-char]",
    badge: null,
    details: [
      { label: "Protein", value: "~12–14%" },
      { label: "Best for", value: "Intermediate to advanced" },
      { label: "Result", value: "Chewier, crispier, better structure" },
    ],
    pros: ["Great for New York style"],
    cons: ["Slightly harder to stretch"],
  },
  {
    title: '"00" FLOUR',
    bg: "bg-[--color-char]",
    border: "border-[--color-cheese]",
    shadow: "shadow-[4px_4px_0px_var(--color-cheese)]",
    textColor: "text-[--color-cheese]",
    bodyColor: "text-white",
    badge: "⭐ PRO CHOICE",
    details: [
      { label: "Protein", value: "~11–12.5% (extremely finely milled)" },
      { label: "Best for", value: "Neapolitan, advanced techniques" },
      {
        label: "Result",
        value:
          "Silky smooth dough, incredible extensibility, blisters beautifully at high heat",
      },
    ],
    pros: ["The gold standard for pizza"],
    cons: ["May need to order online"],
  },
  {
    title: "SEMOLINA",
    bg: "bg-[--color-cheese]",
    border: "border-[--color-char]",
    shadow: "shadow-[4px_4px_0px_#111]",
    textColor: "text-[--color-char]",
    bodyColor: "text-[--color-char]",
    badge: null,
    details: [
      { label: "Protein", value: "~12–13% (durum wheat)" },
      { label: "Best for", value: "Launching pizza, adding to the peel" },
      {
        label: "Result",
        value: "Adds a slight crunch and nutty flavor to the base",
      },
    ],
    pros: ["Stops pizza from sticking to peel or stone"],
    cons: ["Not used alone — always blend (10–20% max)"],
  },
];

const hydrationRows = [
  {
    range: "58–62%",
    desc: "Firm dough, easy to handle, beginner friendly, less open crumb",
    star: false,
  },
  {
    range: "63–67%",
    desc: "Balanced dough, good chew, nice bubbles — ideal starting point",
    star: true,
  },
  {
    range: "68–72%",
    desc: "Wet dough, requires skill to handle, amazing open crumb, needs bench knifing",
    star: false,
  },
  {
    range: "73%+",
    desc: "Expert territory, very sticky, incredible texture in the right hands",
    star: false,
  },
];

const fermentTimeline = [
  {
    time: "Day 1, Evening",
    action: "Mix dough, minimal knead, cover, fridge immediately",
  },
  { time: "Day 2", action: "Do nothing. Yeast is working slowly in the cold." },
  {
    time: "Day 3 Morning",
    action: "Remove from fridge, shape into balls, cover at room temp",
  },
  {
    time: "Day 3, 2–3 hours later",
    action: "Dough is relaxed and ready to stretch",
  },
  {
    time: "Result",
    action:
      "Complex flavor, better crust color, improved digestibility, more bubbles",
  },
];

const ovenTips = [
  {
    emoji: "🌡️",
    title: "USE THE BROILER/GRILL",
    body: "In the last 1–2 minutes of baking, switch to the broiler/grill to blast heat from the top. This creates the leopard spot charring on the cheese and bubbles the crust top. Watch it closely — it goes from perfect to burnt in seconds.",
  },
  {
    emoji: "🪨",
    title: "PREHEAT YOUR STEEL/STONE FOR 1 HOUR",
    body: "An hour is better than 45 minutes. The mass needs to be fully saturated with heat. Use an oven thermometer — oven thermostats are often inaccurate by 20–30°C.",
  },
  {
    emoji: "📍",
    title: "POSITION: TOP THIRD OF OVEN",
    body: "For most home ovens, the top third gets the hottest air (heat rises) while the steel/stone on a lower shelf provides base heat. This combination mimics a pizza oven's top+bottom heat.",
  },
  {
    emoji: "🍕",
    title: "CONSIDER A PIZZA OVEN",
    body: "If you're serious, look at the Ooni Koda 16 or Gozney Dome. They reach 500°C (930°F). Neapolitan pizzas in 60–90 seconds at home. Life-changing but expensive (£350–£1000+).",
  },
];

export function AdvancedLevel() {
  return (
    <section id="level-content" className="bg-[--color-crust]">
      {/* ── PART A: Level Header Banner ───────────────────────────────── */}
      <div className="relative bg-[--color-basil] border-y-[3px] border-[--color-char] py-12 px-6 text-center overflow-hidden">
        {/* "03" watermark */}
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-[family-name:--font-display] text-[12rem] leading-none text-white opacity-10 pointer-events-none select-none"
          aria-hidden="true"
        >
          03
        </span>

        <div className="relative z-10 flex flex-col items-center gap-4">
          <span className="text-6xl" aria-hidden="true">
            🏆
          </span>

          <h2 className="font-[family-name:--font-display] text-6xl sm:text-8xl text-[--color-cheese] leading-none uppercase">
            ADVANCED LEVEL
          </h2>

          <p className="font-[family-name:--font-body] text-xl text-white font-semibold mt-2 max-w-2xl">
            Proper flour, long cold ferments, pizza steels, and mastering
            different styles. This is where obsession begins.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-2">
            {["72HR COLD FERMENT", "00 FLOUR", "PIZZA STEEL"].map((tag) => (
              <span
                key={tag}
                className="border-[2px] border-[--color-cheese] text-[--color-cheese] text-xs font-bold px-3 py-1 font-[family-name:--font-body]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── PART B: Flour Types ───────────────────────────────────────── */}
      <div className="bg-[--color-crust] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-char] uppercase leading-none">
              CHOOSING YOUR FLOUR
            </h3>
            <div className="w-40 h-[4px] bg-[--color-basil] mt-3 border-b-4 border-[--color-basil]" />
          </div>

          <p className="font-[family-name:--font-body] text-[--color-char] text-lg leading-relaxed mb-8 max-w-3xl">
            Flour is the foundation of pizza. The protein content determines
            gluten development, which controls texture, chew, and how the dough
            behaves. Here's what you need to know.
          </p>

          <div className="mb-8">
            <ImagePlaceholder
              label="Different types of flour in small bowls — 00, bread flour, all-purpose, semolina"
              pixabaySearch="different types flour bowls comparison"
              aspect="video"
              bg="bg-[--color-smoke]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
            {flourCards.map((card) => (
              <div
                key={card.title}
                className={`relative ${card.bg} border-[3px] ${card.border} ${card.shadow} p-6`}
              >
                {card.badge && (
                  <span className="absolute top-4 right-4 font-[family-name:--font-display] text-xs text-[--color-char] bg-[--color-cheese] px-2 py-0.5 rotate-[12deg] border-[2px] border-[--color-char] shadow-[2px_2px_0px_#111]">
                    {card.badge}
                  </span>
                )}
                <h4
                  className={`font-[family-name:--font-display] text-2xl ${card.textColor} uppercase mb-4 leading-none`}
                >
                  {card.title}
                </h4>
                <ul
                  className={`font-[family-name:--font-body] ${card.bodyColor} text-sm space-y-1.5 mb-4`}
                >
                  {card.details.map((d) => (
                    <li key={d.label}>
                      <span className="font-bold">{d.label}:</span> {d.value}
                    </li>
                  ))}
                </ul>
                <ul
                  className={`font-[family-name:--font-body] text-sm space-y-1 ${card.bodyColor}`}
                >
                  {card.pros.map((p) => (
                    <li key={p} className="flex gap-1.5 items-start">
                      <span className="text-[--color-basil] font-bold shrink-0">
                        ✓
                      </span>
                      {p}
                    </li>
                  ))}
                  {card.cons.map((c) => (
                    <li key={c} className="flex gap-1.5 items-start">
                      <span className="text-[--color-sauce] font-bold shrink-0">
                        ✗
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── PART C: Hydration & Long Ferment ─────────────────────────── */}
      <div className="bg-[--color-char] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-lime] uppercase leading-none">
              HYDRATION & THE LONG FERMENT
            </h3>
            <div className="w-48 h-[4px] bg-[--color-lime] mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Hydration */}
            <div className="bg-[--color-crust] p-8 border-[3px] border-[--color-lime] shadow-[6px_6px_0px_var(--color-lime)]">
              <h4 className="font-[family-name:--font-display] text-3xl text-[--color-char] uppercase leading-none mb-4">
                UNDERSTANDING HYDRATION
              </h4>
              <p className="font-[family-name:--font-body] text-[--color-char] text-sm leading-relaxed mb-5">
                Hydration refers to the ratio of water to flour in your dough,
                expressed as a percentage.
              </p>
              <div className="space-y-2 mb-6">
                {hydrationRows.map((row) => (
                  <div
                    key={row.range}
                    className={`flex gap-3 p-3 border-[2px] ${
                      row.star
                        ? "bg-[--color-orange] border-[--color-char]"
                        : "bg-white border-[--color-smoke]"
                    }`}
                  >
                    <span className="font-[family-name:--font-display] text-lg text-[--color-char] shrink-0 w-20 leading-tight">
                      {row.range}
                    </span>
                    <span className="font-[family-name:--font-body] text-[--color-char] text-xs leading-relaxed">
                      {row.desc}
                      {row.star && <span className="ml-1 font-bold"> ★</span>}
                    </span>
                  </div>
                ))}
              </div>
              <div className="bg-[--color-char] border-[2px] border-[--color-lime] p-4">
                <p className="font-[family-name:--font-body] text-white text-sm font-semibold leading-relaxed">
                  💡 For advanced bakers: try 65% with 00 flour and a 48-hour
                  cold ferment. This is where magic happens.
                </p>
              </div>
            </div>

            {/* Long Ferment */}
            <div className="bg-[--color-crust] p-8 border-[3px] border-[--color-purple] shadow-[6px_6px_0px_var(--color-purple)]">
              <h4 className="font-[family-name:--font-display] text-3xl text-[--color-char] uppercase leading-none mb-4">
                THE 48–72 HOUR FERMENT
              </h4>
              <div className="space-y-3 mb-6">
                {fermentTimeline.map((item, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="shrink-0 w-2 h-2 rounded-full bg-[--color-purple] mt-2" />
                    <div>
                      <span className="font-[family-name:--font-display] text-base text-[--color-purple] block leading-none mb-0.5">
                        {item.time}
                      </span>
                      <span className="font-[family-name:--font-body] text-[--color-char] text-sm leading-relaxed">
                        {item.action}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-[--color-purple] border-[2px] border-[--color-char] p-4">
                <p className="font-[family-name:--font-body] text-white text-sm font-semibold italic leading-relaxed">
                  "The difference between a 2-hour dough and a 72-hour cold
                  ferment is like the difference between instant coffee and a
                  proper espresso."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── PART D: Dough Containers ──────────────────────────────────── */}
      <div className="bg-[--color-smoke] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-char] uppercase leading-none">
              DOUGH PROOFING CONTAINERS
            </h3>
            <div className="w-48 h-[4px] bg-[--color-basil] mt-3" />
          </div>

          <p className="font-[family-name:--font-body] text-[--color-char] text-lg leading-relaxed mb-10 max-w-3xl">
            How you store and proof your dough affects the final result. Here's
            what professional pizza makers use and what you can do at home.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Ball method */}
            <div className="bg-[--color-crust] border-[3px] border-[--color-char] shadow-[4px_4px_0px_#111] p-6">
              <h4 className="font-[family-name:--font-display] text-2xl text-[--color-char] uppercase mb-3 leading-none">
                THE BALL METHOD
              </h4>
              <p className="font-[family-name:--font-body] text-[--color-char] text-sm leading-relaxed">
                After the bulk rise, divide dough and shape each portion into a
                tight ball. Place each ball in a lightly oiled container or deli
                container. Cover with a lid or plastic wrap. This is the most
                common method — it controls the shape during proofing and the
                dough stays moist.
              </p>
            </div>

            {/* Deli containers */}
            <div className="bg-[--color-crust] border-[3px] border-[--color-basil] shadow-[4px_4px_0px_var(--color-basil)] p-6">
              <div className="flex items-center gap-2 mb-3">
                <h4 className="font-[family-name:--font-display] text-2xl text-[--color-char] uppercase leading-none">
                  DELI CONTAINERS
                </h4>
                <span className="font-[family-name:--font-display] text-xs text-[--color-char] bg-[--color-cheese] px-2 py-0.5 rotate-[6deg] border-[2px] border-[--color-char] shadow-[1px_1px_0px_#111] shrink-0">
                  ⭐ BEST
                </span>
              </div>
              <p className="font-[family-name:--font-body] text-[--color-char] text-sm leading-relaxed mb-4">
                Individual round deli containers (700ml / 1-quart) are perfect
                for single dough balls. They allow the dough to rise uniformly,
                are airtight, and stack in the fridge. A must-have if you make
                pizza regularly.
              </p>
              <ImagePlaceholder
                label="Pizza dough balls in individual deli containers for cold fermentation"
                pixabaySearch="pizza dough balls containers proofing"
                aspect="square"
                bg="bg-[--color-smoke]"
              />
            </div>

            {/* Proofing boxes */}
            <div className="bg-[--color-crust] border-[3px] border-[--color-purple] shadow-[4px_4px_0px_var(--color-purple)] p-6">
              <h4 className="font-[family-name:--font-display] text-2xl text-[--color-char] uppercase mb-3 leading-none">
                PROOFING BOXES
              </h4>
              <p className="font-[family-name:--font-body] text-[--color-char] text-sm leading-relaxed">
                A proofing box (like those from DoughMate or similar) holds
                multiple dough balls. Professional choice. Expensive but
                extremely convenient if you're making multiple pizzas regularly.
                The controlled environment means consistent results every time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── PART E: Pizza Steel vs Stone ─────────────────────────────── */}
      <div className="bg-[--color-crust] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-char] uppercase leading-none">
              PIZZA STEEL vs STONE
            </h3>
            <div className="w-40 h-[4px] bg-[--color-purple] mt-3 border-b-4 border-[--color-purple]" />
          </div>

          <div className="mb-8">
            <ImagePlaceholder
              label="Pizza steel and pizza stone side by side comparison"
              pixabaySearch="pizza steel stone baking comparison"
              aspect="video"
              bg="bg-[--color-purple]"
              border="border-[--color-char]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* Pizza Stone */}
            <div className="bg-[--color-smoke] border-[3px] border-[--color-char] shadow-[4px_4px_0px_#111] p-6">
              <h4 className="font-[family-name:--font-display] text-3xl text-[--color-char] uppercase mb-4 leading-none">
                PIZZA STONE
              </h4>
              <ul className="font-[family-name:--font-body] text-[--color-char] text-sm space-y-2 mb-4">
                <li>
                  <span className="font-bold">Material:</span> Ceramic,
                  cordierite, or clay
                </li>
                <li>
                  <span className="font-bold">Heat retention:</span> High but
                  heats slowly
                </li>
                <li>
                  <span className="font-bold">Preheat time:</span> 45–60 minutes
                </li>
                <li>
                  <span className="font-bold">Heat transfer to pizza:</span>{" "}
                  Moderate
                </li>
                <li>
                  <span className="font-bold">Best for:</span> Even baking,
                  forgiving on timing
                </li>
                <li>
                  <span className="font-bold">Care:</span> Never soap it. Dry
                  brush only. Expect staining.
                </li>
                <li>
                  <span className="font-bold">Price:</span> £20–£60 / $25–$75
                </li>
              </ul>
              <div className="space-y-1 font-[family-name:--font-body] text-sm">
                <p className="text-[--color-basil] font-semibold">
                  ✅ Great starter baking surface
                </p>
                <p className="text-[--color-sauce] font-semibold">
                  ⚠️ Can crack if thermally shocked (don't get it wet when hot)
                </p>
              </div>
            </div>

            {/* Pizza Steel */}
            <div className="bg-[--color-char] border-[3px] border-[--color-purple] shadow-[4px_4px_0px_var(--color-purple)] p-6 text-white">
              <h4 className="font-[family-name:--font-display] text-3xl text-[--color-purple] uppercase mb-4 leading-none">
                PIZZA STEEL
              </h4>
              <ul className="font-[family-name:--font-body] text-white text-sm space-y-2 mb-4">
                <li>
                  <span className="font-bold">Material:</span> Steel plate (3/8"
                  to 1/2" thick)
                </li>
                <li>
                  <span className="font-bold">Heat retention:</span> Very high,
                  heats faster than stone
                </li>
                <li>
                  <span className="font-bold">Preheat time:</span> 45 minutes
                </li>
                <li>
                  <span className="font-bold">Heat transfer to pizza:</span>{" "}
                  Extremely high (steel conducts heat ~18x faster than stone)
                </li>
                <li>
                  <span className="font-bold">Best for:</span> Faster bakes,
                  more charring, New York and Neapolitan style
                </li>
                <li>
                  <span className="font-bold">Care:</span> Season like cast
                  iron. Dry thoroughly. Rust = sand it off, re-season.
                </li>
                <li>
                  <span className="font-bold">Price:</span> £60–£120 / $80–$150
                </li>
              </ul>
              <div className="space-y-1 font-[family-name:--font-body] text-sm">
                <p className="text-[--color-lime] font-semibold">
                  ✅ The serious home baker's choice
                </p>
                <p className="text-[--color-lime] font-semibold">
                  ✅ Nearly indestructible
                </p>
              </div>
            </div>
          </div>

          {/* Verdict callout */}
          <div className="mt-8 bg-[--color-char] border-[3px] border-[--color-basil] shadow-[6px_6px_0px_var(--color-basil)] p-6">
            <p className="font-[family-name:--font-body] text-white text-base font-bold leading-relaxed">
              🔥{" "}
              <span className="font-[family-name:--font-display] text-xl tracking-wide text-[--color-lime]">
                VERDICT:{" "}
              </span>
              If you're serious about pizza, get a steel. The heat transfer
              difference is massive and you'll immediately taste it in your
              crust.
            </p>
          </div>
        </div>
      </div>

      {/* ── PART F: Pizza Styles ──────────────────────────────────────── */}
      <div className="bg-[--color-purple] border-y-[3px] border-[--color-char] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-cheese] uppercase leading-none">
              THE PIZZA STYLES
            </h3>
            <div className="w-40 h-[4px] bg-[--color-cheese] mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Neapolitan */}
            <div className="bg-[--color-sauce] border-[3px] border-[--color-char] shadow-[4px_4px_0px_#111] p-6">
              <h4 className="font-[family-name:--font-display] text-3xl text-white uppercase mb-3 leading-none">
                NEAPOLITAN 🇮🇹
              </h4>
              <ul className="font-[family-name:--font-body] text-white text-sm space-y-1.5 mb-4">
                <li>
                  <span className="font-bold">Dough:</span> 00 flour, 60–65%
                  hydration, 24–72hr ferment
                </li>
                <li>
                  <span className="font-bold">Oven:</span> 450°C (840°F)
                  wood-fired, 60–90 seconds
                </li>
                <li>
                  <span className="font-bold">Home option:</span> Max oven temp
                  + steel, or a pizza oven (Ooni, Gozney)
                </li>
                <li>
                  <span className="font-bold">Crust:</span> Puffy,
                  leopard-spotted (charred spots), soft and chewy
                </li>
                <li>
                  <span className="font-bold">Toppings:</span> Minimalist — San
                  Marzano tomatoes, fior di latte, basil, olive oil
                </li>
                <li className="italic font-semibold">
                  The OG. Protected by Italian law. The gold standard.
                </li>
              </ul>
              <ImagePlaceholder
                label="Authentic Neapolitan pizza with leopard spotted crust and simple toppings"
                pixabaySearch="neapolitan pizza leopard crust wood fired"
                aspect="square"
                bg="bg-[--color-crust]"
              />
            </div>

            {/* New York */}
            <div className="bg-[--color-crust] border-[3px] border-[--color-char] shadow-[4px_4px_0px_#111] p-6">
              <h4 className="font-[family-name:--font-display] text-3xl text-[--color-char] uppercase mb-3 leading-none">
                NEW YORK STYLE 🗽
              </h4>
              <ul className="font-[family-name:--font-body] text-[--color-char] text-sm space-y-1.5 mb-4">
                <li>
                  <span className="font-bold">Dough:</span> Bread flour or 00,
                  60–63% hydration, 24–48hr cold ferment
                </li>
                <li>
                  <span className="font-bold">Oven:</span> 260–290°C
                  (500–550°F), 8–12 minutes
                </li>
                <li>
                  <span className="font-bold">Home option:</span> Pizza steel +
                  max oven temp works great
                </li>
                <li>
                  <span className="font-bold">Crust:</span> Thin, foldable,
                  slightly crispy edge, chewy base
                </li>
                <li>
                  <span className="font-bold">Toppings:</span> Low-moisture
                  mozzarella, simple tomato, pepperoni
                </li>
                <li className="italic font-semibold text-[--color-char]">
                  The iconic American slice. Meant to be folded.
                </li>
              </ul>
              <ImagePlaceholder
                label="Classic New York pizza slice being folded by hand"
                pixabaySearch="new york style pizza slice folded"
                aspect="square"
                bg="bg-[--color-crust]"
              />
            </div>

            {/* Detroit */}
            <div className="bg-[--color-cheese] border-[3px] border-[--color-char] shadow-[4px_4px_0px_#111] p-6">
              <h4 className="font-[family-name:--font-display] text-3xl text-[--color-char] uppercase mb-3 leading-none">
                DETROIT STYLE 🏭
              </h4>
              <ul className="font-[family-name:--font-body] text-[--color-char] text-sm space-y-1.5 mb-4">
                <li>
                  <span className="font-bold">Dough:</span> Bread flour, high
                  hydration (70%+), thick, focaccia-like
                </li>
                <li>
                  <span className="font-bold">Pan:</span> Rectangular steel pan
                  (blue steel Detroit pan)
                </li>
                <li>
                  <span className="font-bold">Oven:</span> 260°C (500°F), 12–15
                  minutes
                </li>
                <li>
                  <span className="font-bold">Crust:</span> Caramelized cheese
                  edge (frico), thick and airy interior, crispy bottom
                </li>
                <li>
                  <span className="font-bold">Toppings:</span> Wisconsin brick
                  cheese spread to the edges, sauce on TOP (after cheese)
                </li>
                <li className="italic font-semibold">
                  A cult favourite. The cheese goes to the edge and caramelizes
                  on the pan.
                </li>
              </ul>
              <ImagePlaceholder
                label="Detroit style pizza in rectangular steel pan with caramelized cheese edges"
                pixabaySearch="detroit style pizza rectangular pan caramelized"
                aspect="square"
                bg="bg-[--color-orange]"
              />
            </div>

            {/* Roman al Taglio */}
            <div className="bg-[--color-basil] border-[3px] border-[--color-char] shadow-[4px_4px_0px_#111] p-6">
              <h4 className="font-[family-name:--font-display] text-3xl text-white uppercase mb-3 leading-none">
                ROMAN AL TAGLIO 🏛️
              </h4>
              <ul className="font-[family-name:--font-body] text-white text-sm space-y-1.5 mb-4">
                <li>
                  <span className="font-bold">Dough:</span> 00 flour, very high
                  hydration (75–80%), very long ferment (48–72hr)
                </li>
                <li>
                  <span className="font-bold">Pan:</span> Large rectangular
                  trays
                </li>
                <li>
                  <span className="font-bold">Oven:</span> 250–280°C
                  (480–535°F), 15–20 minutes
                </li>
                <li>
                  <span className="font-bold">Crust:</span> Very airy, open
                  crumb, crispy bottom, soft top
                </li>
                <li>
                  <span className="font-bold">Toppings:</span> Endless
                  creativity — sold by weight (al taglio = "by the cut")
                </li>
                <li className="italic font-semibold">
                  Rome's street food pizza. Light despite appearing thick.
                </li>
              </ul>
              <ImagePlaceholder
                label="Roman al taglio pizza in a large rectangular tray cut into squares"
                pixabaySearch="roman pizza al taglio rectangular tray"
                aspect="square"
                bg="bg-[--color-crust]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── PART G: Home Oven Tips ────────────────────────────────────── */}
      <div className="bg-[--color-crust] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <h3 className="font-[family-name:--font-display] text-6xl text-[--color-char] uppercase leading-none">
              MAXIMISING YOUR HOME OVEN
            </h3>
            <div className="w-48 h-[4px] bg-[--color-basil] mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {ovenTips.map((tip) => (
              <div
                key={tip.title}
                className="bg-[--color-char] text-white border-[3px] border-[--color-basil] shadow-[4px_4px_0px_var(--color-basil)] p-5"
              >
                <span className="text-4xl block mb-3" aria-hidden="true">
                  {tip.emoji}
                </span>
                <h4 className="font-[family-name:--font-display] text-2xl text-[--color-lime] uppercase leading-none mb-3">
                  {tip.title}
                </h4>
                <p className="font-[family-name:--font-body] text-white text-sm leading-relaxed">
                  {tip.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

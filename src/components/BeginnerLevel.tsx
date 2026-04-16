import { ScrollRevealStep } from "./ScrollRevealStep";
import { ImagePlaceholder } from "./ImagePlaceholder";

const STEP_COLORS = [
  "var(--color-pink)",
  "var(--color-cyan)",
  "var(--color-mint)",
  "var(--color-lavender)",
  "var(--color-peach)",
  "var(--color-lemon)",
  "var(--color-magenta)",
  "var(--color-sky)",
];

const TIP_COLORS = [
  "var(--color-pink)",
  "var(--color-cyan)",
  "var(--color-mint)",
  "var(--color-lavender)",
  "var(--color-peach)",
  "var(--color-lemon)",
];

const tips = [
  {
    emoji: "🌡️",
    title: "WARM WATER ONLY",
    body: "Test it on your wrist — should feel like a warm bath (37–40°C / 98–104°F). Too hot kills the yeast. Too cold and it barely activates.",
  },
  {
    emoji: "⏱️",
    title: "LET IT REALLY RISE",
    body: "Don't rush it. Your kitchen needs to be warm — if it's cold, try placing the bowl near a warm stove. The dough needs to double in size.",
  },
  {
    emoji: "🔥",
    title: "MAX OVEN HEAT",
    body: "The single most important trick for crispy pizza at home. Preheat your oven for 30+ minutes at its highest setting. Don't open the door during baking.",
  },
  {
    emoji: "🧀",
    title: "DON'T OVERLOAD",
    body: "First instinct is to pile on toppings. Fight it. A light layer of each ingredient = crispy crust. Heavy toppings = soggy disaster in the middle.",
  },
  {
    emoji: "👐",
    title: "IMPERFECT IS PERFECT",
    body: "Your pizza won't be a perfect circle. That's fine! Rustic shapes taste just as good. Got a hole? Patch it with your fingers and keep going.",
  },
  {
    emoji: "🍃",
    title: "BASIL AFTER BAKING",
    body: "Never put fresh basil in the oven — it burns and turns black. Always tear it over the hot pizza immediately after it comes out.",
  },
];

export function BeginnerLevel() {
  return (
    <div id="level-content">
      {/* ══════════════════════════════════════════
          SECTION A: Level Header
      ══════════════════════════════════════════ */}
      <div
        className="bg-[--color-space-2] border-y-2 border-[--color-pink] py-16 px-4 sm:px-8"
        style={{ boxShadow: "0 0 40px rgba(255,110,180,0.3)" }}
      >
        <div className="text-center relative">
          {/* "01" watermark */}
          <span
            aria-hidden="true"
            className="font-[family-name:--font-pixel] text-[8rem] sm:text-[14rem] text-[--color-pink] opacity-5 leading-none pointer-events-none select-none absolute top-0 left-1/2 -translate-x-1/2"
          >
            01
          </span>

          {/* Emoji */}
          <div className="text-6xl relative z-10 [animation:float_3s_ease-in-out_infinite]">
            🍕
          </div>

          {/* Level label */}
          <p className="font-[family-name:--font-pixel] text-[8px] sm:text-xs text-[--color-pink] tracking-[0.3em] mb-4 relative z-10 mt-4">
            ◈ STAGE 01 ◈
          </p>

          {/* Title */}
          <h1
            className="font-[family-name:--font-pixel] text-2xl sm:text-4xl text-white leading-relaxed relative z-10"
            style={{
              textShadow:
                "0 0 20px var(--color-pink), 0 0 60px var(--color-pink)",
            }}
          >
            BEGINNER
          </h1>

          {/* Subtitle */}
          <p className="font-[family-name:--font-body] text-lg sm:text-xl text-white/60 mt-4 max-w-xl mx-auto relative z-10 leading-relaxed">
            Your very first homemade pizza. Simple ingredients, clear steps, big
            results.
          </p>

          {/* Tag chips */}
          <div className="flex flex-wrap gap-2 justify-center mt-6 relative z-10">
            {[
              "✓ NO EXPERIENCE NEEDED",
              "✓ READY IN ~3 HOURS",
              "✓ FEEDS 2–4 PEOPLE",
            ].map((tag) => (
              <span
                key={tag}
                className="font-[family-name:--font-pixel] text-[7px] sm:text-[8px] border border-[--color-pink] text-[--color-pink] px-3 py-1.5"
                style={{ boxShadow: "0 0 8px var(--color-pink)" }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          SECTION B: What You'll Need
      ══════════════════════════════════════════ */}
      <div id="ingredients" className="bg-[--color-space] py-16 px-4 sm:px-8">
        {/* Section header */}
        <div className="max-w-5xl mx-auto mb-12">
          <p className="font-[family-name:--font-pixel] text-[8px] sm:text-[10px] text-[--color-cyan] tracking-[0.3em] mb-3">
            ◈ INGREDIENTS
          </p>
          <h2
            className="font-[family-name:--font-pixel] text-xl sm:text-3xl text-white mb-2"
            style={{ textShadow: "0 0 15px var(--color-cyan)" }}
          >
            WHAT YOU'LL NEED
          </h2>
          <div
            className="h-[2px] w-24 mt-3"
            style={{
              backgroundColor: "var(--color-cyan)",
              boxShadow: "0 0 8px var(--color-cyan)",
            }}
          />
        </div>

        {/* Top image */}
        <div className="max-w-4xl mx-auto mb-12">
          <ImagePlaceholder
            label="All ingredients laid out on a wooden board — flour, yeast, tomatoes, mozzarella, olive oil"
            pixabaySearch="pizza ingredients homemade flour wooden board"
            aspect="video"
            accentColor="var(--color-cyan)"
            src="/Pizza Dough Ingredients.jpg"
          />
        </div>

        {/* Two ingredient panels */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Panel 1 — THE DOUGH */}
          <div
            className="bg-[--color-space-2] border-2 p-6"
            style={{
              borderColor: "var(--color-pink)",
              boxShadow: "0 0 15px rgba(255,110,180,0.3)",
            }}
          >
            <h3
              className="font-[family-name:--font-pixel] text-xs sm:text-sm mb-6 text-[--color-pink]"
              style={{ textShadow: "0 0 8px var(--color-pink)" }}
            >
              THE DOUGH
            </h3>
            <ul className="space-y-3">
              {[
                {
                  emoji: "🌾",
                  text: "500g (4 cups) bread flour or all-purpose flour",
                },
                { emoji: "🧪", text: "7g (1 packet) instant dry yeast" },
                { emoji: "🧂", text: "10g (2 tsp) salt" },
                { emoji: "🍬", text: "5g (1 tsp) sugar" },
                {
                  emoji: "💧",
                  text: "325ml (1⅓ cups) warm water — feels like a warm bath ~38°C",
                },
                { emoji: "🫒", text: "2 tbsp olive oil" },
              ].map(({ emoji, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="text-xl shrink-0">{emoji}</span>
                  <span className="font-[family-name:--font-body] text-white/80 text-sm sm:text-base">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Panel 2 — SAUCE & TOPPINGS */}
          <div
            className="bg-[--color-space-2] border-2 p-6"
            style={{
              borderColor: "var(--color-mint)",
              boxShadow: "0 0 15px rgba(126,255,212,0.3)",
            }}
          >
            <h3
              className="font-[family-name:--font-pixel] text-xs sm:text-sm mb-6 text-[--color-mint]"
              style={{ textShadow: "0 0 8px var(--color-mint)" }}
            >
              SAUCE &amp; TOPPINGS
            </h3>
            <ul className="space-y-3">
              {[
                { emoji: "🥫", text: "1 can (400g) crushed tomatoes" },
                { emoji: "🧄", text: "2 cloves garlic, minced" },
                { emoji: "🧀", text: "200g fresh mozzarella, torn" },
                { emoji: "🌿", text: "Fresh basil — add AFTER baking!" },
                { emoji: "🫒", text: "Good quality olive oil" },
                { emoji: "🧂", text: "Salt & black pepper" },
                { emoji: "✨", text: "Any extra toppings you love!" },
              ].map(({ emoji, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="text-xl shrink-0">{emoji}</span>
                  <span className="font-[family-name:--font-body] text-white/80 text-sm sm:text-base">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* PRO TIP box */}
        <div
          className="max-w-4xl mx-auto mt-8 bg-[--color-space-2] border-2 border-[--color-lemon] p-5 flex gap-4 items-start"
          style={{ boxShadow: "0 0 15px rgba(253,230,138,0.4)" }}
        >
          <span className="text-3xl shrink-0">💡</span>
          <div>
            <p className="font-[family-name:--font-pixel] text-[8px] text-[--color-lemon] mb-2">
              PRO TIP
            </p>
            <p className="font-[family-name:--font-body] text-white/80 text-sm leading-relaxed">
              Bread flour gives you a chewier, crispier crust because of higher
              protein content. All-purpose flour works great for your first
              pizza though — don't overthink it!
            </p>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          SECTION C: The Steps
      ══════════════════════════════════════════ */}
      <div id="steps" className="bg-[--color-space] py-16">
        {/* Section header */}
        <div className="max-w-5xl mx-auto px-4 sm:px-8 mb-4">
          <p className="font-[family-name:--font-pixel] text-[8px] sm:text-[10px] text-[--color-lavender] tracking-[0.3em] mb-3">
            ◈ THE PROCESS
          </p>
          <h2
            className="font-[family-name:--font-pixel] text-xl sm:text-3xl text-white"
            style={{ textShadow: "0 0 15px var(--color-lavender)" }}
          >
            HOW TO MAKE IT
          </h2>
          <div
            className="h-[2px] w-24 mt-3"
            style={{
              backgroundColor: "var(--color-lavender)",
              boxShadow: "0 0 8px var(--color-lavender)",
            }}
          />
        </div>

        {/* Step 1 — MAKE THE DOUGH */}
        <ScrollRevealStep
          number={1}
          title="MAKE THE DOUGH"
          description="Mix flour, yeast, salt, and sugar in a large bowl. Make a well in the center and pour in the warm water and olive oil. Mix until a shaggy dough forms, then turn it out and knead on a floured surface for 8–10 minutes until smooth and elastic. It should spring back slowly when you poke it."
          accentColor={STEP_COLORS[0]}
          from="left"
        >
          <ImagePlaceholder
            label="Hands kneading pizza dough on a floured wooden surface"
            pixabaySearch="kneading bread dough hands flour"
            aspect="video"
            accentColor="var(--color-pink)"
            src="/Kneading Dough Photo.jpg"
          />
        </ScrollRevealStep>

        {/* Step 2 — LET IT RISE */}
        <ScrollRevealStep
          number={2}
          title="LET IT RISE"
          description="Shape the dough into a ball, drizzle with olive oil, place in a bowl and cover with a damp cloth or plastic wrap. Leave in a warm spot for 1–2 hours until doubled in size. A warm (but off) oven works perfectly."
          accentColor={STEP_COLORS[1]}
          from="right"
        >
          <ImagePlaceholder
            label="Dough in a bowl covered with cloth, doubled in size after rising"
            pixabaySearch="bread dough rising bowl doubled"
            aspect="video"
            accentColor="var(--color-cyan)"
          />
        </ScrollRevealStep>

        {/* Step 3 — MAKE THE SAUCE */}
        <ScrollRevealStep
          number={3}
          title="MAKE THE SAUCE"
          description="No-cook sauce — it's that simple. Combine crushed tomatoes, minced garlic, a pinch of salt, and a drizzle of olive oil. Stir or blend. Don't add too much sauce to your pizza — a thin layer is all you need. The sauce finishes cooking in the oven."
          accentColor={STEP_COLORS[2]}
          from="left"
        />

        {/* Step 4 — PREHEAT YOUR OVEN */}
        <ScrollRevealStep
          number={4}
          title="PREHEAT YOUR OVEN"
          description="Turn your oven to its absolute maximum temperature — usually 250°C (480°F) or higher. This is the most important thing for a crispy crust at home. If you have a baking stone or steel, put it in now. Let everything preheat for at least 30 minutes."
          accentColor={STEP_COLORS[3]}
          from="right"
        />

        {/* Step 5 — SHAPE THE DOUGH */}
        <ScrollRevealStep
          number={5}
          title="SHAPE THE DOUGH"
          description="Punch the risen dough down. Divide into 2 equal balls. On a well-floured surface, press each ball flat with your fingers from the center outward. Then drape over your knuckles and let gravity stretch it gently. Aim for roughly 12 inches — imperfect circles are beautiful."
          accentColor={STEP_COLORS[4]}
          from="left"
        >
          <ImagePlaceholder
            label="Pizza dough being hand-stretched over knuckles on a floured surface"
            pixabaySearch="pizza dough hand stretching knuckles"
            aspect="video"
            accentColor="var(--color-peach)"
          />
        </ScrollRevealStep>

        {/* Step 6 — TOP IT */}
        <ScrollRevealStep
          number={6}
          title="TOP IT"
          description="Transfer stretched dough to a baking tray or peel. Spread a thin layer of sauce, leaving 2cm for the crust edge. Tear the mozzarella and distribute evenly. Add any extra toppings. Pro tip: less is more — heavy toppings lead to a soggy middle."
          accentColor={STEP_COLORS[5]}
          from="right"
        />

        {/* Step 7 — BAKE IT */}
        <ScrollRevealStep
          number={7}
          title="BAKE IT"
          description="Slide the pizza into the oven. Bake 8–12 minutes until the crust is deep golden-brown and the cheese is bubbling with brown spots. Check from 8 minutes — every oven is different. Don't be scared of color. Pale pizza = bland pizza."
          accentColor={STEP_COLORS[6]}
          from="left"
        >
          <ImagePlaceholder
            label="Freshly baked pizza with golden bubbling crust coming out of the oven"
            pixabaySearch="homemade pizza oven golden crust bubbling cheese"
            aspect="video"
            accentColor="var(--color-magenta)"
          />
        </ScrollRevealStep>

        {/* Step 8 — SERVE & EAT */}
        <ScrollRevealStep
          number={8}
          title="SERVE & EAT"
          description="Tear fresh basil leaves over the pizza, drizzle with good olive oil, and add a pinch of flaky salt. Slice immediately and eat while hot. Congratulations — you just made homemade pizza from scratch!"
          accentColor={STEP_COLORS[7]}
          from="right"
        />
      </div>

      {/* ══════════════════════════════════════════
          SECTION D: Tips
      ══════════════════════════════════════════ */}
      <div
        id="tips"
        className="bg-[--color-space-2] py-16 px-4 sm:px-8 border-t-2 border-white/5"
      >
        {/* Section header */}
        <div className="max-w-5xl mx-auto mb-12">
          <p className="font-[family-name:--font-pixel] text-[8px] text-[--color-peach] tracking-[0.3em] mb-3">
            ◈ KNOWLEDGE
          </p>
          <h2
            className="font-[family-name:--font-pixel] text-xl sm:text-3xl text-white"
            style={{ textShadow: "0 0 15px var(--color-peach)" }}
          >
            TIPS FOR SUCCESS
          </h2>
          <div
            className="h-[2px] w-24 mt-3"
            style={{
              backgroundColor: "var(--color-peach)",
              boxShadow: "0 0 8px var(--color-peach)",
            }}
          />
        </div>

        {/* Tip grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tips.map((tip, index) => {
            const color = TIP_COLORS[index % TIP_COLORS.length];
            const delay = `${index * 0.4}s`;
            return (
              <div
                key={tip.title}
                className="bg-[--color-space-3] border-2 p-5 flex flex-col gap-3 transition-transform hover:-translate-y-1 duration-200 cursor-default"
                style={{
                  borderColor: color,
                  boxShadow: `0 0 12px ${color}55`,
                }}
              >
                <span
                  className="text-4xl leading-none [animation:float_3s_ease-in-out_infinite]"
                  style={{ animationDelay: delay }}
                >
                  {tip.emoji}
                </span>
                <h3
                  className="font-[family-name:--font-pixel] text-[9px] sm:text-[10px] leading-relaxed mt-1"
                  style={{
                    color,
                    textShadow: `0 0 8px ${color}`,
                  }}
                >
                  {tip.title}
                </h3>
                <div
                  className="h-[2px] w-10"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 6px ${color}`,
                  }}
                />
                <p className="font-[family-name:--font-body] text-white/70 text-sm leading-relaxed">
                  {tip.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          SECTION E: Next Level Teaser
      ══════════════════════════════════════════ */}
      <div
        className="bg-[--color-space] py-16 px-4 sm:px-8 border-t-2 border-[--color-cyan]"
        style={{ boxShadow: "0 -4px 30px rgba(0,212,255,0.2)" }}
      >
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-5xl [animation:float_2.5s_ease-in-out_infinite]">
            🔥
          </div>
          <p className="font-[family-name:--font-pixel] text-[8px] text-[--color-cyan] tracking-[0.3em] mt-4 mb-3">
            ◈ NEXT LEVEL
          </p>
          <h2
            className="font-[family-name:--font-pixel] text-lg sm:text-2xl text-white leading-relaxed"
            style={{ textShadow: "0 0 15px var(--color-cyan)" }}
          >
            READY FOR MORE?
          </h2>
          <p className="font-[family-name:--font-body] text-white/60 mt-4 mb-8 text-base leading-relaxed">
            Once you've nailed the basics, unlock cold fermentation, proper
            shaping technique, and pizza stones.
          </p>
          <button
            className="bg-[--color-cyan] text-[--color-space] font-[family-name:--font-pixel] text-[10px] sm:text-xs px-8 py-4 cursor-pointer"
            style={{
              boxShadow:
                "0 0 20px var(--color-cyan), 4px 4px 0px rgba(0,212,255,0.3)",
            }}
            onClick={() =>
              document
                .getElementById("level-selector")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            ▶ GO TO INTERMEDIATE
          </button>
        </div>
      </div>
    </div>
  );
}

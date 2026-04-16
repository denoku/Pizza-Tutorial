export function Footer() {
  return (
    <footer>
      {/* ── ZONE 1: Brand ─────────────────────────────────────────────── */}
      <div className="bg-[--color-char] border-t-[3px] border-[--color-cheese] py-12 px-6 text-center">
        <p className="font-[family-name:--font-display] text-4xl text-[--color-cheese] uppercase tracking-widest">
          🍕 PIZZA FOR BEGINNERS
        </p>

        <div className="w-32 h-[3px] bg-[--color-cheese] mx-auto my-4" />

        <p className="font-[family-name:--font-body] text-[--color-smoke] italic text-base">
          Made with love, flour, and too many failed doughs.
        </p>

        <div className="flex justify-center gap-6 mt-4">
          <span className="text-4xl" aria-hidden="true">
            🌾
          </span>
          <span className="text-4xl" aria-hidden="true">
            🍅
          </span>
          <span className="text-4xl" aria-hidden="true">
            🧀
          </span>
        </div>
      </div>

      {/* ── ZONE 2: Links ─────────────────────────────────────────────── */}
      <div className="bg-[--color-sauce] border-t-[3px] border-[--color-char] py-6 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto text-center">
          {/* Skill Levels */}
          <div>
            <p className="font-[family-name:--font-display] text-xl text-[--color-cheese] uppercase mb-2">
              SKILL LEVELS
            </p>
            <ul className="font-[family-name:--font-body] text-white text-sm space-y-1">
              <li>
                <span className="hover:underline cursor-pointer">Beginner</span>
              </li>
              <li>
                <span className="hover:underline cursor-pointer">
                  Intermediate
                </span>
              </li>
              <li>
                <span className="hover:underline cursor-pointer">Advanced</span>
              </li>
            </ul>
          </div>

          {/* The Basics */}
          <div>
            <p className="font-[family-name:--font-display] text-xl text-[--color-cheese] uppercase mb-2">
              THE BASICS
            </p>
            <ul className="font-[family-name:--font-body] text-white text-sm space-y-1">
              <li>
                <span className="hover:underline cursor-pointer">
                  Ingredients
                </span>
              </li>
              <li>
                <span className="hover:underline cursor-pointer">Steps</span>
              </li>
              <li>
                <span className="hover:underline cursor-pointer">Tips</span>
              </li>
            </ul>
          </div>

          {/* Get Inspired */}
          <div>
            <p className="font-[family-name:--font-display] text-xl text-[--color-cheese] uppercase mb-2">
              GET INSPIRED
            </p>
            <ul className="font-[family-name:--font-body] text-white text-sm space-y-1">
              <li>
                <span className="hover:underline cursor-pointer">
                  Pixabay (free photos)
                </span>
              </li>
              <li>
                <span className="hover:underline cursor-pointer">
                  YouTube pizza tutorials
                </span>
              </li>
              <li>
                <span className="hover:underline cursor-pointer">
                  r/Pizza community
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── ZONE 3: Legal ─────────────────────────────────────────────── */}
      <div className="bg-[--color-char] border-t-[3px] border-[--color-cheese] py-4 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-[family-name:--font-body] text-xs text-[--color-smoke]">
            © 2025 Pizza for Beginners. Free to use, share, and eat.
          </p>
          <p className="font-[family-name:--font-body] text-xs text-[--color-smoke]">
            Not a substitute for actually eating pizza 🍕
          </p>
        </div>
      </div>
    </footer>
  );
}

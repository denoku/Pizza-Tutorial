export function TickerBanner() {
  const topContent =
    "  🍕  PIZZA FOR BEGINNERS  ★  MAKE IT FROM SCRATCH  ★  NO EXPERIENCE NEEDED  ★  EAT GOOD  ★  ";
  const bottomContent =
    "  ◈ DOUGH  ◈ SAUCE  ◈ CHEESE  ◈ TOPPINGS  ◈ BAKE  ◈ EAT  ◈ REPEAT  ◈ ";

  const topRepeated = topContent.repeat(6);
  const bottomRepeated = bottomContent.repeat(6);

  return (
    <div
      className="border-y-2 border-[--color-pink] overflow-hidden"
      style={{ boxShadow: "0 0 15px var(--color-pink)" }}
    >
      {/* Top ticker — scrolls left, pink bg */}
      <div className="bg-[--color-pink] overflow-hidden">
        <div
          className="font-[family-name:--font-pixel] text-[--color-space] text-[10px] sm:text-xs tracking-wider py-3 whitespace-nowrap"
          style={{ animation: "marquee 15s linear infinite" }}
        >
          {topRepeated}
        </div>
      </div>

      {/* Bottom ticker — scrolls right, space-2 bg with cyan text */}
      <div className="bg-[--color-space-2] overflow-hidden">
        <div
          className="font-[family-name:--font-pixel] text-[--color-cyan] text-[10px] sm:text-xs tracking-wider py-3 whitespace-nowrap"
          style={{
            animation: "marquee-reverse 20s linear infinite",
            textShadow: "0 0 8px var(--color-cyan)",
          }}
        >
          {bottomRepeated}
        </div>
      </div>
    </div>
  );
}

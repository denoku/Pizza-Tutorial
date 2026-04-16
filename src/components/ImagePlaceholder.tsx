interface ImagePlaceholderProps {
  label: string;
  pixabaySearch: string;
  aspect?: "video" | "square" | "portrait" | "wide";
  accentColor?: string;
  /** Provide a real image path (e.g. "/my-photo.jpg") to replace the placeholder */
  src?: string;
  /** @deprecated legacy — kept for backward compat */
  bg?: string;
  /** @deprecated legacy — kept for backward compat */
  border?: string;
}

const aspectMap = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
};

export function ImagePlaceholder({
  label,
  pixabaySearch,
  aspect = "video",
  accentColor = "var(--color-cyan)",
  src,
}: ImagePlaceholderProps) {
  return (
    <div
      className={`relative w-full ${aspectMap[aspect]} border-2 overflow-hidden`}
      style={{
        borderColor: accentColor,
        boxShadow: `0 0 15px ${accentColor}, inset 0 0 30px rgba(0,0,0,0.5)`,
      }}
    >
      {src ? (
        /* ── Real image ── */
        <img src={src} alt={label} className="w-full h-full object-cover" />
      ) : (
        /* ── Placeholder UI ── */
        <div className="w-full h-full bg-[--color-space-2] flex flex-col items-center justify-center gap-3 group transition-all duration-300">
          {/* Subtle grid overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          {/* PHOTO badge */}
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 font-[family-name:--font-pixel] text-[6px] sm:text-[8px] px-2 py-1 rotate-12 z-10 text-[--color-space]"
            style={{ backgroundColor: accentColor }}
          >
            📷 PHOTO
          </span>

          {/* Camera emoji */}
          <span
            aria-hidden="true"
            className="text-5xl select-none relative z-10 [animation:float_3s_ease-in-out_infinite]"
          >
            📸
          </span>

          {/* Label */}
          <p className="font-[family-name:--font-body] font-semibold text-sm text-white/80 text-center px-4 max-w-xs leading-snug relative z-10">
            {label}
          </p>

          {/* Pixabay hint */}
          <p className="font-[family-name:--font-body] text-white/30 text-xs italic text-center px-4 relative z-10">
            ◈ Pixabay: "{pixabaySearch}"
          </p>
        </div>
      )}

      {/* Neon corner accent — always visible */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-6 h-6 pointer-events-none"
        style={{
          borderBottom: `2px solid ${accentColor}`,
          borderLeft: `2px solid ${accentColor}`,
          opacity: 0.6,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-6 h-6 pointer-events-none"
        style={{
          borderTop: `2px solid ${accentColor}`,
          borderLeft: `2px solid ${accentColor}`,
          opacity: 0.6,
        }}
      />
    </div>
  );
}

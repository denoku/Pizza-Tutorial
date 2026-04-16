import { useScrollReveal } from "../hooks/useScrollReveal";

interface ScrollRevealStepProps {
  number: number;
  title: string;
  description: string;
  accentColor: string;
  from?: "left" | "right";
  children?: React.ReactNode;
}

export function ScrollRevealStep({
  number,
  title,
  description,
  accentColor,
  from = "left",
  children,
}: ScrollRevealStepProps) {
  const { ref, isVisible } = useScrollReveal(0.1);

  const padded = String(number).padStart(2, "0");

  const numClasses = [
    "transition-all duration-700 ease-out",
    isVisible
      ? "opacity-100 translate-x-0"
      : from === "right"
      ? "opacity-0 translate-x-20"
      : "opacity-0 -translate-x-20",
  ].join(" ");

  const contentClasses = [
    "transition-all duration-700 ease-out",
    isVisible
      ? "opacity-100 translate-x-0"
      : from === "right"
      ? "opacity-0 -translate-x-20"
      : "opacity-0 translate-x-20",
  ].join(" ");

  const NumberColumn = (
    <div
      className={`w-full sm:w-48 md:w-56 shrink-0 flex items-center justify-center ${numClasses}`}
      style={{ transitionDelay: isVisible ? "0ms" : "0ms" }}
    >
      <span
        className="font-[family-name:--font-pixel] text-[5rem] sm:text-[7rem] md:text-[9rem] leading-none select-none [animation:neon-pulse_2s_ease-in-out_infinite]"
        style={{
          color: accentColor,
          textShadow: `0 0 30px ${accentColor}, 0 0 80px ${accentColor}`,
        }}
        aria-hidden="true"
      >
        {padded}
      </span>
    </div>
  );

  const ContentColumn = (
    <div
      className={`flex-1 flex flex-col justify-center gap-4 min-w-0 ${contentClasses}`}
      style={{ transitionDelay: isVisible ? "150ms" : "0ms" }}
    >
      {/* Step label */}
      <p
        className="font-[family-name:--font-pixel] text-[8px] sm:text-[10px] mb-2 uppercase tracking-widest"
        style={{ color: accentColor }}
      >
        STEP {padded}
      </p>

      {/* Title */}
      <h3 className="font-[family-name:--font-pixel] text-sm sm:text-base md:text-lg text-white leading-relaxed uppercase">
        {title}
      </h3>

      {/* Neon divider */}
      <div
        className="h-[2px] w-16 rounded-full"
        style={{
          backgroundColor: accentColor,
          boxShadow: `0 0 8px ${accentColor}`,
        }}
      />

      {/* Description */}
      <p className="font-[family-name:--font-body] text-base sm:text-lg text-white/75 leading-relaxed">
        {description}
      </p>

      {/* Optional image or extra content */}
      {children && <div className="mt-2">{children}</div>}
    </div>
  );

  return (
    <section className="relative border-b border-white/5">
      <div
        ref={ref}
        className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-center py-12 sm:py-16 px-4 sm:px-8 max-w-5xl mx-auto"
      >
        {from !== "right" && NumberColumn}
        {ContentColumn}
        {from === "right" && NumberColumn}
      </div>
    </section>
  );
}

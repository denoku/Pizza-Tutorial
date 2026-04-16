import { useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { LevelSelector } from "./components/LevelSelector";
import { TickerBanner } from "./components/TickerBanner";
import { Footer } from "./components/Footer";
import { BeginnerLevel } from "./components/BeginnerLevel";
import { IntermediateLevel } from "./components/IntermediateLevel";
import { AdvancedLevel } from "./components/AdvancedLevel";

export type Level = "beginner" | "intermediate" | "advanced";

export default function App() {
  const [level, setLevel] = useState<Level>("beginner");

  return (
    <div className="bg-[--color-space] min-h-dvh">
      <Nav level={level} onLevelChange={setLevel} />
      <main>
        <Hero />
        <TickerBanner />
        <LevelSelector level={level} onLevelChange={setLevel} />
        <div id="level-content">
          {level === "beginner" && <BeginnerLevel />}
          {level === "intermediate" && <IntermediateLevel />}
          {level === "advanced" && <AdvancedLevel />}
        </div>
      </main>
      <Footer />
    </div>
  );
}

"use client";
// Adapted from Magic UI's Marquee. See MAGIC-UI-LICENSE.
import { useState } from "react";
import { Play, Pause } from "lucide-react";
export default function Marquee({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label="Technologies" className="stack-band">
      <div className="wrap">
        <div className="ticker" data-paused={paused}>
          {[0, 1].map((i) => (
            <div key={i} aria-hidden={i === 1} className="brands">
              {children}
            </div>
          ))}
        </div>
        <button
          onClick={() => setPaused(!paused)}
          className="round"
          aria-label={paused ? "Play technology list" : "Pause technology list"}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      </div>
    </section>
  );
}

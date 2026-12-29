"use client";
import { useRef } from "react";
export default function Spotlight({ children }: { children: React.ReactNode }) {
  const element = useRef<HTMLDivElement>(null);
  return (
    <div
      className="spotlight"
      ref={element}
      onPointerMove={(event) => {
        const card = element.current;
        if (!card || event.pointerType !== "mouse") return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--x", event.clientX - rect.left + "px");
        card.style.setProperty("--y", event.clientY - rect.top + "px");
      }}
    >
      {children}
    </div>
  );
}

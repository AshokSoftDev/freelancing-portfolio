"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MotionRoot() {
  const path = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scroll = new Lenis({ anchors: true, lerp: 0.13, syncTouch: false });
      const tick = (seconds: number) => scroll.raf(seconds * 1000);
      scroll.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      for (const section of document.querySelectorAll("[data-reveal]")) {
        gsap.from(section, {
          y: 26,
          opacity: 0.25,
          ease: "power2.out",
          duration: 0.75,
          scrollTrigger: { trigger: section, start: "top 96%", once: true },
        });
      }
      gsap.fromTo("main", { opacity: 0.72 }, { opacity: 1, duration: 0.32 });
      for (const art of document.querySelectorAll("[data-pan]")) {
        gsap.fromTo(
          art,
          { scale: 1.04, yPercent: 2 },
          { scale: 1, yPercent: 0, scrollTrigger: { trigger: art, scrub: 1 } },
        );
      }
      return () => {
        gsap.ticker.remove(tick);
        scroll.destroy();
      };
    });
    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const cleanups: (() => void)[] = [];
        for (const target of document.querySelectorAll<HTMLElement>(
          ".project, .actions .primary, .talk",
        )) {
          const project = target.classList.contains("project");
          const layer = target.querySelector<HTMLElement>(
            project ? ".cover" : "svg",
          );
          if (!layer) continue;
          const horizontal = gsap.quickTo(layer, project ? "rotationY" : "x", {
            duration: 0.4,
            ease: "power3.out",
          });
          const vertical = gsap.quickTo(layer, project ? "rotationX" : "y", {
            duration: 0.4,
            ease: "power3.out",
          });
          function move(event: PointerEvent) {
            const rect = target.getBoundingClientRect();
            horizontal(((event.clientX - rect.left) / rect.width - 0.5) * 9);
            vertical(
              ((event.clientY - rect.top) / rect.height - 0.5) *
                (project ? -8 : 8),
            );
          }
          function reset() {
            horizontal(0);
            vertical(0);
          }
          target.addEventListener("pointermove", move);
          target.addEventListener("pointerleave", reset);
          cleanups.push(() => {
            target.removeEventListener("pointermove", move);
            target.removeEventListener("pointerleave", reset);
          });
        }
        return () => cleanups.forEach((cleanup) => cleanup());
      },
    );
    return () => media.revert();
  }, [path]);
  return null;
}

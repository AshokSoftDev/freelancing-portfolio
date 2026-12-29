"use client";
import { motion, useScroll } from "motion/react";
import { useRef } from "react";
export default function ReadingProgress({
  children,
}: {
  children: React.ReactNode;
}) {
  const article = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: article,
    offset: ["start start", "end end"],
  });
  return (
    <article className="reading" ref={article}>
      <motion.div
        className="reading-bar"
        aria-hidden
        style={{ scaleX: scrollYProgress }}
      />
      {children}
    </article>
  );
}

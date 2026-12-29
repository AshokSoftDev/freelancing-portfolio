"use client";
import { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
const RibbonCanvas = dynamic(() => import("./RibbonCanvas"), { ssr: false });

class Boundary extends Component<{
  children: React.ReactNode;
  onFail: () => void;
}> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroArt() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (visible && !reduce && !failed && !loaded) {
      const probe = document
        .createElement("canvas")
        .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      if (!probe) {
        setFailed(true);
        return;
      }
      probe.getExtension("WEBGL_lose_context")?.loseContext();
      setLoaded(true);
    }
  }, [visible, reduce, failed, loaded]);
  const render = loaded && !failed && !reduce;
  const fail = () => setFailed(true);
  return (
    <div className="hero-art" ref={ref}>
      <Image
        src="/images/ribbon.webp"
        priority
        fill
        unoptimized
        alt=""
        className="poster"
      />
      {render && (
        <>
          <div aria-hidden="true" className="canvas">
            <Boundary onFail={fail}>
              <RibbonCanvas moving={visible && !paused} onFail={fail} />
            </Boundary>
          </div>
          <button
            className="round pause-art"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Animate sculpture" : "Pause sculpture"}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </>
      )}
    </div>
  );
}

import { Action, Socials } from "@/components/ui/Elements";
import HeroArt from "./scene/HeroArt";
import { ArrowDown } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-body">
        <div className="hero-copy">
          <div className="availability">
            <span />
            Available for freelance work
          </div>
          <h1>
            I build intelligent
            <br />
            <span className="gradient">digital products.</span>
          </h1>
          <p className="lede">
            I’m <strong>Ashok Subramanian</strong>, a full-stack &amp; AI
            engineer building SaaS platforms, AI voice agents and custom
            software for businesses worldwide.
          </p>
          <div className="actions">
            <Action href="/contact">Start a Project</Action>
            <Action href="#work" secondary>
              Explore My Work
            </Action>
          </div>
          <div className="hero-foot">
            <Socials />
            <span />
            <a href="#services" className="scroll-hint">
              <ArrowDown size={14} />
              Scroll to explore
            </a>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}

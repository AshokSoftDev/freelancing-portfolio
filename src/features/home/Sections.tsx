import {
  siReact,
  siNextdotjs,
  siTypescript,
  siNodedotjs,
  siPostgresql,
  siDocker,
  siAngular,
  siRedis,
  siTailwindcss,
} from "simple-icons";
import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import Marquee from "@/components/motion/Marquee";
import { Label, SectionTitle } from "@/components/ui/Elements";

const processSteps = [
  [
    "Discovery",
    "Walk through the current workflow and agree on one outcome to improve.",
  ],
  [
    "Architecture",
    "Map data, permissions and dependencies before choosing the stack.",
  ],
  ["Design", "Prototype the main journey, including errors and edge cases."],
  ["Development", "Build in reviewable milestones with working examples."],
  [
    "Delivery",
    "Prepare the release, documentation and a walkthrough for your team.",
  ],
  ["Support", "Agree on monitoring, fixes and what to improve next."],
];
const questions = [
  [
    "How much will my project cost?",
    "A call integration and a complete platform need different estimates. Send the business goal, existing tools and any budget constraints. I’ll break down the scope and trade-offs before quoting.",
  ],
  [
    "How long will delivery take?",
    "The schedule depends on integrations, design readiness and access to your systems. I’ll map the first usable milestone and the dependencies that affect the release date.",
  ],
  [
    "Can you work with our existing stack?",
    "Yes. I work with React, Angular, Next.js, Node.js, relational databases and AWS. I start by reviewing the interfaces your team already relies on.",
  ],
  [
    "Who owns the source code?",
    "We’ll agree on ownership, repository access, third-party licenses and handover terms in writing before development starts.",
  ],
  [
    "Do you provide ongoing support?",
    "Yes. We can define a support period, response expectations and a maintenance scope around your team’s needs.",
  ],
];
export function Stack() {
  return (
    <Marquee>
      {[
        siReact,
        siNextdotjs,
        siTypescript,
        siNodedotjs,
        siPostgresql,
        siDocker,
        siAngular,
        siRedis,
        siTailwindcss,
      ].map((icon) => (
        <span key={icon.slug}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d={icon.path} />
          </svg>
          {icon.title}
        </span>
      ))}
    </Marquee>
  );
}
export function Process() {
  return (
    <section className="section">
      <SectionTitle label="Process" title="From brief to handover." />
      <ol className="steps">
        {processSteps.map(([name, copy], index) => (
          <li key={name} data-reveal>
            <span className="meta">0{index + 1}</span>
            <h3>{name}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function AboutStrip() {
  return (
    <section className="section split" data-reveal>
      <Label>About me</Label>
      <div>
        <h2>I’m Ashok, an engineer based in Chennai.</h2>
        <p className="lede">
          My work in healthcare taught me to look beyond the happy path. What
          happens when a call drops, a document arrives twice or two teams share
          a platform?
        </p>
        <Link className="text-link mt-6" href="/about">
          More about me <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
export function FAQ() {
  return (
    <section className="section split">
      <div>
        <Label>FAQ</Label>
        <h2>Before we start.</h2>
      </div>
      <div>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary className="row">
              {question}
              <Plus size={20} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

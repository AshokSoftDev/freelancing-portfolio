import { sectionMetadata, Schema } from "@/lib/seo";
import { Intro, Label, Action } from "@/components/ui/Elements";
import { Stack } from "@/features/home/Sections";
import { profile } from "@/content/profile";

export const metadata = sectionMetadata("/about");
const skills = [
  ["Interfaces", "React, Angular, Next.js, TypeScript and Tailwind CSS"],
  ["Voice and calls", "WebRTC, SIP, Twilio, Telnyx, Deepgram and FFmpeg"],
  ["AI and search", "LangChain, LangGraph, PostgreSQL and pgvector"],
  ["Backend and cloud", "Node.js, Express, Fastify, MySQL, Redis and AWS"],
];
export default function About() {
  return (
    <>
      <Schema path="/about" />
      <>
        <div className="wrap">
          <Intro
            label={"About me · " + profile.location}
            title="I’m Ashok Subramanian"
            description="I’m a full-stack and AI engineer with four years of experience. I work across the interface, the backend and the systems that keep a product running."
          />
          <section className="section split">
            <h2>Why I care about the handoff.</h2>
            <div className="prose">
              <p>
                A caller asks to speak to someone. The assistant understands the
                request. For me, the interesting question is what happens in the
                next few seconds. Does the right phone ring? Does the person who
                answers know why the caller is waiting?
              </p>
              <p>
                Working in healthcare made me pay attention to these
                transitions. I use them to plan a project, from the first
                conversation with a founder to the last screen their customer
                sees.
              </p>
              <Action href="/work">Explore My Work</Action>
            </div>
          </section>
          <section className="section split bio">
            <Label>Experience</Label>
            <div>
              <h3>Full Stack Developer</h3>
              <p className="mt-3">S10 Healthcare Solutions Pvt Ltd · Chennai</p>
              <p className="mt-6">
                I’ve built multi-tenant communication software, connected phone
                providers to browser applications and worked on transcription
                pipelines and production infrastructure on AWS.
              </p>
              <h3 className="mt-12">Independent development</h3>
              <p className="mt-4">
                I explore how people check AI-generated answers and how small
                teams manage online stores through my document search and
                e-commerce projects.
              </p>
            </div>
          </section>
        </div>
        <Stack />
        <section className="wrap section split">
          <h2>Tools I use.</h2>
          <div className="bio">
            {skills.map(([name, items]) => (
              <div className="mb-8" key={name}>
                <h3>{name}</h3>
                <p className="mt-3">{items}</p>
              </div>
            ))}
          </div>
        </section>
      </>
    </>
  );
}

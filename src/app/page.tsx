import { sectionMetadata, Schema } from "@/lib/seo";
import Hero from "@/features/home/Hero";
import { Stack, Process, FAQ, AboutStrip } from "@/features/home/Sections";
import { ServiceGrid } from "@/features/services/Grid";
import { WorkList } from "@/features/work/WorkList";
import { Articles } from "@/features/insights/Articles";
import { SectionTitle } from "@/components/ui/Elements";

export const metadata = sectionMetadata("/");
export default function Home() {
  return (
    <>
      <Schema path="/" />
      <>
        <Hero />
        <Stack />
        <div className="wrap">
          <section id="services" className="section">
            <SectionTitle
              label="Services"
              title="What I can build for you."
              link={["/services", "All services"]}
            />
            <ServiceGrid />
          </section>
          <section id="work" className="section">
            <SectionTitle
              label="Portfolio"
              title="Selected work."
              link={["/work", "All projects"]}
            />
            <WorkList featured />
          </section>
          <Process />
          <AboutStrip />
          <section className="section">
            <SectionTitle
              label="Insights"
              title="Engineering notes."
              link={["/insights", "All insights"]}
            />
            <Articles />
          </section>
          <FAQ />
        </div>
      </>
    </>
  );
}

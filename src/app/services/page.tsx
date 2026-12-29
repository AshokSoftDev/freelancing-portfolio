import { sectionMetadata, Schema } from "@/lib/seo";
import { Intro } from "@/components/ui/Elements";
import { ServiceGrid } from "@/features/services/Grid";
import { FAQ } from "@/features/home/Sections";

export const metadata = sectionMetadata("/services");
export default function Services() {
  return (
    <>
      <Schema path="/services" />
      <div className="wrap">
        <Intro
          label="Services"
          title="How I can help"
          description="From a single call integration to a complete SaaS platform, choose the part of your product you want to improve."
        />
        <ServiceGrid />
        <div className="mt-20">
          <FAQ />
        </div>
      </div>
    </>
  );
}

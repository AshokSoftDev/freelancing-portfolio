import { sectionMetadata, Schema } from "@/lib/seo";
import { Articles } from "@/features/insights/Articles";
import { Intro } from "@/components/ui/Elements";

export const metadata = sectionMetadata("/insights");
export default function Insights() {
  return (
    <>
      <Schema path="/insights" />
      <div className="wrap pb-16">
        <Intro
          label="Insights"
          title="Engineering notes"
          description="Practical decisions behind voice agents, AI search and the websites that bring customers in."
        />
        <Articles />
      </div>
    </>
  );
}

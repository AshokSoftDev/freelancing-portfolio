import { sectionMetadata, Schema } from "@/lib/seo";
import { WorkList } from "@/features/work/WorkList";
import { Intro } from "@/components/ui/Elements";

export const metadata = sectionMetadata("/work");
export default function Work() {
  return (
    <>
      <Schema path="/work" />
      <div className="wrap">
        <Intro
          label="Work"
          title="Projects in focus"
          description="Five projects across healthcare, communications, AI search and commerce. Explore the decisions behind each workflow."
        />
        <WorkList />
      </div>
    </>
  );
}

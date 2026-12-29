import {
  AudioLines,
  PhoneCall,
  NotebookPen,
  FileSearch,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import type { Project } from "@/content/editorial";
const panels: Record<string, [typeof PhoneCall, string, string, string]> = {
  "primetalk-ai": [
    AudioLines,
    "AI receptionist",
    "Incoming call",
    "Routing to scheduling",
  ],
  primevoice: [
    PhoneCall,
    "Number porting",
    "Verification received",
    "Carrier review complete",
  ],
  scribe4me: [
    NotebookPen,
    "VoiceEHR",
    "Consultation note",
    "Draft ready for review",
  ],
  "personal-rag": [
    FileSearch,
    "Document search",
    "What is the return period?",
    "30 days · Policy, page 2",
  ],
  ecommerce: [
    ShoppingBag,
    "Store manager",
    "Summer collection",
    "Revision ready to publish",
  ],
};
export function Cover({ project }: { project: Project }) {
  const [Icon, category, title, caption] = panels[project.slug];
  return (
    <div className={"cover " + project.slug} aria-hidden="true">
      <div className="art-panel" data-pan>
        <div className="row">
          <Icon size={24} />
          {category}
          <i />
        </div>
        <strong>{title}</strong>
        {project.slug === "primetalk-ai" || project.slug === "scribe4me" ? (
          <div className="wave">
            {Array.from({ length: 52 }, (_, i) => (
              <i
                key={i}
                style={{
                  height:
                    12 +
                    Math.abs(75 * Math.sin(i * 0.16) * Math.cos(i * 4.87)) +
                    "%",
                }}
              />
            ))}
          </div>
        ) : (
          <div className="panel-lines">
            <i />
            <i />
            <i />
          </div>
        )}
        <div className="row">
          {caption}
          <ArrowRight size={16} />
        </div>
      </div>
    </div>
  );
}

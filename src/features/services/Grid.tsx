import Link from "next/link";
import {
  AudioLines,
  BrainCircuit,
  CodeXml,
  Layers3,
  PhoneCall,
  CloudCog,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react";
import { services, type ServiceSlug } from "@/content/services";
import Spotlight from "@/components/motion/Spotlight";
const icons: Record<ServiceSlug, typeof AudioLines> = {
  "ai-voice-agents": AudioLines,
  "ai-rag-development": BrainCircuit,
  "full-stack-development": CodeXml,
  "saas-development": Layers3,
  "cloud-telephony": PhoneCall,
  "cloud-infrastructure": CloudCog,
  "digital-marketing": ChartNoAxesCombined,
};
export function ServiceGrid() {
  return (
    <div className="service-grid">
      {services.map((service) => {
        const Icon = icons[service.slug];
        return (
          <Spotlight key={service.slug}>
            <Link href={"/services/" + service.slug} className="service-card">
              <div className="row">
                <Icon size={32} strokeWidth={1.5} className="accent" />
                <ArrowUpRight size={21} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              {service.slug === "digital-marketing" && (
                <div aria-hidden="true" className="graph">
                  {[19, 26, 20, 41, 37, 50, 59, 52, 66, 89, 80, 99].map(
                    (height) => (
                      <i key={height} style={{ height: height + "%" }} />
                    ),
                  )}
                </div>
              )}
            </Link>
          </Spotlight>
        );
      })}
    </div>
  );
}

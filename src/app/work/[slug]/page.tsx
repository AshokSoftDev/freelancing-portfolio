import { metadataFor, Schema } from "@/lib/seo";
import { projects } from "@/content/editorial";
import { services } from "@/content/services";
import { Story, bySlug, type DetailProps } from "@/lib/content";
import { Intro, Label } from "@/components/ui/Elements";
import { Tags } from "@/features/work/WorkList";
import { Cover } from "@/features/work/Cover";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export async function generateMetadata({ params }: DetailProps) {
  const item = bySlug(projects, (await params).slug);
  return metadataFor("/work/" + item.slug, item.title, item.description);
}

export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
export const dynamicParams = false;
export default async function CaseStudy({ params }: DetailProps) {
  const project = bySlug(projects, (await params).slug);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const service = bySlug(services, project.service);
  return (
    <div className="wrap">
      <Schema path={"/work/" + project.slug} title={project.title} />
      <Link className="text-link mt-8" href="/work">
        ← All work
      </Link>
      <div className="case-head">
        <div>
          <Intro
            label={project.category}
            title={project.title}
            description={project.description}
          />
          <Tags project={project} />
        </div>
        <figure>
          <Cover project={project} />
          <figcaption>Illustrative interface · Example data</figcaption>
        </figure>
      </div>
      <ol className="flow">
        {project.flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <div className="story-layout">
        <article>
          <Story section="work" slug={project.slug} />
        </article>
        <aside>
          <Label>Related service</Label>
          <Link href={"/services/" + service.slug} className="text-link">
            {service.title}
            <ArrowUpRight />
          </Link>
          {project.source && (
            <a href={project.source} className="text-link">
              View on GitHub <ArrowUpRight size={16} />
            </a>
          )}
        </aside>
      </div>
      <Link href={"/work/" + next.slug} className="next-case">
        <Label>Next project</Label>
        <h2>{next.title} ↗</h2>
      </Link>
    </div>
  );
}

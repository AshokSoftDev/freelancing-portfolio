import { metadataFor, Schema } from "@/lib/seo";
import { services } from "@/content/services";
import { articles, projects } from "@/content/editorial";
import { Story, bySlug, type DetailProps } from "@/lib/content";
import { Action, Intro } from "@/components/ui/Elements";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export async function generateMetadata({ params }: DetailProps) {
  const item = bySlug(services, (await params).slug);
  return metadataFor("/services/" + item.slug, item.title, item.summary);
}

export const generateStaticParams = () =>
  services.map(({ slug }) => ({ slug }));
export const dynamicParams = false;
export default async function ServicePage({ params }: DetailProps) {
  const service = bySlug(services, (await params).slug);
  const project = projects.find((p) => p.service === service.slug);
  const article = articles.find((a) => a.service === service.slug);
  return (
    <div className="wrap">
      <Schema path={"/services/" + service.slug} title={service.title} />
      <Link className="text-link mt-8" href="/services">
        ← All services
      </Link>
      <Intro
        label="Service"
        title={service.title}
        description={service.summary}
      />
      <section className="story-layout">
        <article>
          <h2 className="question">{service.buyerQuestion}</h2>
          <Story section="services" slug={service.slug} />
        </article>
        <aside>
          <h3>Discuss your project</h3>
          <p>
            What would you like your team or your customers to be able to do?
          </p>
          <Action href={"/contact?service=" + service.slug}>
            Start a Project
          </Action>
          {project && (
            <Link href={"/work/" + project.slug} className="text-link">
              {project.title} case study <ArrowUpRight size={16} />
            </Link>
          )}
          {article && (
            <Link href={"/insights/" + article.slug} className="text-link">
              {article.title} <ArrowUpRight size={16} />
            </Link>
          )}
        </aside>
      </section>
    </div>
  );
}

import { metadataFor, Schema } from "@/lib/seo";
import { articles } from "@/content/editorial";
import { services } from "@/content/services";
import { profile } from "@/content/profile";
import { Story, bySlug, type DetailProps } from "@/lib/content";
import { Intro, Action, SectionTitle } from "@/components/ui/Elements";
import { Articles } from "@/features/insights/Articles";
import ReadingProgress from "@/features/insights/ReadingProgress";
import Link from "next/link";

export async function generateMetadata({ params }: DetailProps) {
  const item = bySlug(articles, (await params).slug);
  return metadataFor("/insights/" + item.slug, item.title, item.description);
}
export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));
export const dynamicParams = false;
export default async function ArticlePage({ params }: DetailProps) {
  const article = bySlug(articles, (await params).slug);
  const service = bySlug(services, article.service);
  return (
    <div className="wrap">
      <Schema
        path={"/insights/" + article.slug}
        title={article.title}
        date={article.date}
      />
      <Link href="/insights" className="text-link mt-8">
        ← All insights
      </Link>
      <ReadingProgress>
        <Intro
          label={article.category}
          title={article.title}
          description={article.description}
        />
        <div className="byline">
          <Link href="/about">{profile.name}</Link> ·{" "}
          <time dateTime={article.date}>
            {new Date(article.date).toLocaleDateString("en-GB", {
              dateStyle: "long",
              timeZone: "UTC",
            })}
          </time>
        </div>
        <Story section="insights" slug={article.slug} />
        <Action href={"/services/" + service.slug}>{service.title}</Action>
      </ReadingProgress>
      <section className="section">
        <SectionTitle label="Read next" title="More insights." />
        <Articles exclude={article.slug} />
      </section>
    </div>
  );
}

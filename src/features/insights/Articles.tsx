import { articles } from "@/content/editorial";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Articles({ exclude }: { exclude?: string }) {
  return (
    <div className="article-list">
      {articles
        .filter((item) => item.slug !== exclude)
        .map((article) => (
          <Link
            className="article-row"
            key={article.slug}
            href={"/insights/" + article.slug}
          >
            <span className="meta">{article.category}</span>
            <div>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
            </div>
            <ArrowUpRight />
          </Link>
        ))}
    </div>
  );
}

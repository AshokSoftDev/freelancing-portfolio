import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { notFound } from "next/navigation";

export type DetailProps = { params: Promise<{ slug: string }> };
export function bySlug<T extends { slug: string }>(
  items: readonly T[],
  slug: string,
) {
  const item = items.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return item;
}

// Only pass slugs selected from the local, reviewed catalogs. MDX can execute code.
export async function Story({
  section,
  slug,
}: {
  section: "services" | "work" | "insights";
  slug: string;
}) {
  const source = await readFile(
    path.join(process.cwd(), "src/content", section, slug + ".mdx"),
    "utf8",
  );
  const { default: Content } = await evaluate(source, runtime);
  return (
    <div className="prose">
      <Content />
    </div>
  );
}

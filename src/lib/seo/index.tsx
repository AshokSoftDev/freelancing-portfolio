import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { services } from "@/content/services";
import { projects, articles } from "@/content/editorial";
const origin = process.env.SITE_URL?.trim();
export const site = origin ? new URL(origin).origin : undefined;
const absolute = (path: string) =>
  site ? new URL(path, site).href : undefined;

export const sections = {
  "/": [
    "Full-Stack & AI Engineer",
    "Ashok Subramanian builds SaaS platforms, AI voice agents, document search and web applications for businesses worldwide.",
  ],
  "/services": [
    "Freelance development & digital marketing services",
    "Explore seven services from voice agents and RAG development to AWS infrastructure, web applications and digital marketing.",
  ],
  "/work": [
    "Engineering portfolio",
    "Explore five projects across cloud telephony, healthcare, document search and e-commerce by Ashok Subramanian.",
  ],
  "/about": [
    "About Ashok Subramanian",
    "Meet a full-stack and AI engineer based in Chennai with experience in healthcare software, real-time communication and AWS.",
  ],
  "/insights": [
    "Engineering insights",
    "Practical articles about voice agent handoffs, RAG citations and campaign measurement by Ashok Subramanian.",
  ],
  "/contact": [
    "Contact Ashok Subramanian",
    "Prepare a project brief for a freelance software, AI or digital marketing engagement.",
  ],
  "/privacy": [
    "Privacy",
    "How this portfolio handles your theme choice, project brief and email enquiries.",
  ],
} as const;
export const paths = [
  ...Object.keys(sections),
  ...services.map((s) => "/services/" + s.slug),
  ...projects.map((p) => "/work/" + p.slug),
  ...articles.map((a) => "/insights/" + a.slug),
];

export function metadataFor(
  path: string,
  title: string,
  description: string,
): Metadata {
  const heading = title.includes(profile.name)
    ? title
    : title + " | " + profile.name;
  const image = absolute("/images/ribbon.webp");
  return {
    title: heading,
    description,
    alternates: { canonical: absolute(path) },
    openGraph: {
      title: heading,
      description,
      siteName: profile.name,
      url: absolute(path),
      type: path.startsWith("/insights/") ? "article" : "website",
      images: image
        ? [
            {
              url: image,
              width: 1350,
              height: 1350,
              alt: "Blue metallic ribbon sculpture",
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: heading,
      description,
      images: image ? [image] : [],
    },
  };
}
export function sectionMetadata(path: keyof typeof sections) {
  const [title, description] = sections[path];
  return metadataFor(path, title, description);
}
export function Schema({
  path,
  title,
  date,
}: {
  path: string;
  title?: string;
  date?: string;
}) {
  const person = {
    "@type": "Person",
    name: profile.name,
    url: absolute("/about"),
    jobTitle: "Full-Stack and AI Engineer",
    sameAs: [profile.github, profile.linkedin],
  };
  const nodes: Record<string, unknown>[] = [];
  const section = ("/" + path.split("/")[1]) as keyof typeof sections;
  if (path === "/")
    nodes.push({
      "@type": "WebSite",
      name: profile.name,
      url: absolute("/"),
      author: person,
    });
  if (path === "/" || path === "/about") nodes.push(person);
  if (title && section === "/services")
    nodes.push({
      "@type": "Service",
      name: title,
      provider: person,
      url: absolute(path),
    });
  if (title && date)
    nodes.push({
      "@type": "Article",
      headline: title,
      datePublished: date,
      author: person,
      url: absolute(path),
    });
  if (path !== "/" && site) {
    const trail = [
      ["Home", "/"],
      [sections[section][0], section],
    ];
    if (title) trail.push([title, path]);
    nodes.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map(([name, url], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: absolute(url),
      })),
    });
  }
  if (!nodes.length) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": nodes,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

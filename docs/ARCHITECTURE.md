# Folder structure and debugging

Use the Next.js App Router with TypeScript, React, Tailwind CSS and local MDX. Create directories as their first files land. This tree describes the target layout. The [tracker](ROADMAP.md) records what exists.

```text
AGENTS.md                         Codex startup and handoff rules
.agents/skills/ui-ux-pro-max/     Local design skill
docs/                             Brief, architecture and progress
design-system/freelancing-portfolio/MASTER.md
public/
  images/                         Project covers and scene fallbacks
  fonts/                          Locally served, licensed fonts
src/
  app/
    layout.tsx                    Document, fonts, theme and shared shell
    page.tsx                      Home section order
    services/{page.tsx,[slug]/page.tsx}
    work/{page.tsx,[slug]/page.tsx}
    about/page.tsx
    insights/{page.tsx,[slug]/page.tsx}
    contact/page.tsx
    privacy/page.tsx
    not-found.tsx                 Missing pages and invalid slugs
    error.tsx                     Route failure and retry
    robots.ts, sitemap.ts         Search routes
  components/
    ui/                           Buttons, fields, accordions, linked cards
    layout/                       Header, mobile menu, footer, theme toggle
    motion/                       Scroll provider and shared reveal effects
  features/
    home/                         Hero, technology strip, process, FAQ
      scene/                      Canvas, ribbon geometry, camera and fallback
    services/                     Service grid and detail layout
    work/                         Project showcase and case study layout
    insights/                     Article list and reading progress
    contact/                      Brief form, validation and form states
  content/
    services.ts                   Stable service slugs and summaries
    services/                     Detailed service copy by slug
    work/                         Case studies as local MDX
    insights/                     Articles as local MDX
    profile.ts                    Identity, experience and approved links
  lib/
    content/                      Server-only MDX loading and slug resolution
    seo/                          Metadata, canonical URLs and JSON-LD
  styles/
    tokens.css                    Dark and light semantic colors
    globals.css                   Tailwind imports, typography and base rules
```

## Ownership and reuse

- Routes resolve parameters, compose sections and export metadata. Keep them as Server Components. Use `'use client'` only for interactive boundaries such as the theme switch, scene, menu and brief form. Pass plain serializable props to them.
- Keep each section with its feature. For example, the homepage imports the service grid from `features/services`. A button shared by several features belongs in `components/ui`. A shader used by one scene stays in that scene. Shared components never import routes or page-specific content.
- Name components in PascalCase and hooks with a use prefix. Keep local types and styles beside the code that uses them. Use `@/` for imports from `src/`. Keep data loading out of display components.
- Use Magic UI and 21st.dev selectively. Check each component’s license, dependencies and accessibility. Adapt the selected source locally to the shared tokens. Keep one implementation of each shared component.
- Load trusted, authored MDX through an explicit content index. Use published entries to generate route parameters and the sitemap. Return `notFound()` for unknown slugs. Keep drafts out of public listings and dynamic routes.

## Example change · Digital Marketing

1. The [service catalog](../src/content/services.ts) defines `digital-marketing`. Reuse this slug for the homepage tile, services index, contact selection and page URL.
2. Add detailed copy in `src/content/services/digital-marketing.mdx`. Include a concrete deliverable, a buyer question, an illustrative example and a next step.
3. Have `app/services/[slug]/page.tsx` use the matching entry for rendered text and metadata. Link to `/contact?service=digital-marketing`. Validate the query against the catalog and let the visitor change it.
4. When the page is ready, include its canonical URL in the shared published route list. No separate marketing page component is needed unless its layout genuinely differs.

## Diagnosing problems

| Symptom | First place to look | How to isolate it |
| --- | --- | --- |
| Missing tile or wrong service selection | Catalog and route slug | Trace the same slug from link to page params to the form. |
| Wrong theme on refresh | Root layout and tokens | Compare the first HTML theme with the saved selection and hydrated state. |
| Jumpy scrolling after navigation | Scroll provider and feature effects | Compare native scroll with Lenis, then isolate the route’s ScrollTriggers. Look for duplicate tickers. |
| Blank hero or slow phone | Home scene boundary | Switch to the static poster, then isolate the canvas, camera and particle load. |
| Missing search text | Server route and content loader | Compare the returned HTML with the displayed page. Check visibility before animation. |
| Incorrect canonical or schema | Shared SEO helpers | Trace the public origin, published flag and slug through metadata and sitemap generation. |

Keep browser failures local. A scene error should reveal the poster while navigation and copy stay usable. Use a route error boundary for page failures. Include route, component, action and error code in diagnostics. Exclude form values, credentials and transcripts. For an open defect, record reproduction steps, expected and observed behavior and the next diagnostic step in the tracker.

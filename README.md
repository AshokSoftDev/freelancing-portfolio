# Ashok Subramanian · Freelance portfolio

A Next.js portfolio for clients looking for AI, web development, cloud and digital marketing services.

**Start here** — [Current stage and next action](docs/ROADMAP.md)

| Question | Source |
| --- | --- |
| How should Codex resume work? | [Agent instructions](AGENTS.md) |
| What are we building and for whom? | [Project brief and page requirements](docs/BRIEF.md) |
| Where should code go and how do I isolate a bug? | [Folder structure and debugging](docs/ARCHITECTURE.md) |
| How should the interface look and move? | [Midnight Obsidian design system](design-system/freelancing-portfolio/MASTER.md) |
| Where are the service names and theme colors? | [Service catalog](src/content/services.ts) · [Theme tokens](src/styles/tokens.css) |

## Continuing with Codex

Open the repository root in Codex. A useful prompt is “Read AGENTS.md and continue the active stage. Update the handoff before finishing.” A new checkout needs the commits containing these files.

## Design tooling

[UI UX Pro Max v2.15.0](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/releases/tag/v2.15.0) is installed for this project under [.agents/skills/ui-ux-pro-max](.agents/skills/ui-ux-pro-max/SKILL.md). Run a local design query with Python 3 from the project root.

```sh
python3 -B .agents/skills/ui-ux-pro-max/scripts/search.py "server client components" --stack nextjs -n 2
```

## Run locally

Use Node 22.13+ and npm. Run `npm ci`, then `npm run dev` and open http://localhost:3000. For the production build run `npm run build` followed by `npm start`. Fonts, demos and editorial content are local.

## Production settings

Set `SITE_URL` to the public HTTPS origin (for example, `https://example.com`) **before** building for production. Omit it on previews. Without an origin the pages use noindex, robots.txt disallows crawlers and the sitemap has no entries. A rebuild picks up a new domain. No tracking or mail credentials are required.

The contact page prepares a brief entirely in the browser and offers clipboard and mailto actions. Update the public links in `src/content/profile.ts` before release if needed. Confirm availability, case study details and marketing scope with Ashok before publishing.

## Editing the portfolio

- Service summaries are in `src/content/services.ts`. Each slug has matching MDX in `src/content/services/`.
- Projects and insights use `src/content/editorial.ts` and matching files in `src/content/work/` or `src/content/insights/`. Use trusted, reviewed MDX only. It runs at build time.
- The hero uses a custom Three.js shader. Its static poster is `public/images/ribbon.webp`. Update the poster if the geometry changes.
- The technology marquee adapts [Magic UI’s Marquee](https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/marquee.tsx) under its [MIT license](MAGIC-UI-LICENSE). The service spotlight is an original local implementation inspired by the [21st.dev Spotlight listing](https://21st.dev/@manuarora700/components/spotlight).

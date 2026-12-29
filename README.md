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

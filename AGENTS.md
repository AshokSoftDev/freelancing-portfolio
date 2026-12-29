# Working on Ashok Subramanian’s freelance portfolio

## Start a session

1. Read [the stage tracker](docs/ROADMAP.md) and its handoff. Inspect `git status --short --branch` and the latest commits. Keep existing user changes intact. If the handoff is stale, reconcile it with the files before continuing.
2. Follow the current user request. For “continue”, resume the active stage at its next action. If it is complete, take the first ready stage. If only deferred work remains, follow Ashok’s next explicit request. If blocked, describe the missing input and work on independent items.
3. Read [architecture](docs/ARCHITECTURE.md) before moving code. Use [the brief](docs/BRIEF.md) for pages, facts and search requirements. For visual work, read [the design system](design-system/freelancing-portfolio/MASTER.md) and [UI UX Pro Max](.agents/skills/ui-ux-pro-max/SKILL.md). Apply the user's approved direction when generated suggestions differ.
4. Check the actual package manifest and lockfile before using framework commands.

## Work within scope

- Create original visuals and copy. The previous portfolio may supply career facts only. Attribute employer work and use synthetic healthcare examples. Keep credentials, private client material and personal records out of commits and handoffs.
- The current scope is the complete frontend. Ashok deferred testing, hosting and external connections. Keep those stages deferred until requested. Keep the contact UI honest about delivery status. Use local assets and avoid runtime third-party dependencies for visual examples.
- Preserve server-rendered copy, native navigation, both themes and reduced-motion support. Keep services in [the catalog](src/content/services.ts) and theme values in [tokens](src/styles/tokens.css).
- Use the smallest change that completes the current item. For a bug, identify the affected route, isolate the owning module and record a reproducible symptom if unresolved.

## Hand off

Update [the tracker](docs/ROADMAP.md) with each meaningful change. Check off delivered work only. Replace the handoff with what changed, evidence or checks actually performed, unresolved issues and one concrete next action. Record a new user decision in its owning file and remove superseded guidance. Keep progress in one place and use Git history for earlier versions. Include related tracker changes in the same commit as the work when committing.

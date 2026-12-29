# Midnight Obsidian · Ashok Subramanian

**Approved direction** — Option A. A dark-first personal portfolio with a light theme, original metallic 3D artwork, editorial type and cinematic movement. Create an independent visual identity. Use [UI UX Pro Max](../../.agents/skills/ui-ux-pro-max/SKILL.md) for component and accessibility guidance.

## Visual language

- Use [semantic theme tokens](../../src/styles/tokens.css) for backgrounds, surfaces, cards, text, accents, dividers, control borders and focus. The approved dark palette pairs near-black with electric blue and cyan. The companion light palette uses cool whites, ink, deeper blue and teal. Use the paired on-accent color for filled buttons.
- Default to dark on the first visit. Store an explicit choice and apply it before the first paint. Keep the toggle labelled and keyboard accessible in both navigation layouts. Adapt the scene lighting, images and poster to both themes.
- Use Space Grotesk for headings, DM Sans for body and IBM Plex Mono for technical labels. Use local font files. Start with fluid 40–88px hero type, 16–18px body, 1.6 body line height and a 65-character reading width.
- Use a responsive 12-column desktop grid, a 1240px maximum content width and 20px mobile gutters. Keep generous spacing around headlines and project imagery. Reserve translucent glass for floating navigation. Restrict grain and gradients to decorative layers.

## Composition

**Home** — Pair a large left-aligned headline with a procedural sculpture of connected metallic ribbons and sparse illuminated particles. Keep Start a Project and Explore My Work prominent. On phones, put the headline and actions before a compact visual. Keep decorative canvases out of the accessibility tree.

**Services** — Arrange seven service tiles in a varied grid. Give Digital Marketing a distinctive illustration of a search result leading to a campaign page and enquiry. Give each tile a visible link. Use a common detail template with a service-specific example.

**Work and insights** — Use large project covers and briefs that lead into architecture diagrams and decisions. Switch to a quieter reading layout for articles. Use a short CTA at the end of each case. Prefer clear, stable fields and actions on Contact.

## Motion ownership

| Owner | Where to use it | Fallback and cleanup |
| --- | --- | --- |
| Lenis | Smooth document scroll | One instance with native anchor, keyboard and history behavior. Destroy on teardown. |
| GSAP and ScrollTrigger | Headline masks, staggered reveals, slow image zoom, subtle parallax and desktop project pinning | Drive Lenis from one clock when linked. Scope animations to the section and revert them on unmount. Preserve readable text and document order. |
| Three.js, React Three Fiber and Drei | Hero auto-rotation, gentle float, slow camera pan and limited pointer response | Lazy-load the canvas over a dimensioned static poster. Pause offscreen, cap pixel density and release GPU resources. Show the poster on error or unavailable WebGL. |
| Motion for React and CSS | Mobile menu, accordion, progress indicator, button and icon feedback | Use one owner per animated property. Provide equivalent keyboard interactions. |

Use marquee motion with a pause control. Reserve magnetic buttons, border beams, spotlights, card tilt and perspective transitions for places where they help visitors identify an action. Keep actual hit areas stable. Animate counters only for verified figures. Use scrolling effects sparingly on touch devices.

Honor reduced motion with native scrolling, a static hero, unpinned sections and immediate readable content. Design for visible focus, normal text contrast of at least 4.5 to 1, 44px touch targets and narrow screens. Keep key content visible when JavaScript is unavailable.

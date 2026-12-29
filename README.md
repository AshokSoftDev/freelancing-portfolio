# Ashok Subramanian · Freelance portfolio plan

**Goal** — Help a founder or engineering lead see how Ashok could solve a specific problem, inspect a working example and send a useful project brief. Measure qualified enquiries by service and referring page.

## Positioning

Start with SaaS and healthcare product teams that need calling, transcription or document search integrated into their existing software. This is a proposed audience. The current [professional portfolio](https://github.com/AshokSoftDev/portfolio/blob/main/src/data/portfolioData.ts) describes the experience behind it. Give this site its own copy, examples and purpose.

**Draft homepage**

> I build voice AI and search tools for software teams.
>
> I’m Ashok Subramanian, a full-stack developer in Chennai. I can connect a phone call to your app, turn a conversation into a draft note, or help users find the source behind an AI answer.

Primary action **Discuss a project**. Secondary action **See how it works** leads to a concrete example. Follow with selected work, three ways to hire Ashok, short answers to buying questions and a contact link.

| Service page | Question the page answers | Work to show |
| --- | --- | --- |
| /services/voice-ai | Can you connect incoming calls to our existing app and hand them to staff? | Use a simulated call to illustrate routing and handoff. Describe relevant PrimeVoice and Primetalk responsibilities separately. |
| /services/ai-search | Can users check where an answer came from? | Show the [Personal RAG project](https://github.com/AshokSoftDev/rag_ai) retrieving a passage and linking an answer to its source. |
| /services/full-stack-saas | How would you keep each customer’s data separate? | Walk through one multi-tenant workflow from a React or Angular screen through a Node.js API to storage. |

Each page names the deliverables, required access, constraints, related work and next step. Attribute employment work clearly. Use synthetic records and original diagrams for healthcare examples. Confirm publication rights for any employer assets and substantiate numbers before publishing.

## Build choices

- **Next.js App Router, React and TypeScript** for pre-rendered public pages, shared layouts, metadata and a server-side enquiry endpoint. Send JavaScript only for interactions that need it.
- **Tailwind CSS and next/font** for the [design system](design-system/freelancing-portfolio/MASTER.md). Use next/image for responsive project captures.
- **Local MDX** for authored case studies, with typed service data for navigation and page links. Git review covers content changes. Start without a database or CMS.
- **Contact** via a server action with Zod validation, spam controls and an email provider such as Resend. Keep credentials server-side. Use a direct business email link until the sending domain and recipient are verified.
- **Hosting** on a commercial-use Next.js host such as Vercel Pro, subject to budget and domain choice. Use a private preview during review.

## Delivery sequence

1. **Prove one offer.** Build the homepage, voice AI page, first case study and contact path. Illustrate a clinic call that needs a staff member. Show what the caller says, how the system routes the call and what the staff member receives. A mobile visitor must be able to find this example and contact Ashok without playing audio.
2. **Complete the portfolio.** Add the other two service pages, a work index, a second case study on cited document search and a concise About page. For every case, record the problem, Ashok’s role, a decision and trade-off, and a verifiable result. Link each case back to a service and enquiry form.
3. **Test enquiries.** Ask for name, reply email and project goal. Discourage sharing sensitive records. Preserve input on failure, announce validation errors, prevent duplicate submissions and verify inbox delivery with a test brief.
4. **Launch and learn.** Confirm the domain, public identity, approved examples and contact details. Check the release criteria below, then deploy and submit the sitemap. After 30 days, review which queries lead to relevant enquiries and improve the weakest page.

## Search and answer visibility

**SEO.** Assign each service one distinct search intent. Render meaningful HTML with descriptive internal links, unique titles and descriptions, production canonical URLs, image alt text and social previews. Generate sitemap.xml and robots.txt from the published routes and origin. Keep previews out of search. Check redirects, 404s, mobile usability and indexing in Google Search Console and Bing Webmaster Tools.

**Answer engine optimization (AEO).** Answer real buyer questions immediately under descriptive headings. For example, “Can an AI receptionist transfer a call to a person?” Start with “Yes, if your phone provider supports transfers. Define when to transfer, which queue should receive the call and what happens when nobody answers.” Follow with a worked example and a link to the voice case study. Keep the answer available in HTML.

**Generative engine optimization (GEO).** Use a consistent name, role and profile links. Add Person, WebSite and Service JSON-LD where the visible page supports it. Publish original diagrams with captions, dated case notes, source links and limitations. Review public search crawler access separately from training preferences. Check a small set of buyer questions monthly for accurate mentions and cited URLs. Rankings and AI citations depend on external systems.

**Release checks**

- Inspect the production HTML with JavaScript disabled. Verify the headline, service descriptions, case summaries and links are present. Validate structured data against page text and test the sitemap and canonical URLs.
- Check keyboard use, focus, motion preferences, form errors and responsive layouts. Run a mobile Lighthouse baseline. After launch, target 75th-percentile LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 with field data.
- Track service views, case-study visits, contact clicks and successful enquiries without collecting form contents in analytics. Review actual fit manually. Keep a separate record of observed AI citations.

[Google guidance on AI search](https://developers.google.com/search/docs/appearance/ai-features) · [Web Vitals](https://web.dev/articles/vitals) · [OpenAI crawler controls](https://platform.openai.com/docs/bots)

## Project setup

The initial commit contains this plan and the design tooling. The first implementation milestone is the voice AI flow above.

[UI UX Pro Max v2.15.0](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/releases/tag/v2.15.0) is installed under [.agents/skills/ui-ux-pro-max](.agents/skills/ui-ux-pro-max/SKILL.md) with its MIT license. It runs locally with Python 3. From the repository root, try the following query.

```sh
python3 -B .agents/skills/ui-ux-pro-max/scripts/search.py "portfolio case study" --domain landing -n 2
```

---
name: notebook-world-ui
description: Design or redesign web pages as tactile notebook stories using warm paper, ruled lines, ink, tape, doodles, irregular notes, editorial typography, and restrained motion. Use for learner practice pages, course companions, portfolios, project explainers, workshop pages, interactive reports, or landing pages when the user asks for handwritten, paper, scrapbook, zine, doodle, notebook, human, tactile, story-map, page-turn, or anti-template visual language. Supports React/Vite and static HTML/CSS while preserving usability, accessibility, responsive behavior, and original visual authorship.
---

# Notebook World UI

Turn structured content into a tactile paper journey. Make the page feel authored by a person while keeping the interface reliable enough for real learners and customers.

## Start with the story

1. Inspect the current information architecture, links, downloads, forms, states, and analytics boundaries.
2. State the page's audience, job, story arc, and success condition before styling.
3. Preserve every working action unless the user explicitly asks to remove it.
4. Choose one visual metaphor for the whole page:
   - field notebook for learning and research;
   - studio wall for portfolios and creative work;
   - travel journal for processes and timelines;
   - case file for investigations and evidence-heavy pages.
5. Build one continuous journey rather than a grid of interchangeable cards.

Use this default arc when the content has three or more stages:

`orient -> choose a path -> follow the story map -> work through notebook spreads -> take away the kit`

## Declare the design read

Before editing, briefly declare:

- page type and audience;
- content arc;
- paper metaphor;
- one accent color;
- design variance from 1 to 10;
- motion intensity from 1 to 10;
- visual density from 1 to 10.

Default dials for this style:

- design variance: 8;
- motion intensity: 4;
- visual density: 5.

## Compose the page

Follow these rules:

- Use warm off-white paper and dark blue-black ink as the foundation.
- Use one coral or vermilion accent for tape, underlines, decisions, and primary actions.
- Add faint horizontal rules and at most one vertical margin line.
- Combine an editorial serif headline, a highly readable sans-serif body, and a restrained handwritten annotation face.
- Keep the hero to one kicker, one headline, one supporting sentence, and one action group.
- Prefer one original hero illustration over a collage of stock images.
- Use small rotations, torn edges, tape, marker strokes, or stamps to create hierarchy. Do not rotate body text.
- Vary the scale and placement of notes. Avoid three equal cards in a perfect row.
- Turn long procedures into notebook spreads with a task page and a work page.
- Turn timelines into a horizontal strip of paper notes on desktop and scroll-snap notes on mobile.
- Put warnings before uploads, copy actions, or external tools.
- Keep every primary action at least 44 by 44 CSS pixels.

Read [references/design-system.md](references/design-system.md) when choosing tokens, component anatomy, layout, typography, motion, or dark-mode behavior.

## Keep it original

- Extract visual principles from references, not their exact composition.
- Do not trace illustrations, characters, logos, handwriting, or distinctive scene layouts.
- Generate or draw new illustrations for the user's subject.
- Do not imply affiliation with the reference creator.
- Preserve source and license notes for any third-party asset.

## Implement

Choose the lowest-complexity implementation that fits the existing project.

### Existing React or Vite page

1. Keep data and behavior in the existing component.
2. Add a route-scoped class such as `.notebook-world`.
3. Put the style in a route-scoped stylesheet. Avoid global resets.
4. Keep the hero image in the project's public assets.
5. Lazy-load the route when the host app already uses route splitting.

### New static page

Copy the bundled starter:

```bash
node scripts/copy-starter.mjs /absolute/path/to/output
```

Then replace the sample story, labels, links, and illustration. Keep the structure and accessibility hooks.

### New framework project

Use `assets/starter/` as a visual and semantic reference. Port components rather than injecting the whole HTML document into the framework.

## Add interaction with restraint

- Use hover lift of 2 to 4 pixels and rotations under 2 degrees.
- Animate marker strokes, tape arrival, or note reveals only when they clarify sequence.
- Do not animate the entire paper texture.
- Support `prefers-reduced-motion` and stop all non-essential transitions.
- Support `prefers-reduced-transparency` when backdrop blur or translucent paper is used.
- Persist learner choices only in local storage unless the user requests a backend.
- Never hide critical information behind hover alone.

## Verify before delivery

Read [references/qa-checklist.md](references/qa-checklist.md) and verify at minimum:

1. Build succeeds.
2. Desktop at 1280 by 800 has no clipped hero or horizontal overflow.
3. Mobile at 390 by 844 is a clean single column.
4. All primary actions and checklist labels meet the 44-pixel target.
5. Keyboard focus is visible.
6. Reduced-motion mode is respected.
7. Dark mode, when included, preserves paper hierarchy and contrast.
8. Console has no errors or warnings.
9. Downloads and external links resolve.
10. Lighthouse accessibility and SEO are at least 95 for a production build.

Run the dependency-free static audit when using the starter:

```bash
node scripts/audit-template.mjs /absolute/path/to/output
```

Treat a screenshot or local render as preview evidence, not production acceptance. If the user asks to publish, verify the deployed URL and the final asset responses.

## Deliver

Report:

- the chosen metaphor and story arc;
- the preserved actions and content;
- the changed files;
- build and responsive checks;
- the live URL when published;
- any known boundary, such as analytics cookies or unavailable external services.

Do not claim completion from source changes alone.

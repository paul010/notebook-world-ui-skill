# Notebook World UI Skill

A reusable Codex Skill and zero-build starter for turning learner pages, portfolios, project explainers, workshops, and reports into tactile notebook stories.

It uses warm paper, ruled lines, ink, tape, doodles, irregular notes, editorial type, and restrained motion without giving up responsive behavior, accessibility, or task clarity.

[Open the live demo](https://paul010.github.io/notebook-world-ui-skill/) · [View the Skill](skill/notebook-world-ui/SKILL.md)

## What it changes

Notebook World is an information architecture pattern, not a paper texture pasted behind a card grid.

It turns a page into this journey:

```text
orient -> choose a path -> follow the story map -> work through notebook spreads -> take away the kit
```

The system includes:

- a reusable `$notebook-world-ui` Codex Skill;
- a static HTML/CSS/JS starter with no dependencies;
- light and dark paper themes;
- responsive notebook spreads and scroll-snap timelines;
- accessible controls, focus states, reduced-motion support, and large touch targets;
- an original abstract SVG illustration;
- dependency-free copy and audit scripts.

## Install the Skill

Clone the repository and copy the Skill folder into Codex:

```bash
git clone https://github.com/paul010/notebook-world-ui-skill.git
mkdir -p ~/.codex/skills
cp -R notebook-world-ui-skill/skill/notebook-world-ui ~/.codex/skills/
```

Then ask:

```text
Use $notebook-world-ui to redesign this learner practice page as a tactile notebook story.
Preserve every download and interaction, support mobile and dark mode, and verify the deployed URL.
```

## Copy the starter

```bash
node skill/notebook-world-ui/scripts/copy-starter.mjs ./my-notebook-page
```

Open `my-notebook-page/index.html` in a browser, or serve the folder with any static server.

## Validate a copy

```bash
node skill/notebook-world-ui/scripts/audit-template.mjs ./my-notebook-page
```

The audit checks the semantic foundation, paper tokens, responsive hooks, preference support, focus styles, touch-target rule, and bundled illustration.

## Repository layout

```text
.
├── docs/                         GitHub Pages demo
├── skill/notebook-world-ui/
│   ├── SKILL.md                  Codex workflow and delivery contract
│   ├── agents/openai.yaml        Skill UI metadata
│   ├── assets/starter/           Copy-ready static page
│   ├── references/               Design system and QA gates
│   └── scripts/                  Copy and audit utilities
├── LICENSE
└── package.json
```

## Design principles

1. Build a continuous story, not a grid of equal cards.
2. Keep decoration subordinate to task clarity.
3. Use one accent color and three typographic voices.
4. Use original illustration and abstract symbols.
5. Treat mobile, keyboard access, reduced motion, and deployment verification as completion gates.

## Originality

This project describes a general visual language inspired by physical notebooks, editorial zines, field journals, and handmade learning materials. Do not trace another creator's illustration, character, handwriting, or distinctive composition. Apply the principles to new subject matter and create original assets.

## License

MIT. You may use, modify, and redistribute the code and Skill. Attribution is appreciated but not required.

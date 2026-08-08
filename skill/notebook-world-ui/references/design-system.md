# Notebook World design system

## Contents

1. Visual premise
2. Token set
3. Typography
4. Layout grammar
5. Component anatomy
6. Illustration direction
7. Motion
8. Dark mode
9. Anti-patterns

## 1. Visual premise

The interface should feel like a thoughtful person assembled a working notebook for the visitor. It is tactile but not childish, expressive but not chaotic, and handmade without sacrificing task clarity.

Use three layers:

1. **Paper field**: ruled background, margin line, restrained grain.
2. **Information sheets**: notebook spreads, notes, scraps, prompt sheets.
3. **Ink and action**: headings, marker strokes, decisions, buttons.

The content path must still be understandable with all decoration removed.

## 2. Token set

Recommended light tokens:

```css
--paper: 248 247 241;
--paper-raised: 252 251 246;
--ink: 24 35 50;
--muted: 76 83 94;
--rule: 83 130 173;
--accent: 197 78 52;
--soft: 232 232 222;
--shadow: 24 35 50;
```

Recommended dark tokens:

```css
--paper: 27 31 39;
--paper-raised: 34 39 48;
--ink: 232 235 237;
--muted: 175 182 190;
--rule: 94 130 164;
--accent: 231 116 86;
--soft: 45 51 61;
--shadow: 5 8 12;
```

Rules:

- Keep one accent color.
- Use alpha variants of the same ink and rule colors before introducing more hues.
- Use shadows like lifted paper: short, soft, and slightly offset.
- Keep border radii between 8 and 18 pixels. Buttons may be pill-shaped.

## 3. Typography

Use a three-voice system:

- **Editorial voice**: serif for the hero and section titles.
- **Working voice**: sans-serif for body, controls, and explanations.
- **Margin voice**: handwritten or Kai-style face for short annotations only.

Recommended stacks:

```css
--font-editorial: "Noto Serif SC", "Songti SC", Georgia, serif;
--font-body: Inter, system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
--font-hand: "Kaiti SC", STKaiti, KaiTi, cursive;
--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
```

Keep body copy at 16 pixels or larger. Use a maximum text measure of 68 characters for long reading.

## 4. Layout grammar

### Hero

Use a split layout on desktop and a single column on mobile. The illustration may overlap the paper edge, but the action group must remain fully visible in the first viewport.

### Story map

Use three to five uneven paper nodes connected by one drawn path. Alternate node scale or vertical position. Keep the reading order explicit with numbers or arrows.

### Notebook spread

Use two related pages:

- left page: task, goal, evidence, or learner role;
- right page: prompt, process, output, or checklist.

Collapse to one column below roughly 800 pixels. Do not preserve fake book gutters on narrow screens.

### Timeline

Use narrow notes aligned to a baseline. On mobile use horizontal scroll with `scroll-snap-type: x mandatory` and preserve an obvious next-card peek.

## 5. Component anatomy

### Paper note

- off-white raised surface;
- one ink border;
- optional 0.5 to 1.5 degree rotation;
- one tape strip or stamp, not both;
- no more than three text hierarchy levels.

### Marker action

- solid ink or accent background;
- readable action label;
- 44-pixel minimum height;
- visible focus ring with at least 2-pixel offset.

### Prompt sheet

- mono or readable sans copy;
- copy button next to the sheet title, not floating over body text;
- preserve line breaks;
- provide a visible copied state.

### Checklist

- wrap the checkbox in a full-width label;
- keep the native input visible;
- use at least 56 pixels of label height on touch screens;
- store progress locally only when it benefits the task.

### Warning strip

- place before the risky action;
- state what not to upload or share;
- use direct language and an icon only as support.

## 6. Illustration direction

Prefer one original illustration with:

- ink and marker line work;
- paper collage depth;
- one clear path through the scene;
- objects that mirror the page stages;
- no embedded interface text that will become unreadable;
- no copied characters, logos, or signature compositions.

Use abstract symbols when the subject has privacy or brand constraints.

## 7. Motion

Good motion communicates material behavior:

- note settles by 2 pixels;
- tape slides in once;
- underline draws from left to right;
- story path reveals in sequence;
- horizontal notes snap into place.

Avoid continuous wobble, floating paper, cursor trails, large parallax, and animation on every card.

## 8. Dark mode

Dark mode should feel like charcoal paper, not an inverted website.

- Raise information sheets by lightening them slightly.
- Keep ruled lines visible but quiet.
- Shift coral toward a lighter warm value.
- Reduce texture opacity.
- Re-test illustrations that contain baked-in light backgrounds.

## 9. Anti-patterns

Reject these outcomes:

- a conventional SaaS card grid with a paper texture behind it;
- equal cards, equal icons, equal spacing, and no narrative emphasis;
- five decorative fonts;
- illegible rotated paragraphs;
- stock stickers used as filler;
- fake torn edges around every surface;
- animation that delays task completion;
- paper styling that hides weak information architecture;
- exact copying of a reference site or illustrator.

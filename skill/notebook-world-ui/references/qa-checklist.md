# Notebook World QA checklist

## Structure

- [ ] One H1 describes the page outcome.
- [ ] Heading levels are sequential.
- [ ] The story order is clear without decoration.
- [ ] Every existing action remains available or has an approved replacement.
- [ ] Warnings appear before risky actions.

## Visual system

- [ ] One paper metaphor is used consistently.
- [ ] One accent color carries decisions and primary actions.
- [ ] Handwritten type is limited to annotations.
- [ ] Rotations stay subtle and never reduce readability.
- [ ] The page is not a grid of identical cards.
- [ ] Illustration and doodles are original or properly licensed.

## Responsive behavior

- [ ] Desktop verified at 1280 by 800.
- [ ] Mobile verified at 390 by 844.
- [ ] No horizontal document overflow.
- [ ] Notebook spreads collapse to one column.
- [ ] Horizontal strips use scroll snapping and reveal the next item.
- [ ] Hero actions remain visible and usable.

## Interaction

- [ ] Primary actions are at least 44 by 44 CSS pixels.
- [ ] Checkbox labels provide a large touch target.
- [ ] Keyboard focus is visible.
- [ ] Copy actions expose success feedback.
- [ ] External links use safe target behavior.
- [ ] Local storage failures do not break the page.

## Motion and preference support

- [ ] `prefers-reduced-motion` disables non-essential motion.
- [ ] `prefers-reduced-transparency` reduces blur and translucency.
- [ ] No critical content appears only after animation.
- [ ] Hover is not required for comprehension.

## Quality gates

- [ ] Production build succeeds.
- [ ] Browser console reports zero errors.
- [ ] Required assets return HTTP 200.
- [ ] Downloads open or download correctly.
- [ ] Lighthouse accessibility is 95 or higher.
- [ ] Lighthouse SEO is 95 or higher.
- [ ] Largest Contentful Paint is acceptable for the deployment context.
- [ ] Deployed URL is checked after CDN propagation.

## Evidence language

Use accurate completion labels:

- **Preview verified**: local render inspected.
- **Build verified**: production build passed.
- **Live verified**: deployed route and assets checked.

Do not call a local screenshot a live deployment.

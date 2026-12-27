# Jeury Santos Design System

The portfolio (jeurysantos1.com) as a design system: every repeating component
from the live site, stored in Storybook and published to Chromatic for visual
review. Built Dec 26, 2026 from the real styles in `index.html` and
`agent/agent.css` — no invented brand values.

## Structure

```
.storybook/          Storybook config (html-vite), theme toolbar, fonts
src/tokens.css       Design tokens — single source of truth (colors, type,
                     spacing, radius, motion; dark + light themes)
src/components.css   Component styles, prefixed ds- (adapted 1:1 from the site)
src/stories/         One *.stories.js per component family
src/assets/spark/    Spark mascot cutouts (transparent webp, six states)
index.html, agent/   The live site — untouched by the design system
```

Components: Foundations (tokens), Button, Case Card, Nav & Dock, Badge & Chip,
Section Header, Spark Mascot, Spark Chat Widget, Content Blocks (stat,
principle, float chip, timeline, marquee, footer).

Use the **Theme** toolbar in Storybook to flip dark/light — it drives the same
`data-theme` attribute the live site uses.

## Run it

```bash
npm install
npm run storybook        # dev server on http://localhost:6006
npm run build-storybook  # static build into storybook-static/ (gitignored)
```

## Add a component

1. Add its styles to `src/components.css` using tokens from `src/tokens.css`
   (add a token first if the value repeats — never hard-code a brand value).
2. Create `src/stories/<Name>.stories.js` returning HTML strings; expose
   variants as separate stories and editable props via `argTypes`.
3. Keep class names `ds-` prefixed so components can later be lifted back
   into the live site without collisions.

## Publish to Chromatic

Chromatic account + project already exist (free plan, repo
`jeurysantos1/Jeury-Santos` connected). `chromatic` is installed as a
devDependency. Publishing needs the project token from the Chromatic setup
page — treat it as a secret, never commit it.

Option A — GitHub Actions (recommended): add the token as a repo secret named
`CHROMATIC_PROJECT_TOKEN`, then a workflow running
`npx chromatic --project-token=${{ secrets.CHROMATIC_PROJECT_TOKEN }}` on push.
Every push then publishes a build and visual diffs appear on the PR.

Option B — local, one-off:

```bash
npx chromatic --project-token=<token from chromatic.com setup page>
```

## Notes / not componentized

- Hero aurora blobs, grain overlay, custom cursor, scroll-reveal and parallax
  are page-level effects, not components — documented as motion tokens only.
- Case-card media in stories uses the placeholder grid treatment; live cards
  use case-study imagery from `case-study/`.
- Chat behavior (streaming, Spark state triggers) lives in `agent/agent.js`;
  the story covers the visual shell.

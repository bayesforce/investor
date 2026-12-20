# Frontend Engineering Contract

Stack: Svelte with TypeScript.

The repository [AGENTS.md](../AGENTS.md) applies throughout this subtree. The rules below are frontend-specific.

## Structure

- Shared components and design tokens belong in `../../bayesforce-ui/` (`@bayesforce/ui`). Keep Investor-specific feature composition, views, and styles here.
- Keep route/page entry points focused on composition and routing.
- Prefer Svelte's component-scoped styles for local styling.
- Keep network logic out of presentational components.
- Keep temporary screen datasets in `src/lib/data/`, organized by Markets, Economic Atlas, Portfolios, and Quant Studio. Follow `src/lib/data/README.md`: use stable entity IDs, raw numeric values, units/currencies, fixed as-of dates, and explicit fixture provenance. Pass typed data into presentation components from their composition boundary so later API integration does not require embedding fetch logic in views. Keep control configuration and user-entered state with their capabilities.
- Handle the loading, empty, error, success, disabled, and permission states relevant to implemented interactive features. Do not fabricate runtime states or client-side behavior for static content.

## Design Quality

- Optimize typography, spacing, and layout for analytical density, scanability, and clear information hierarchy rather than editorial whitespace or oversized display headings. Choose compact type sizes where dense tables, chart axes, map legends, or metadata benefit from them, provided text remains legible with strong contrast.
- Use DM Sans for interface text and headings through `@bayesforce/ui` typography tokens. Use restrained letter spacing, tabular numerals for aligned comparisons, and a consistent heading scale across workspace views. Preserve the approved wordmark and the Signal Red / Graphite / Soft White palette. Use the shared Soft White value `#fdfdfc` through the library's existing `--bf-warm-white` token. Do not introduce divergent fonts or ad-hoc color overrides.
- Avoid generic slogans, repetitive antithesis, ornamental numbering/dots/arrows, gratuitous animations, and meaningless charts.
- Do not add decorative eyebrow labels. Use direct headings and concrete product copy.
- Render every interface icon with the `Icon` component from `@bayesforce/ui`. Do not hand-draw SVG icons or substitute Unicode symbols, emoji, or CSS shapes. Use approved brand artwork for wordmarks.
- Use meaningful domain-specific content and visuals.
- Every visible control must have a real purpose, working action, and understandable affordance. Avoid dead links, fake interactions, and empty placeholder sections.
- Follow WCAG 2.2 AA principles: use semantic HTML, ensure keyboard accessibility with visible focus indicators, maintain readable contrast, and respect reduced-motion preferences.
- Do not use em-dashes in content, or punctuations that humans rarely use.

## Research Workspace and Data Clarity

- Keep dense tools purposeful: default screens should answer a clear primary question, using tables where exact comparison matters and moving secondary panels, deeper comparisons, and custom layouts into drawers, tabs, or saved workbenches.
- Preserve context as researchers move across levels (world, country, region, sector, company, event, thesis): carry selected geography, entity, time range, `as-of` date, units, and currency through navigation and linked panels, indicate what recomputed when scope changes, and disambiguate entity types (for example, country vs. company).
- Make provenance and epistemic status visible wherever figures, claims, edges, or summaries appear: distinguish `reported`, `derived`, `estimated`, and `scenario` values with labels (never color alone); show units, currency, period, source, publication time, and freshness; and support direct drill-in to source records, calculations, and assumptions without losing scroll or filter position.
- Design missing, incomplete, stale, and proxy data as first-class states rather than hiding gaps or displaying national aggregates as local facts. Use maps where location explains the outcome (with a single primary layer, clear legend, and no-data cues), and pair maps with chart or table alternatives for exact comparison.
- Keep scenario controls separate from observed facts so adjusting assumptions visibly updates only modelled outputs. Present rankings and candidate scores as inspectable research leads with supporting and opposing evidence, not predictions or assured outcomes.
- Surface AI-assisted navigation and summaries strictly as a transparent layer over typed records with citations, `as-of` timestamps, assumptions, and explicit coverage gaps.
- Keep workflows usable on standard laptops as well as wide monitors, with keyboard navigation, logical focus order, and responsive tables rather than cramped fixed multi-column layouts.

## Verification

- Review material UI changes at narrow/mobile, standard laptop, and wide desktop sizes for hierarchy, density, alignment, overflow, readability, keyboard navigation, and working interactions, including dense, empty, stale, missing-data, and scenario states where relevant.

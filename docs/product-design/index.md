# Investor Design Guide

Design Investor as a working investment research application. A researcher should be able to inspect a company, understand its economic context, compare information, and retain a dated decision without losing their place.

This is Investor's single design guide. It covers visual principles and interface details. It does not prescribe feature sections or a fixed information architecture. Investor uses DM Sans, including account entry.

## How to use the references

| Reference | Take inspiration from | Investor application |
| --- | --- | --- |
| [Yahoo Finance AlphaSpace workspace](screenshots/research/yahoo-hero.png) | Persistent shell, strong alignment, compact toolbars, adjacent panels, clear panel boundaries, readable dense data | A workspace whose composition supports the selected research task and screen size |
| [Databricks Lakebase hero](screenshots/databricks/lakebase-hero.jpg) | A product view large enough to substantiate the surrounding explanation | Show relevant product context when introducing a capability; retain legibility at the rendered size |
| [Databricks product showcase](screenshots/databricks/product-showcase.jpg) | A bounded working area, coherent selected state, and alignment between explanation and preview | Group related material clearly and keep selections consistent across the visible composition |
| [ChatGPT interface](https://chatgpt.com/overview/) | A unified rounded composer with quiet controls and a clear reading surface | Keep Alfred's message input as one surface with a compact control row |
| [Rovo Chat](https://support.atlassian.com/rovo/docs/using-rovo-chat/) | A concise assistant introduction, useful starting points, and a restrained composer | Introduce Alfred briefly and let suggested prompts populate the input |

The screenshots are layout and UI references. They do not dictate panel names, content sections, feature scope, or a fixed arrangement. Do not automatically add a ticker strip, news feed, evidence column, portfolio chart, or assistant because one appears in the reference. Decide what is useful for the current task. Do not copy the reference products' branding, colors, wording, or data.

## Signed-in homepage

The homepage should feel like the opening view of the research application. Prioritize a useful working area over a large marketing headline, ornamental illustration, or repeated feature cards.

Begin with a compact header for product identity and global actions, a navigation region where needed, and a main canvas. Keep navigation visually quieter than the active work. Distinguish global navigation, current scope, and local panel controls. A compact context row can show the selected entity, date, or comparison when these affect the visible information.

Use aligned panels when a task benefits from seeing information together. Give the main task the most space. Additional material can sit alongside it, below it, or in a drawer depending on its role and the available width. A table, map, document, chart, or note can each be the primary view. Avoid imposing a dashboard grid on a task that needs one focused surface.

Panels need descriptive titles, clear boundaries, and minimal local controls. Use quiet borders, small consistent corners, and spacing to establish groups. Prefer shared column edges over a collection of floating cards with independent spacing. Avoid oversized KPI tiles, deep card nesting, arbitrary decorative charts, and repeated headings that duplicate context already visible in the shell.

Panel composition follows the research question. For example, comparing candidates may call for a wide table and a detail drawer; reading a filing may call for a document with a narrow annotation region. These are examples, not prescribed homepage sections. The initial state should reflect what is actually available, including a useful empty state when there is no saved work.

Provide saved layouts, resizing, panel linking, and drag handles only when those behaviors work. A static composition must not suggest draggable or configurable panels. Do not add disabled decoration to imitate the reference's complexity.

## Context and interaction

When panels share context, make the relationship clear. Preserve entity identity, geography, period, currency, units, and the as-of date when relevant. Mark a panel that is pinned to another context, and make changes understandable. A company and a listed security need distinct identities even when a short label is convenient.

Keep selection and navigation predictable. Opening a record should retain the originating filter and scroll position. Use side drawers for short inspection and dedicated views for sustained work. Make the same task possible using keyboard controls; resizing and rearrangement require alternatives to dragging.

Search and local filters should have clear scopes. Keep source metadata available at the point where a value or claim needs verification, without forcing a permanent evidence section onto every screen. Use a visible drawer, disclosure, or link where appropriate. Show observation, derivation, estimate, and scenario labels wherever that distinction affects interpretation.

An assistant is optional for a task. If included, it uses the same selected context, cites the records it used, and states uncertainty or missing coverage. Do not reserve a permanent column merely to match the screenshot.

## Workspace tabs

All four sections use the same sidebar treatment: 13 px DM Sans labels, 32 px rows with 1 px gaps, 16 px icons at a consistent stroke weight, and the same 224 px expanded / 52 px collapsed geometry. Fit longer labels by adjusting the shared label space, never by shrinking individual sections. Keep the icons fixed in place while labels collapse. Reuse glyphs for identical concepts; select distinct, domain-specific glyphs where the meanings differ.

Use one compact strip across all four primary sections. Previews use italic names, kept tabs use regular names, and pinned tabs stay at the left with a visible pin action. Keep the approved 32 px height. Duplicate names gain a thin vertical divider and a quiet section label, such as Overview | Markets or Overview | Atlas. Custom names retain the same underlying view and icon.

Double-clicking a tab opens an inline name editor. Enter accepts and Escape cancels. Keep selection, pinning, closing, and the end-of-strip menu reachable by keyboard. Use the shared Tooltip, Dropdown, and Modal components for supporting controls. Avoid adding a second toolbar or permanent status legend.

Tab menus use compact 28 px rows, 12 px regular labels, aligned icon and shortcut columns, 4 px outer padding, 6 px corners, and restrained elevation. Use the same treatment for the end-of-strip menu, context menus, and their submenus. Retain readable text and keyboard focus while reducing visual weight.

Unsaved document changes use a small neutral icon with an accessible description. A pin persists the tab in this browser and must not imply that its document is saved. Closing with edits requires an explicit save or discard decision. Keep errors next to the decision and retain the affected tabs when saving fails.

## Equity indices

Place an indices-specific control panel immediately below the workspace tabs, with a dedicated Tables / Map / Insights navigation group, a searchable multiselect for countries and individual indices, close date, information and downloads. Keep this bar to 41 px on standard laptops. Country and index selections form a combined scope across all metric tabs; counts and fixture provenance belong in the bottom status bar. Omit the repeated Indices heading. Tables is the implemented view; Map and Insights remain visible with planned-state descriptions. Downloads export the active Quotes selection and filtered, sorted rows as CSV, JSON or Excel, including provenance and dates.

Tables uses a compact 32 px strip of Price, Performance, Technical and Ratings tabs immediately above one comparison table. Default to All indices and offer populated watchlists in the collection selector; omit Key indices and per-table search. Keep identity visible during horizontal scrolling, signed movements, tabular numbers and quiet directional colors. Price separates open, close, high and low for exact comparison. Performance uses a zero-centered, signed heatmap with intensity normalized separately within each return column across the current results. Leave unavailable values and absolute 52-week levels unshaded. Put calculation nuances and coverage gaps in column hover/focus popovers, with concise context in the bottom status bar; avoid extra explanatory rows above individual tables. Use 13 px DM Sans for table values, 11.5 px column labels, tabular numbers, persistent sort chevrons and subtle row rules. Align numeric labels and values to the same right edge, with a dedicated gutter for closely stacked sort chevrons. Center categorical labels above their values. Use bookmarks for watchlist actions. All table columns, including Index and Market, can be dragged to insertion gaps. Keep a visible placement line and a small label preview while dragging, support edge scrolling and touch, and cancel with Escape. A focused heading also moves with Alt + Left / Right. Keep only a reset icon for the current tab, with no separate column-order menu. Index and Market retain fixed widths across all four tabs (222 px and 90 px on desktop; Index is 190 px on mobile); remaining columns share the available width. Remember separate orders for Price, Performance, Technical and Ratings in this browser; downloads follow the displayed order. Index is frozen during horizontal scrolling only while it occupies the first position. Performance includes long-horizon coverage gaps explicitly and labels close-based 52-week ranges. Technical shows daily indicator periods and identifies weekly-derived volatility. Ratings show inspectable, rule-based technical signals with hover, focus and touch access to their rationale; Alfred stays unavailable until its recommendation model exists. Authored fixtures must remain visibly identified as design data. The detail workspace retains its closing level, price history, participation and profile.


## Typography

Use **DM Sans** for headings, prose, navigation, labels, controls, and data tables. Load it through `@bayesforce/ui/styles.css` and use `var(--bf-font-body)`. Do not override it with Manrope, serif display type, or a separate auth font. The Investor wordmark uses DM Sans with a Signal Red terminal dot. Beneath it, pair “by” with the approved Bayesforce wordmark artwork. Use the inverse artwork on Graphite and the original artwork on Soft White. Do not add unrelated symbols or chart glyphs.

| Role | Starting size | Weight and treatment |
| --- | --- | --- |
| Workspace title | 24–28 px | 500–600, restrained tracking |
| Login title | 28–32 px | 500–600 |
| Panel title | 14–16 px | 550–600 |
| Body and controls | 14–16 px | 400–550 |
| Data table | 13–14 px | Tabular numerals for aligned numeric columns |
| Secondary metadata | 12–13 px | Readable contrast; no wide tracking |

Use sentence case. Keep line height around 1.4–1.6 for prose and around 1.2–1.35 for headings. Density comes from useful grouping and short labels, not tiny text. Inputs on mobile should use at least 16 px text to avoid browser zoom.

Ticker symbols, prices, and price changes share the header navigation's responsive text size and never exceed it. Use semibold weight for symbols and movements instead of increasing their size. Leave room inside tab labels for italic glyph overhang while retaining ellipsis for long names.

## Color and surfaces

Use semantic tokens from `@bayesforce/ui`, with the approved Bayesforce palette. Keep any product token definitions consistent with this table. Do not replace core tokens inside a page to introduce a different brand theme.

| Token | Approved color | Role |
| --- | --- | --- |
| `--bf-warm-white` | `#fdfdfc` | Main reading surface; text on graphite |
| `--bf-graphite` | `#202124` | Primary text, primary controls, inverse surface |
| `--bf-signal-red` | `#e52329` | Selective brand emphasis and accent controls |
| `--bf-accent-text` | `#c51b21` | Accent text, links, selected indicators, focus |
| `--bf-slate-gray` | `#62666c` | Supporting text on light surfaces |
| `--bf-border-gray` | `#e2e1dd` | Dividers and panel boundaries |
| `--bf-surface-ivory` | `#f0efeb` | Grouped controls and secondary surfaces |

Keep most surfaces neutral. Use red sparingly to maintain a clear action hierarchy. A dark workspace, if introduced, uses graphite and tested inverse tokens from the Investor palette. Check contrast and interactive states when introducing a dark mode.

Financial direction and status need separate semantic tokens with text labels, signs, and sufficient contrast. Red as brand emphasis must not silently mean a negative return. Do not introduce arbitrary chart colors or gradients to decorate a layout.

Alfred uses the same Signal Red accent as Investor. Inside the assistant panel, its mark is the shared AI assistant icon, rendered through `Icon` with a Signal Red stroke and paired with a Graphite DM Sans wordmark. The global header entry stays neutral like the other header icons. Use exact Signal Red sparingly for the panel's mark, send action, and narrow selection indicators. Derive lighter tints with `color-mix` against Soft White: approximately 3% to 6% red for small surfaces and 10% to 18% for their borders. Keep message text Graphite and the reading canvas Soft White. Inputs use neutral focus treatment; selected controls may use a faint red tint. Do not introduce a separate assistant color palette.

Chat density should support sustained reading: start at 13 px text, 1.6 line height, 14 px between messages, and 7 px vertical bubble padding. Compact mode can reduce spacing and padding, while keeping text size and line height intact. Assistant replies sit directly on the reading surface; user messages use a light tint. Keep long messages readable without repeated avatars, large cards, decorative headings, or oversized bubbles.

Give Alfred a distinct panel boundary with a small inset, a thin neutral border, softly rounded corners, and restrained elevation. Its composer is one rounded surface with a clear typing area and a quiet control row, without a separate colored footer band. On a new chat, briefly introduce Alfred's investment research role and provide a few concrete starting points. Suggestions fill the composer and focus it; they do not send a message automatically. Keep the introduction readable and independently scrollable on short screens.

## Spacing and components

Start with spacing steps of 4, 8, 12, 16, 24, and 32 px. Keep application chrome compact, with approximately 48–56 px for the main header and 36–44 px for local toolbars when their content fits. Target touch controls around 44 px; compact controls must still satisfy WCAG 2.2 AA target size or spacing requirements. Use larger gaps to separate tasks rather than to manufacture a premium appearance.

Use shared `Button`, inputs where their API supports the required behavior, selectors, menus, and other established `@bayesforce/ui` components. Keep Investor-specific composition and content here. Component-scoped styles should own local layout; shared semantic tokens should own reusable visual behavior.

Render **every interface icon using `Icon` from `@bayesforce/ui`**. Use catalogue names and inherited color. Do not add inline SVG icons, Unicode arrows, emoji, CSS icon shapes, or a second icon library. Label icon-only controls accessibly. Use icons only to communicate an action or object that benefits from one. Arrows are not a default suffix for links or buttons.

## Copy and visual restraint

Use direct headings and concrete product descriptions. “Sign in to Investor” names the action; “Review company fundamentals” names a task. Remove decorative eyebrows, all-caps slogans, ornamental numbering, gratuitous arrows, dot badges, texture, and unsupported trust or performance claims.

Do not write in repeated inspirational beats such as “See the world. Find the connection.” Avoid generic financial metaphors such as “Good research compounds” and interchangeable promises about conviction or clarity. Explain the task or information instead. Do not use em-dashes in UI copy.

## Login and account entry

Login is a focused account task. Use the same font, palette, components, and copy standards as the workspace. A secondary product panel can briefly explain the research scope, but it should not impersonate a live terminal or add decorative market data. The login form must remain the primary action.

Use a direct title, labeled email and password fields, a password visibility control rendered with `Icon`, and one primary submit action. Provide distinct sign-in, sign-up, and recovery views in the form area. Place Google and Microsoft provider options below the main email form, using the shared `Icon` component for their glyphs. Keep switching and focus behavior predictable. Use final product copy without preview or coming-soon banners. When a service is unavailable, give a clear error on action; never report a successful sign-in, account creation, or reset unless a real service confirms it. Add persistence controls or SSO only when supported.

At narrow widths, collapse the secondary product panel and keep the product identity, form, feedback, and essential account navigation visible. Use readable labels and focus states. Keep credentials out of URLs and do not persist them in browser storage.

Use `InputError` beneath invalid fields and `InputDescription` for password guidance. Associate errors using `aria-describedby` and `aria-invalid`, validate on blur and submit, focus the first invalid field, and clear errors as users correct them. Use the shared `Alert` for credential, provider, and service failures. Keep incorrect-credential messages generic, such as “The email or password is incorrect.” Custom form validation should retain input constraints while suppressing browser validation popups.

## Responsive behavior and review

Review narrow mobile, a normal laptop, and a wide desktop. At 1366 × 768, the main task should remain usable without a four-column squeeze. Collapse secondary information into drawers or local views before shrinking type. At mobile widths, use a single primary panel and a clear way to open related information. Tables can scroll within their own region with row identity retained.

Review hierarchy, alignment, overflow, keyboard navigation, focus, contrast, control labels, and touch targets. For data screens, include empty, loading, stale, partial, missing-data, permission, error, and scenario states where relevant. Preserve dates and provenance in each applicable state. A missing series is not zero, and an unknown relationship is not a confirmed exposure.

Design the task first, then select the composition and components that make it easy to perform. The reference screenshots guide the UI quality; they do not define Investor's information architecture.

## Map workspace

`/map` uses the full workspace inside the shared tabbed shell. Its compact toolbar contains World/place breadcrumbs, one place autocomplete, Layers and source information. Keep the geographic canvas clear of permanent or floating metadata panels. Source identity, dates, licensing, coverage and downloadable derivatives belong in the source popover. The bottom bar shows the current scope, revealed detail level, zoom and attribution.

Use Soft White water, Ivory land, quiet neutral outlines and DM Sans labels. Selection uses only a subtle Signal Red fill, with no accent outline. Country, regional and district boundary visibility can be controlled independently. All use the shared cell mesh; ancestor selection colors those same cells rather than a separate parent polygon. Country outlines remain the darkest and heaviest, state outlines use a medium weight, and district outlines use a lighter fine weight. Ancestor outlines stay visible as children appear and paint above them at shared junctions. Turning boundaries off leaves the selected fill. Canvas selection preserves the viewport; search fits a place. Administrative breadcrumbs retain country/state/district ancestry and restore broader context. The current breadcrumb fits the selected area again, including after viewport resizing. Long breadcrumb paths scroll horizontally on narrow screens.

Show one world at the overview with a responsive zoom-out stop. Preserve seamless dateline navigation at regional scales. Disable zoom controls at the current limits. Progressively reveal countries, first-level regions, India districts and important cities as the user zooms continuously. Regions enter at zoom 3 and available districts at zoom 6, with labels following at their readable scale; these rules apply globally wherever validated data exists. Keep national capitals and major places available before smaller cities, use collision handling, and qualify district labels to distinguish them from city labels. A lower-left metric scale updates with latitude and zoom; its title explains that it measures ground distance at the map center. The status zoom value gives additional orientation. Screen centimeters are not a reliable physical distance measure across devices.

The initial district pilot uses a 2021 India snapshot, with explicit source counts and uncertain state ancestry explained in source notes. Other countries have the first-level detail actually present in Natural Earth. More zoom does not add source precision or imply current legal coverage. Keep future financial geography as separately controlled thematic layers over this administrative base.

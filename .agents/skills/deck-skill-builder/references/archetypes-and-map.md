# Phase 4 — Archetype library + slide-type → archetype map

Goal: re-author every layout in the verified import as a clean, reusable **archetype**, and put a **decision map** at the top so the builder picks layouts deterministically instead of improvising.

## Re-author the imported layouts as clean archetypes

Walk the import, identify each distinct layout, and write each as a **template** the builder copies and fills in:

- **Static hand-written JSX** — every element a unique line; **no `.map()`, no loops, no `<br/>`**. Use Tailwind spacing instead of breaks.
- **Clean `vw`/`vh`** — round values, never the import's native-resolution decimals (see `extract-brand-system.md`).
- **Theme tokens** from `components/theme.ts` (Phase 2) — `bg-primary`, `text-muted`, `font-display`, etc. — not raw hex inline.
- **Default export** per archetype, root `w-screen h-screen overflow-hidden relative`.
- **Reuse the brand chrome** (footer, connectors, label tabs) from the component layer rather than re-pasting markup.

**The import-is-exempt-but-your-deck-isn't guardrail (restate it here):** the import maps over data arrays and uses data-driven wrappers; that is allowed **only** because it's a machine PPTX import. A hand-authored archetype must keep every editable element as a unique static line. **Why restate it in the archetypes file:** this is where the temptation is strongest — the import's mapped table/list is *right there* and "already works." It works only because it's exempt.

Cover the **full** layout vocabulary of the import — cover, section divider, agenda, title+content, big-stat, multi-column, labeled card, image-feature split, image grid, device/mockup grid, numbered-step row, data table, chart, icon/logo wall, quote, bullet list, credits/small-print, style-guide, closing, plus any brand-specific layouts. **Why full coverage:** a gap in the library is where the builder improvises, and improvisation is where drift starts.

## Build the slide-type → archetype decision map

Put a table **at the very top** of the archetypes file. This is *the* optimization that makes the build fast and drift-resistant.

| Column | Contents |
| --- | --- |
| **Slide purpose** | the *communicative* intent ("one stat with context beside it", "compare two things", "process in sequence") |
| **Archetype** | a link to the archetype heading below |
| **When to use / when not** | the one-line rule that disambiguates it from neighbors |

Then add a short **"Disambiguation — confusable pairs"** section for the archetypes that get mixed up (e.g. "big stat on a chip *next to* a label" vs. "one oversized numeral that *is* the slide"; "two parallel columns" vs. "a two-circle audience Venn"; "single takeaway list" vs. "dense multi-item grid"; "table when exact values matter" vs. "chart when the shape is the point").

**Why a map at all:** without it the builder reads the whole library every slide and picks by vibe — which is exactly how layout drift creeps in. The map turns "which layout?" into a table lookup keyed on purpose. Add a new archetype *to the map* the moment a deck needs one, so the next deck looks it up instead of inventing it.

## Signature motifs

Put the brand's distinctive marks (Phase 1 inventory) into `motifs.md` as **reusable, parameterized snippets** — the diagram, the connector, the footer lockup, the highlight device. Note for each: where it's allowed, and any "this is what it is / isn't" rule (e.g. a motif described as a "triangle" might mean a triangular *arrangement of three nodes*, never a drawn triangle outline — capture that distinction so it isn't misread). **Why:** a motif that lives only in prose gets forgotten; a snippet with a usage rule actually gets used — and "defined the token but never used the motif" is a recurring cross-deck miss.

## Charts — the export-safe rule

Charts aren't a shipped component (pick a library at build time), but the skill must hard-code these non-negotiables:

- **`animation:false` at the top level.** **Why:** an animated chart exports a **half-drawn frame** on `/allslides` even though the live dev preview looks perfect and complete. This is the single biggest chart failure mode.
- **Verify with an *export* screenshot, not the live preview** — the live preview hides the half-drawn-export bug.
- Title in slide JSX (not the chart lib's `title`), wrapper sized in `vw`/`vh` but axis font sizes in px (canvas-internal), series colors driven by the partner-free `chartPalette` token so chart color stays on-brand (co-brand decks opt into a separate `chartPaletteCobrand` — see `extract-brand-system.md`).
- The `[ECharts] Can't get DOM width or height` warning on hidden slides is **harmless** (non-current slides render at `display:none`); the chart paints when its slide is visible. Don't chase it.

## Images — the other export-safe rule

Image rules are the `slides` skill's to own (point to it, don't restate the path conventions), but one is a silent **export** failure exactly like `animation:false`, so surface it in every image archetype:

- **Every `<img>` needs `crossOrigin="anonymous"`.** **Why:** without it a cross-origin image taints the export canvas and the picture drops out of the `/allslides` render **silently** — the live preview shows it, the exported PPTX/PDF doesn't. Put `crossOrigin="anonymous"` directly in the image-archetype templates so the builder copies it rather than rediscovering the blank-image bug.
- **Verify with an *export* screenshot, not the live preview** (same reason as charts).

## Tables — brand + readability rule of thumb

If the import has data tables, give the archetype a small rules block: branded header (brand color, not gray), zebra striping with a panel tone, right-aligned numerals in the stat font + left-aligned labels in the body font, glyphs (`●`/`○`) for yes/no matrices with a legend rather than colored cells, readable cell text, and a row cap before splitting. **Why:** a table is the easiest place for a deck to fall back to a generic, off-brand default.

## Output check

Phase 4 is right when: the archetypes file opens with a purpose→archetype map + disambiguation notes; every archetype is clean static JSX with tokens and a default export; the import's `.map()`/decimal patterns appear in **none** of them; signature motifs are reusable snippets with usage rules; and the chart archetype hard-codes `animation:false` + the export-screenshot check.

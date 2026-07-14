# Phase 1 — Extract the brand system from the verified import

Goal: produce `<brand>-deck/references/brand-system.md` — the canonical, copy-verbatim source of truth for the brand's palette, type, spacing, backgrounds, and motifs. Everything later (tokens, `@font-face`, archetypes) is downstream of this file, so get it right and state values exactly.

## The governing rule: match the rendered deck, not its source code

A PPTX import is **machine-converted** from a native slide resolution (e.g. 1280×720). Its source code is therefore full of:

- **Native-resolution coordinate decimals** — `69.62vw`, `93.636vh`, `8.2vw`. These are conversion artifacts, not design decisions.
- **Synthesized / inlined styling** — colors and sizes the converter computed, sometimes off by a rounding step from the real brand value.
- **Data-driven wrappers** (`.map()`, `TextBox`, mapped tables) the converter emitted — allowed for the import, irrelevant to the brand system.

So **read the brand from how the deck *renders*, then re-author it as clean canonical values.** Never lift a number straight out of converted source and call it "the brand."

- **Re-author coordinates clean.** When the brand-system file or an archetype needs a position/size, pick a round number (`6vw`, `33vh`, `8vw`), not a converted decimal. **Why:** the decimals carry no intent and propagate noise into every future deck. (If you want a record of the original converted decimals, keep it as provenance only — never as the values an archetype uses.)
- **Round colors to the brand's real hex.** If the converter emitted several near-identical values that are clearly one brand color, record the real brand value once and reuse it. **Why:** a brand has *one* primary, not five near-duplicates; consolidating is what makes decks read as one brand.

## What to extract

Capture each of these into `brand-system.md` with exact values:

1. **Palette — exact hex, with roles.** Name the primary, the accent(s), neutrals, and the background tone(s). For each, say *where it's allowed* (e.g. "primary = dividers/closing/headline accents; accent = restrained only"). **Why roles, not just swatches:** the role rules are what stop a future deck from, say, putting the accent color on a divider.
   - State a **background rule** explicitly — most brands use only 1–2 slide backgrounds; everything else is a foreground block on top. This is the single most-violated rule, so state it sharply. (e.g. "exactly two backgrounds: a warm neutral + the brand primary.")
   - Honor the `slides` skill's no-pure-white/black-background constraint when choosing the background tone.
2. **Type system — families, weights, italics, and *roles*.** Which family is the workhorse (display/headlines), which is body, which is the statement/numeric accent. List the actual weights and note italics usage. **Why roles:** a rule like "use the statement face only for stat numerals, the display face for headlines" is the kind of rule that prevents a whole-deck mis-set.
   - Record a **type scale** in clean `vw` values (divider title, hero stat, headline, subhead, body, small label, footer). **Defer body sizing to the `slides` readability contract and add NO brand exception to it:** body targets `2–2.5vw`, `1.5vw` is the hard floor (captions/labels only), and nothing content-bearing goes below it. The *only* sub-floor element is fixed page-furniture chrome (a footer / page-number lockup), which you frame explicitly as chrome, not content. **Why:** a brand "documented exception" to the slides floor (e.g. "body may go to 1.3vw to mirror the dense reference") produces decks that fail the slides visual-QA gate — the architect will flag it as a direct contradiction of the contract the brand layer is supposed to defer to.
3. **Spacing.** Edge margins, block padding, line-heights, list/indent conventions — as clean values.
4. **Backgrounds & any dark-slide budget.** If the brand uses dark fields at all, cap and scope them (e.g. "dark only as a partner moment, 1–2 max"). **Why:** un-capped dark slides are how a brand's bookends drift away from it.
5. **Signature motifs.** The distinctive marks (a diagram, a connector, a footer lockup, a highlight device). Describe each so it can become a reusable snippet/component in Phase 2/4. **Why now:** identifying them here ensures they get a home and actually get used (an unused signature motif is a common cross-deck miss).
6. **Imagery direction.** Is the brand photo-forward or restrained? What kind of imagery, and where (cover, dividers, N content slides)? Point at vetted source images rather than shipping them (see `skill-structure.md`).

## Co-brand / partner considerations (if the brand ever pairs with a partner)

If the brand will produce co-brand decks, capture the co-brand discipline now, because it is pure brand-system policy:

- The house brand stays dominant; the partner color is a *restrained secondary accent*, never co-equal, never on the house-owned elements (dividers/closing/footer).
- Note the **colliding-color** case: if a partner's primary is within ~one step of the house primary, do not use the partner's literal color — substitute a distinct accent hue (prestige) *or* a monochrome motif (energy), chosen by what the partner's equity actually is. **Why:** otherwise the deck loses the house signature and "house stays dominant" becomes unprovable.
- **Split the chart palette by mode.** Ship a partner-free default `chartPalette` (house + neutrals only) that *every* deck imports, plus an opt-in `chartPaletteCobrand` that appends the partner accent for co-brand decks only. **Why:** a single palette that bakes in the partner color silently leaks it into solo decks' charts — a token-leak the per-deck rubric misses because it reviews one deck in isolation. The same scoping discipline applies to any partner/dark token (define it *and* scope it out of solo decks).

## Output check

`brand-system.md` is done when a builder who has never seen the import could reproduce an on-brand slide from it alone: exact hex with roles, the type system with roles + a clean scale, the 1–2 background rule, the motif inventory, and the imagery cadence — with **no native-resolution decimals anywhere**.

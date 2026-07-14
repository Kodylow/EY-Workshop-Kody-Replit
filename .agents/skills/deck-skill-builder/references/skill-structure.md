# Phase 2 — Structure the skill as a brand layer

Goal: lay out the new `<brand>-deck/` skill so it is **self-contained**, **discoverable**, and unmistakably a **layer on top of the `slides` skill**.

## Target file/folder layout

```
.agents/skills/<brand>-deck/
├── SKILL.md                       # brand layer overview; defers mechanics to `slides`
├── fonts/                         # bundled .otf/.woff cuts (self-contained)
├── components/                    # the token + chrome layer (copied into each deck)
│   ├── theme.ts                   # tokens + chartPalette (+ chartPaletteCobrand if co-brand) — single source of truth
│   └── <Chrome>.tsx               # recurring brand chrome (footer, connector, label tab, …)
└── references/
    ├── brand-system.md            # Phase 1 output
    ├── setup.md                   # how to apply the layer to a fresh scaffold (Phase 3)
    ├── archetypes.md              # layout library + slide-type → archetype map (Phase 4)
    ├── motifs.md                  # signature-motif snippets (Phase 4)
    ├── deck-evaluations.md        # running scorecard (Phase 5)
    ├── consistency-checklist.md   # cross-deck drift checklist (Phase 5)
    └── reference-shots/           # OPTIONAL: a few low-res import screenshots as a durable eval benchmark
```

The import/comparator artifacts are **transient build inputs** — they get deleted. The shipped skill must not point back at their paths. The text spec (`brand-system.md` + archetypes) is the benchmark; if you also want a *visual* benchmark in the eval, bundle a handful of low-res screenshots into `references/reference-shots/` (QA provenance, not reusable deck photography — see the no-photography rule below, which they do not violate).

`SKILL.md` stays well under 500 lines — it is an overview + index; the detail lives in `references/` (progressive disclosure).

## The layer rule — point, never restate

The deck-skill changes **what slides look like**, not **how slides work**. Its `SKILL.md` must, near the top, **defer to the `slides` skill** for every mechanic and never contradict it:

- The slide-component conventions: root `w-screen h-screen overflow-hidden relative`, `vw`/`vh` sizing, **static hand-written JSX**, **default export** per slide.
- The `slides-manifest.json` contract (components first, manifest last; re-read before editing).
- The `/allslides` + `.slide` export contract and the untouchable `App.tsx` effects.
- Validation (`validate-slides`) and the `slides` visual-QA loop.
- Asset-path rules (`import.meta.env.BASE_URL` for `public/`, `@assets/...` for uploads).

**Why:** the `slides` skill owns that contract. If the brand skill restates it, the two copies drift and eventually contradict — and a contradicted export contract fails *silently* (`/allslides` times out, exports break) even when the preview looks fine.

## What to ship self-contained — and what NOT to

**Ship (bundle inside the skill):**

- **Fonts** — the actual font files, so the skill needs no network fetch and no reach-back into the import. **Why:** a deck-skill that depends on the import for fonts isn't self-contained; and Google-Fonts/CDN fonts often aren't the brand's real cuts.
- **The component + token layer** (`components/`):
  - `theme.ts` — `color` + `font` tokens and a `chartPalette`: the single source of truth for hex/font stacks where Tailwind can't reach (SVG fills, chart series, prop-driven inline styles). If the brand has a co-brand mode, keep `chartPalette` partner-free and add a separate `chartPaletteCobrand` so the partner accent can't leak into solo decks (see `extract-brand-system.md`).
  - **Brand chrome components** — the recurring, *non-editable* furniture (footer lockup, connector arrow, section-label tab, etc.) as small prop-driven components. **Why a component layer at all:** it stops every slide re-pasting the same chrome, and it's the fast path that (with the archetype map) makes the build deterministic instead of improvised.

**Do NOT ship:**

- **Photography.** Point decks at vetted source images already in the repo, or the `media-generation` skill, with a rule to *vary* the hero/cover per deck. **Why:** photos are per-deck and heavy, and bundling a default photo is exactly how every deck ends up with the *same* cover (a cross-deck drift the per-deck rubric misses — see `validation-and-evals.md`).

## The critical guardrail: components vs. static JSX

The `slides` skill forbids `.map()`, loops, and dynamic generation inside slide components — every visible element must be a unique static JSX line so the visual editor can map it. The **imported reference deck is exempt** (it's a machine PPTX import); **decks built from your skill are not.**

So write the new `SKILL.md` to say, explicitly:

- **Use the `components/` layer freely for non-editable brand chrome** (footer, connectors, label tabs, tokens) — that's decoration/structure, not the slide's editable message.
- **Write all editable content — headlines, body, stat numbers, every table cell, every list item — as static inline JSX.** Do not wrap editable text in data-driven wrappers and do not `.map()` over rows/items, **even though the import does.**

**Why call it out twice (here and in archetypes):** copying the import's `.map()` patterns is the single most tempting mistake, because the import is right there and "already works." It works *only* because it's exempt.

## Output check

The structure is right when: `SKILL.md` opens by deferring mechanics to `slides`; `fonts/` and `components/` make the skill runnable without the import; there is no bundled photography; and the static-JSX-vs-chrome guardrail is stated in `SKILL.md` (not just implied by the archetypes).

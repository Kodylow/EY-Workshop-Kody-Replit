---
name: deck-skill-builder
description: Turn a verified imported deck into a reusable brand deck-skill (a brand + layout layer on `slides`). For "turn this deck into a skill." REQUIRES an existing verified imported deck; if none, don't use — import and verify first.
---

# Deck-Skill Builder (meta-skill)

This skill builds **other skills**: the repeatable playbook for turning **one verified imported deck** into a self-contained, **brand-agnostic** *deck-skill* — a reusable brand + layout layer any future agent can follow to author new on-brand decks deterministically. Follow the phases below instead of rediscovering the traps.

> **Your own worked example:** this skill is the brand-agnostic recipe; it ships with no bundled case study. On your **first run**, build a deck-skill straight from these references — that built `<brand>-deck/` becomes your concrete comparator. On every run after, keep your most recent `<brand>-deck/` open beside this recipe: read this skill for *why/how*, and crib the *shape* of each output file (`brand-system.md`, `setup.md`, `archetypes.md`, …) from that built skill.

## Hard precondition — only run if a verified imported deck exists

**This skill only runs when there is already a verified imported deck to build off of.** It does not invent a brand from a prompt; it *captures* a known-good, rendered deck. Before doing anything else, confirm that input exists:

1. There is an imported **slides** artifact in the workspace (a deck created by the `slides` skill's PPTX import — check `listArtifacts()` for a `kind: slides` import artifact, or look for one under `artifacts/`).
2. Its visual accuracy has been **fidelity-checked** against the source PPTX (the import is trusted, not raw/unreviewed).

If **either** is false, **stop — do not use this skill.** Tell the user the missing precondition and that the next step is a `slides`-skill task (import the PPTX, then verify fidelity). Only return here once an imported, verified deck exists. **Why:** every phase below reads canonical values *out of the rendered import*; with no verified import there is nothing to extract, and you would be guessing a brand system rather than capturing one.

## When to use this skill

Once the precondition holds, use it when the user asks to "build/make a skill for a deck template," "make a brand deck-skill," "replicate for `<brand>` what an existing deck-skill does," or to hand another agent a deterministic way to build on-brand decks.

## The one rule everything hangs on: a deck-skill is a LAYER

A deck-skill is a **brand + layout layer on top of the `slides` skill**. It supplies *what the slides look like* (palette, type, archetypes, motifs, chrome) — never *how slides work*.

- **Defer all slide mechanics to the `slides` skill** (`.local/skills/slides/SKILL.md`) and never contradict it: the slide-component conventions (`w-screen h-screen overflow-hidden relative`, `vw`/`vh`, **static hand-written JSX**, **default export**), the `slides-manifest.json` contract, the `/allslides` + `.slide` export contract and untouchable `App.tsx` effects, validation (`validate-slides`), and the visual-QA loop. **Why:** the `slides` skill owns that contract; duplicating it in a brand skill guarantees the two drift and start contradicting each other, and a contradicted contract breaks exports silently.
- **Scaffold every new deck clean via the `artifacts` skill — never fork the imported reference deck.** The import stays a read-only visual reference. **Why:** the import is machine-converted PPTX (see below); forking it drags its converted-source quirks and exempt patterns into every new deck.
- **The import (and any comparator deck) is a transient BUILD-TIME input, not a runtime dependency of the skill you ship.** The produced `<brand>-deck/` must stand on its own after those artifacts are deleted: capture everything as canonical values in `brand-system.md`, and leave **no path reference** to `artifacts/<import>` anywhere in the shipped skill (not in prose, not in the eval rubric). If you want a durable *visual* benchmark for the eval, bundle a few low-res reference screenshots **into the skill** (`references/reference-shots/`) — that is QA provenance, not reusable deck photography, so it does not violate the no-photography rule. **Why:** import/comparator artifacts get cleaned up; a skill that points back at them dangles, and its eval rubric silently loses the benchmark it told future builders to use.

## Phases — verified import → shipped deck-skill

Work top to bottom. Each phase states its durable rules (each with a one-line **why** so you can judge edge cases) and points to its reference file. Read the reference file for that phase before doing the phase.

### Phase 0 — Set up the new skill

- Pick the new skill's name (`<brand>-deck`, lowercase-hyphen) and create `.agents/skills/<brand>-deck/`. **Why a sibling, not inside this skill:** deck-skills are independent, discoverable skills; this meta-skill only *builds* them.
- **Treat the import as a special citizen.** The imported deck's components are allowed to use `.map()`, data-driven wrappers, and native-resolution coordinates **because the `slides` skill exempts machine-PPTX imports from the static-JSX rule.** Your hand-authored skill is **not** exempt. **Why:** the workspace visual editor needs every editable element to map to a unique static JSX line; the import gets a pass, the decks built from your skill do not. Never copy import code verbatim into an archetype.

### Phase 1 — Extract the brand system from the verified import

Pull the canonical brand system out of the *rendered* deck: palette (exact hex), type system (families/weights/italics), spacing + type scale, backgrounds, and signature motifs. Write it into `<brand>-deck/references/brand-system.md`.

- **Match the rendered deck, not its converted source code.** Read colors/sizes from how the deck *looks*, then re-author them as clean canonical values. **Why:** a PPTX import is machine-converted from a native resolution (e.g. 1280×720), so its source is full of meaningless decimals (`69.62vw`, `93.636vh`) and synthesized styling that you must not enshrine as "the brand."
- **Re-author coordinates clean — never reproduce native-resolution `vw`/`vh` decimals.** Pick round numbers (`6vw`, `33vh`, `8vw`). **Why:** the decimals carry zero design intent and propagate noise into every future deck.
- Full method → **`references/extract-brand-system.md`**.

### Phase 2 — Structure the skill as a brand layer

Decide the file/folder layout and what ships. Target: `SKILL.md` + `references/` + a `components/` token+chrome layer + a bundled `fonts/` directory.

- **Ship self-contained what is reusable chrome — fonts and the component/token layer.** **Why:** a deck-skill must work without reaching back into the import; fonts and brand components are identical across decks, so bundle them once.
- **Do NOT ship photography.** Point decks at vetted source images / the `media-generation` skill instead. **Why:** photos are per-deck, heavy, and shipping them invites every deck to reuse the same cover (cross-deck drift).
- **Keep editable content static JSX in the decks your skill produces** (the Phase 0 exemption is for the import only). **Why:** same visual-editor constraint — your archetypes must be hand-authored, element-by-element.
- Full layout + ship/don't-ship list → **`references/skill-structure.md`**.

### Phase 3 — Font + asset correctness (the silent-failure phase)

Get fonts and assets to survive a **non-root base path**, and ship a ready-to-paste `@font-face` block.

- **Under a non-root base path, only relative `./assets/...` urls survive; root-relative `/fonts/...` 404s silently to system sans.** Bundle fonts under `src/assets/` and reference them with relative `url()`. **Why:** Vite does not rebase absolute CSS urls under a non-root base — and the failure is *silent* (the deck just renders in the wrong font).
- **Verify every documented font weight exists as a real shipped file; map missing weights to the nearest real cut.** **Why:** declaring a `@font-face` weight with no matching file makes the browser synthesize faux-bold/faux-italic, which looks off-brand on exactly the big display numerals where it shows most.
- **Ship the `@font-face` block ready-to-paste, not hand-authored per deck.** **Why:** hand-authoring per deck reintroduces the root-relative-url and missing-weight traps every single time.
- Full traps + checklist → **`references/fonts-and-assets.md`**.

### Phase 4 — Archetype library + slide-type → archetype map

Re-author the imported layouts as clean, **static-JSX, default-export** archetypes that use theme tokens, then build the decision map that stops the builder improvising.

- **Build a slide-type → archetype map** (a table: slide *purpose* → archetype → when/when-not), with **disambiguation notes for confusable pairs.** **Why:** without it the builder scans the whole library and improvises, which is exactly where layout drift creeps in; the map makes archetype choice deterministic.
- **Re-author, don't copy.** Archetypes are clean static JSX with tokens — the import's `.map()`/data-driven/decimal-coordinate code never goes into one. **Why:** the static-JSX guardrail (Phase 0) + clean-coordinates rule (Phase 1).
- **Charts: set `animation:false` so the static export captures the final frame.** Verify via an *export* screenshot, not the live preview. **Why:** an animated chart exports a half-drawn frame on `/allslides` even though the live preview looks perfect.
- Full method + map shape → **`references/archetypes-and-map.md`**.

### Phase 5 — Validation + the compounding eval loop

Make the skill *compound*: every deck built from it should make it better.

- **Validate through the `slides` skill's own loop, not a parallel one** (`validate-slides`, the `slides` visual-QA loop). **Why:** a second validation path will contradict the contract the `slides` skill owns.
- **Run the build-blind test:** build a deck using *only* the skill's text (no memory of this session). **Why:** anything you had to "just know" is under-specification — if you can't build from the skill alone, no future agent can.
- **Score each deck on a fixed per-deck rubric AND run a cross-deck consistency checklist.** **Why:** per-deck QA reviews one deck in isolation and structurally cannot catch cross-deck drift (identical covers, a partner-only token leaking onto a solo deck, a signature motif never used in any deck).
- **Patch the skill for any rubric item < 9** (a concrete edit to the references, not a note). **Why:** that is the mechanism by which hard-won lessons get encoded once instead of rediscovered every deck.
- Full loop + rubric/checklist shape → **`references/validation-and-evals.md`**.

### Phase 6 — Cross-link + sanity pass (ship)

- Confirm `SKILL.md`'s `description` triggers on the right phrases and every `references/...` pointer resolves.
- Confirm nothing in the new skill contradicts the `slides` or `artifacts` skills — where they overlap, the new skill must *point*, not restate.
- **Grep the produced skill for path references to the import/comparator artifacts** (`rg -n "artifacts/|imported-deck|<comparator>" .agents/skills/<brand>-deck/`) — there must be **none**. Any remaining hit is a dangling reference to a transient build input; reword it to depend on the skill's own `brand-system.md` (or bundled `reference-shots/`) instead. Conceptual phrases like "a machine-converted PPTX import" are fine; an *artifact path* is not.
- Confirm `SKILL.md` stays well under 500 lines (progressive disclosure: detail lives in `references/`).

## Durable lessons (quick index)

Every rule above, in one place — each is a rule + why, encoded so a future agent doesn't re-learn it:

1. A deck-skill is a **layer** on the `slides` skill — point, never restate the mechanics contract.
2. The **import is a special citizen** — exempt from static-JSX; your archetypes are not; never copy import code into an archetype.
3. Match the **rendered** deck, not its converted source; **re-author coordinates clean** (no native-resolution decimals).
4. **Relative `./assets/...` urls only** under a non-root base; root-relative silently falls back to system fonts.
5. **Verify every font weight file exists**; map missing weights to the nearest cut to avoid faux-bold.
6. **Ship self-contained** fonts + component/token layer; **don't ship photography**.
7. **Slide-type → archetype map** + a **component/token layer** make the build fast and drift-resistant.
8. **`animation:false`** on charts and **`crossOrigin="anonymous"`** on every `<img>` so the static canvas export captures them; both fail *silently* (live preview fine, export blank/half-drawn) — verify with an export screenshot.
9. **Validate through the `slides` loop**, not a parallel one.
10. **Build-blind test** surfaces under-specification; **per-deck rubric + cross-deck checklist** catch different failures; **patch on any item < 9** so the skill compounds.
11. **The import/comparator are transient build inputs, not runtime deps** — the shipped skill must carry no path reference to them; capture canonically in `brand-system.md`, and bundle a few `reference-shots/` if you want a durable visual benchmark for the eval.
12. **Defer typography to the `slides` readability contract — add NO brand exception** (`2–2.5vw` body, `1.5vw` hard floor); the only sub-floor element is fixed page-furniture chrome, framed as chrome not content.
13. **Split the chart palette for co-brand** — a partner-free default `chartPalette` + an opt-in `chartPaletteCobrand` — so the partner color can't silently leak into solo decks' charts; scope every partner/dark token *out* of solo decks the same way.

## Reference index

- `references/extract-brand-system.md` — Phase 1: pulling palette/type/spacing/backgrounds/motifs out of the *verified* import and re-authoring clean.
- `references/skill-structure.md` — Phase 2: target folder layout, the component/token + bundled-fonts layers, ship vs. don't-ship, the layer-on-`slides` rule.
- `references/fonts-and-assets.md` — Phase 3: the non-root-base-path font/asset traps and the ready-to-paste `@font-face` discipline.
- `references/archetypes-and-map.md` — Phase 4: re-authoring layouts as clean static-JSX archetypes and building the slide-type → archetype decision map.
- `references/validation-and-evals.md` — Phase 5: validating through the `slides` loop, the build-blind test, the per-deck rubric + cross-deck checklist, and the patch-on-<9 compounding loop.

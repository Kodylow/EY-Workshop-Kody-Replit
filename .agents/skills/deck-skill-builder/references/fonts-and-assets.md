# Phase 3 — Font + asset correctness (the silent-failure phase)

This phase is about traps that **fail silently** — the deck still renders, just in the wrong font or with a missing image, and nothing errors. Bake the fixes into the skill's `setup.md` so no future deck has to rediscover them.

## Trap 1 — the non-root base path eats absolute URLs

The repo's first slides artifact usually owns the root base path `/`, so **every additional deck is served under a non-root base** (e.g. `/<slug>/`). Under that base:

- **Vite does NOT rebase absolute `url("/fonts/...")` references in CSS.** A root-relative font url 404s, and the browser **silently falls back to system sans** — the deck just looks subtly (or not so subtly) off-brand, with no error anywhere.
- **The fix: bundle fonts under `src/assets/` and reference them with *relative* `url("./assets/fonts/...")`.** Vite hashes and rebases relative assets correctly under any base path.

So in the skill's `setup.md`:

- Copy the bundled fonts into the deck's **`src/assets/fonts/`** (not `public/fonts/`).
- Use **relative** `url("./assets/fonts/…")` in every `@font-face`. **Never** root-relative `url("/fonts/…")`.
- Add a guard note: *"if you ever paste a `@font-face` block from elsewhere, find/replace `url("/fonts/` → `url("./assets/fonts/` before using it."*

**Why this matters more than it looks:** it's the highest-frequency silent failure in this whole process — the deck builds, the preview loads, and the brand font just isn't there.

(The same base-path discipline applies to images: `public/` images via `import.meta.env.BASE_URL`, user uploads via `@assets/...` imports — that's the `slides` skill's rule; point to it, don't restate it.)

## Trap 2 — declared weights with no file synthesize faux styles

A brand's documented type system often lists more weights than the foundry files you actually have. If you write a `@font-face` for a weight whose file doesn't exist, the browser **synthesizes** faux-bold / faux-italic — which is most visible on exactly the big display numerals where it's ugliest.

So:

- **Verify every documented font weight exists as a real shipped file** before declaring it. List the cuts you actually bundled.
- **Map missing weights to the nearest real cut**, explicitly, in the `@font-face` block — and comment *why*. Example pattern: if no dedicated Bold cut of the statement family ships, point `font-weight: 700` at the **SemiBold** file so stat numerals don't synthesize faux-bold.
- **Map don't-synthesize.** If the brand wants a "Light" of a family that only has a Thin, map Light → Thin deliberately rather than letting the browser fake it.

**Why:** faux-bold/faux-italic is a silent quality regression — it passes "the font loaded" but fails "the font is right."

## Trap 3 — hand-authoring the `@font-face` block per deck

Re-typing the `@font-face` block for each new deck reintroduces both traps above every single time (someone pastes a root-relative url, someone declares a weight with no file).

- **Ship a ready-to-paste `@font-face` block** in the skill's `setup.md`, already using relative `./assets/fonts/…` urls and already mapping missing weights to real files. The builder copies it; they don't author it.
- Pair it with the **token setup**: the `:root` CSS variables, the `@theme inline` mapping that turns them into Tailwind utilities, and a note on any font-weight gotcha (e.g. "the body family is only registered at 300, so for a bold body weight switch to the display family rather than applying `font-bold`").
- Include the **cleanup step**: remove the scaffold's placeholder font `<link>` (Inter/Google-Fonts) and placeholder palette so the brand layer fully replaces the scaffold defaults.

**Why:** the block is the reusable artifact that makes Phase 3 a copy-paste, not a re-derivation — which is the whole point of a deck-skill.

## Output check

Phase 3 is right when `setup.md` lets a builder apply fonts + tokens by copying (fonts to `src/assets/fonts/`, paste the `@font-face` block, paste the tokens, delete the scaffold placeholders) with **zero** root-relative urls, **zero** declared-but-missing weights, and a verify step confirming the scaffold's placeholder font/palette are gone.

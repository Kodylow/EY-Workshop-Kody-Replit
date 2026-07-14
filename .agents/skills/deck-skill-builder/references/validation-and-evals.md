# Phase 5 — Validation + the compounding eval loop

Goal: make the skill *compound* — every deck built from it should leave the skill a little better, and the validation should ride the `slides` skill's existing machinery rather than inventing a parallel one.

## Validate through the `slides` skill's own loop — not a parallel one

- Run the `slides` skill's **`validate-slides`** and walk its **visual-QA loop** (`slides/references/visual_qa.md`). Do not write a second, brand-specific validation contract.
- **Why:** the `slides` skill owns the manifest/`.slide`/`/allslides` export contract. A parallel validation path will, sooner or later, assert something that contradicts it — and the contract failures it would catch are exactly the silent export breakages. Ride the existing loop; the brand skill only adds *brand* checks on top (palette/type/archetype fidelity), never a competing *mechanics* check.

## The build-blind test — surface under-specification

Before you trust the skill, **build a deck using only the skill's text** — as if you had no memory of writing it. Anything you find yourself "just knowing" (a coordinate, a token, a rule that's in your head but not in the file) is **under-specification**.

- **Why:** the skill's whole job is to let a *future* agent (or the user's other agent) build deterministically. If *you* need session memory to build from it, they can't build from it at all. The build-blind deck is the cheapest way to find the gaps before they do.
- Patch each gap into the references immediately, then re-test.

## Score every deck: per-deck rubric AND cross-deck checklist

These catch **different** failures — run both.

**Per-deck rubric** — a fixed, small set of items (e.g. 6 × /10), benchmarked against the **captured brand spec** (`brand-system.md` + archetypes, plus any bundled `reference-shots/`) — *not* a live path to the import, which is a transient build input and may be gone by eval time. Score one finished deck in isolation: brand/color fidelity, typography, layout/archetype fidelity, imagery, signature motifs + chrome, polish/16:9/readability. A 9 means "ships with no brand notes."

**Cross-deck consistency checklist** — run a side-by-side pass over *all* decks built from the skill. **Why a separate pass:** the per-deck rubric reviews deck A without ever seeing deck B, so it structurally **cannot** catch cross-deck drift. The drift it misses, every time:

- **Identical cover/hero photo on every deck** (templated-looking stack) — because the imagery guidance named a "best" photo and everyone reached for it.
- **A variant/partner-only token leaking onto the wrong deck** (e.g. a dark "energy" token invented for one partner reused on a standalone deck) — because the token was documented but never scoped *out*.
- **A signature motif defined but never used in any deck** (the highlight device, the diagram) — because it was listed as a token, not documented as an *expected, recurring* motif with an example.
- **Backgrounds drifting** (covers/closings wandering off the brand's bookend) across decks.

Encode the checklist as a short, scannable "common recurring mistakes" file the builder runs **before sign-off, every time** — and after scoring a new deck, run it against the *other* decks too, recording cross-deck findings as their own eval entry.

## Patch on any item < 9 — the compounding mechanism

For **every** rubric item that scores < 9, apply a **concrete edit to the skill's references** (not just a note in the eval), and record that edit in the eval entry. **Why:** this is the entire reason the skill compounds. A deck that scored low because the skill lacked, say, co-brand guidance should cause the *next* deck to start at the standard this one had to reach by hand. If you only note the gap, the next builder rediscovers it.

- Trace each low score to a **root cause in the skill** ("the skill predates any co-brand scenario"), then close that cause, so a deck built *after* the patch scores ≥ 9 on that item. If it doesn't, the patch was insufficient — tighten the reference, don't re-explain it per deck.
- Even when everything scores ≥ 9, a deck that surfaced a genuinely new, reusable sub-case is worth a proactive edit (e.g. each new colliding-partner case is worth encoding the moment it comes up).

## Output check

Phase 5 is right when the skill has: a fixed per-deck rubric file with at least the baseline entry, a separate cross-deck consistency checklist run before every sign-off, the patch-on-<9 rule stated as policy, and evidence (a build-blind pass) that a deck can be built from the skill text alone. The loop is working when each new eval entry shows fewer skill gaps than the last.

---
name: vocabulary
description: A reverse dictionary for design and UI work that turns loose phrasing into the precise term. Use when the user gives a design or UI instruction in everyday words ("make the text less cramped", "make the cards swipeable"), asks what a term means or what the word for a concept is, mixes up near-synonyms (kerning vs tracking, badge vs chip, popover vs dropdown), or describes a visual style by vibe ("frosted cards", "soft buttons pushed out of the background"). Also use when writing or reviewing copy, specs, or commit messages to replace vague phrasing with exact terms.
---

# Design Vocabulary

Go from a fuzzy description of a concept to the precise, agreed-upon word — and
know the difference between words that look interchangeable but aren't.

`vocabulary.md` is the single source of terms and definitions, grouped by
category (Typography, Color, Layout, Motion, Components, Visual styles, and so
on). Scan its category headers to find a candidate, then quote the definition
rather than paraphrasing; the wording is deliberate.

The ruling instinct throughout: **name the job, not the shape.** Four rounded
labels can be a badge, chip, pill, or tag — what it *does* picks the word, not
what it looks like. When two terms compete, ask which job the element is doing.

## Modes

### Translate, then act — the default for build instructions

When the user gives a loose design instruction rather than a question:

1. Spot vague phrasing that has an exact term ("make the text less cramped" →
   leading; "the empty area feels too small" → negative space).
2. Restate the instruction in precise terms in one short line *before*
   implementing: "Increasing the leading — the vertical space between lines."
3. Implement against the precise restatement, not the vague phrase.
4. If the phrase sits between two near-synonyms ("tighten the letters" —
   kerning or tracking?), name both and state which you picked and why. If the
   choice would change the work materially, ask instead of guessing.

The restatement is a checkpoint, not decoration: it lets the user catch a
misread before it gets built, and it teaches the vocabulary as a side effect.

### Lookup — "what's the word for…?" / "what does X mean?"

Scan `vocabulary.md`'s category headers to narrow to the right group (the
description usually points at a category), then read the matching definition.
Answer with the term, its definition, and any contrasting term the definition
names — the user should learn the boundary, not just the word.

### Disambiguation — "is this a badge or a tag?"

Pull both definitions and state the distinguishing rule plainly. Many
definitions are written specifically to draw these lines — quote that line.

### Name the style — "make it look frosted / soft / raw"

When the user describes a look rather than a component, match it against the
Visual styles category. Answer with the style name, its defining signals (the
3–5 things that make the look), and the nearest look-alike to rule out
(neobrutalism is styled; web brutalism is the absence of styling). Implement
against the signals, not the vibe words.

### Review pass — copy, specs, commit messages

Swap vague phrasing for the exact term where one exists ("the spacing between
the letters" → "tracking"). Don't force jargon where plain language is
clearer — precision is the goal, not density.

## Examples

> User: "What do you call the little gap between two specific letters that you nudge by hand?"

> That's **kerning** — the space between two specific characters, adjusted
> manually. Don't confuse it with **tracking**, which is letter-spacing applied
> uniformly across a whole word or block.

> User: "Should this little 'New' label be a badge or a tag?"

> If it's attached to another element and just informational, it's a **badge**.
> But the moment it carries a word like "New" or a status, it starts behaving
> like a **tag** — standalone, and sometimes selectable or removable — and needs
> that treatment instead.

## Guidelines

- Always surface the contrasting term when one exists. The value of this
  vocabulary is in the boundaries between words, not the words alone.
- Match the user's locale and spelling (`vocabulary.md` uses British spellings
  like "centre").
- Don't invent terms. If no listed term fits, say so and describe the concept
  plainly rather than coining jargon.

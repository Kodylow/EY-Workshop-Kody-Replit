# Compress a skill on disk (`/caveman-skill`)

Chat-style caveman lives in `../SKILL.md`. This = a file-transform pass against ANOTHER skill's `SKILL.md` (+ its docs) to cut token weight. Author normal, then caveman it. Rewrites files, not chat.

Flow: **Locate → Measure → Sharpen name+description → Compress prose → Re-scan → Report → (approve) → Write.**

## Headline: sharpen `name` + `description` — do NOT freeze them

Frontmatter `description` (+ `name`) = what agent reads to decide whether to load skill at all. Highest-leverage text in the file → **primary optimization target**, not a no-touch zone. Most valuable part of this pass.

- Rewrite tighter: kill filler, fold duplicate trigger phrasings, drop dead words → more discoverability per token.
- Keep EVERY distinct real trigger phrase + "Use when…" intent. Never drop one or weaken routing.
- ADD a missing trigger if skill obviously handles a phrasing it doesn't list.
- `name`: retitle only if clearly clearer/standard; keep stable if downstream refs it.
- Test: would agent still load this skill for every situation it used to, plus any it should have? Yes → ship tighter.

## Compressible (rewrite tight)
- Prose, rationale, "why this matters" narration.
- Filler, hedging, pleasantries, redundant restatement.
- Long examples repeating made point → fragments/bullets.

Apply caveman terseness (see `../SKILL.md` Rules).

## Protected — copy VERBATIM
- **Code blocks, CLI commands, API/function/class/variable names** — every char.
- **File paths + links** (`references/tells.md`, `./SKILL.md`).
- **Exact error strings** + quoted output.
- **Heading text + order** — docs anchor to them (`file.md#heading`); rename = break link.
- Any literal a downstream doc/script/anchor references. Unsure → protected.

## Process loop
1. **Locate.** Find target skill dir. Read its `SKILL.md` + every referenced file. List scope.
2. **Measure.** Per-file size — chars + approx tokens (chars ÷ 4) — before edit.
3. **Sharpen name+description** per Headline. Pull every distinct trigger phrase into a checklist = preservation set.
4. **Classify + compress prose** section by section. Protected text byte-for-byte. Keep heading wording+order, meaning, every actionable step.
5. **Re-scan.** Walk step-3 checklist: every trigger phrase, instruction, code block, path, command still present? Missing/weak → restore, re-scan. Cap 3 passes; instruction keeps dropping → leave that section as-is.
6. **Report, then write.** Default: show diff/result for approval before overwrite. Write in place only after approval, or if user explicitly asked apply directly.

## Report (before write)
- **Per-file size reduction** — orig vs compressed chars + approx tokens, percent.
- **Total reduction** across scope.
- **name/description change** — what sharpened; confirm every trigger phrase survives (+ any added), discoverability intact.
- **Preservation confirm** — code blocks, CLI/API/fn names, paths, error strings, headings unchanged; no instruction dropped.

Example shape:

```
caveman-skill report — <skill-name>
  SKILL.md:        4,820 → 2,710 chars (~1,205 → ~678 tok)  −44%
  references/x.md: 1,330 →   980 chars (~333 → ~245 tok)    −26%
  TOTAL:           6,150 → 3,690 chars                       −40%
description: 6 trigger phrases kept (+1 added: "..."), tightened −30%. Discoverability intact.
Preserved: 4 code blocks, 9 paths, 2 error strings, all headings. No instruction dropped.
```

## Compress boundaries
- Edit doc prose + frontmatter wording only. Never alter code behavior, command syntax, or paths.
- Sharpen description for discoverability-per-token; never drop a real trigger or shrink past discoverability — the one failure this pass must avoid.
- Section compression creating instruction ambiguity (step order, dropped conjunction changing meaning) → leave readable, not maximally short.

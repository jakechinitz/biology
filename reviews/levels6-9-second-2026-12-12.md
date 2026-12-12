# Second review, Levels 6-9 — 12 December 2026

A second pass over Levels 6-9 (75 topics), after each level had already been reviewed once. Asked for directly, on
the premise that a first review can miss things and that a fix can introduce its own error.

This pass was run differently from the first ones. The first reviews read one level each, end to end, by hand. That
is the right way to catch a wrong claim, but it cannot catch two kinds of defect: anything that depends on what the
code *renders* rather than what the source says, and anything that only shows up when two levels are compared. So
this pass led with mechanical checks across all 195 topics, then spent the remaining effort on the class of claim
that had already proved weakest.

**Totals: 6 errors, 3 misleading, 2 nits. No cross-level inconsistencies.**

## Errors

### 1-5. What reached the page did not match what the code meant (5 instances, all levels)

`fmt()` returns LaTeX — `6.05 \times 10^{7}` — for any value at or past 1e5 or below 1e-3. Inside a `$…$` span that
is correct; outside one, the backslashes print. `num()` is the same function with its own `$…$` added, so it closes
a span early if used inside one. Separately, interpolating raw JavaScript arithmetic prints the float as it is.

Neither fault is visible in the source. Both are obvious on the page. Three different writers hit them, each caught
some of their own, and five survived into `main`:

| File | What printed |
|---|---|
| `level7/nerve-nets.ts` worked step 3 | `Ratio: 1.25 \times 10^{5} / 0.11` |
| `level8/pcr-cloning.ts` worked step 4 | `Total: 6.05 \times 10^{7} g` |
| `level6/aging.ts` `senolytic-lifespan` | `8 × 1.3599999999999999 = 10.9 months` |
| `level8/perturb-seq.ts` `knockdown-remaining` | `400 × (1 - 0.9159999999999999)` |
| `level5/intracellular-transport.ts` `mean-residence` | `k = 0.027999999999999997` |

All five fixed. The last is outside this review's levels; it is one line and a learner would hit it, so it was fixed
too.

**The class is now guarded.** `src/course/render-safety.test.ts` reimplements the markdown parser's own
delimiter-matching (a backslash escapes the next character), strips the maths, and fails on LaTeX commands left
outside it, an unclosed `$`, an unrounded float, or `NaN`/`undefined`. It runs over every body block, worked example
and source, and over every generator at 120 seeds — `fmt` switches to LaTeX by magnitude, so a generator can be
clean at one seed and broken at another. It passes on all 195 topics and runs in 9 seconds.

### 6. `l8-small-molecules`: sotorasib's responder count contradicted its own percentage

The topic said **36%** of patients responded **"(37 of 124)"**. 37 of 124 is 30%. The two numbers were in the same
sentence.

The FDA approval notice gives the rate and not a count: ORR **36% (95% CI 28%, 45%)** in 124 patients, which is
about 45 responders. A review of the trial gives 36.3% (95% CI 27.9-45.4). The cited Wikipedia page gives only the
percentage, so the count had been supplied rather than read.

Fixed in all three places (header constant, prose, source detail): the rate and its confidence interval, no invented
count, and a note that the FDA gives no count.

## Misleading

### `l9-fix`, `l9-modalities`: Hemgenix's 54% had no window on it

The topic reported a 54% reduction in annualised bleeding rate in 54 participants. That figure is correct but it is
the label's **months 7 to 18** primary-analysis window, and the trial has since run to five years: over months 7 to
60 the adjusted rate was **1.52 against 4.16**, a **63%** reduction, 95% CI 24 to 82; mean factor IX activity
**36.1 ± 15.7 IU/dL** at five years; factor IX consumption down 96%; **51 of 54** off prophylaxis (HOPE-B final
analysis, *N Engl J Med* 2026;394:463).

This mattered more than a missing citation. The passage's own closing line is that a gene therapy's "durability is
something you discover over years" — and the durability data existed and was not in it. Both the window and the
five-year analysis are now stated, with the wide confidence interval kept visible, and the NEJM final analysis added
as a source.

### `l9-fix`: fitusiran's dosing understated, and the interesting part left out

Given as "once monthly or less". The label starts at **50 mg every two months** subcutaneously, then sets dose and
interval from **antithrombin activity (target 15-35%)** measured with a cleared companion diagnostic. In a topic
whose argument is that modality determines dosing frequency, the actual interval is the point. Corrected, with the
mechanism named: it lowers antithrombin, a brake on clotting, which is why it works for haemophilia A as well.

### `l9-fix`: concizumab described as "in late-stage trials"

It was approved by the FDA on **20 December 2024** for haemophilia A or B with inhibitors, and has since been
expanded to patients without inhibitors. Two years stale.

Corrected — and it earns a place in the body rather than only the sources, because it sharpens the topic's own
point. Concizumab and fitusiran pursue the *same* strategy (release a brake on clotting rather than replace the
missing factor) and are dosed about sixty times apart: once daily for the antibody, every two months for the siRNA.
The ladder in that topic is now four attachment points rather than three.

## Nits

Two topics carried `confidence: 'settled'` while their own prose said otherwise. Changed to `mainstream`:

- `l6-cancer` — the cancer biology is settled; the bioelectric reading of it, which the topic carries, ends on "the
  same open question as in that topic".
- `l7-neural-codes` — the text says rate versus timing "is still argued over" and calls the rotation reading of
  motor cortex "now mainstream but still debated".

## What was checked and held

- **Every numeric solution states its own answer.** All numeric generators in Levels 6-9, 60 seeds each, with the
  solution's numbers parsed (including LaTeX scientific notation and `{,}` grouping) and compared to the stored
  answer at 1.5× tolerance. One flag, a false positive: `l8-base-prime-editing` `transitions-count` writes its
  answer as the word "eight". No disagreements.
- **No cross-level inconsistencies.** 103 entities appear in two or more levels alongside numbers. The ones carrying
  real figures were compared across every level that mentions them: PCSK9, CFTR, CD19, BCL11A, FcRn, AAV9, ASGPR,
  BCR-ABL, KRAS, MDM2, CAR-T, PROTAC, VERITAC-2, IC50. All agree, and the hand-offs are explicit in the prose
  ("Level 8 met PCSK9", "as with the KRAS G12C cysteine in Level 8"). ASGPR's 500,000 sites per hepatocyte and
  15-minute recycling are identical across four topics in two levels; IgG's 21-day half-life likewise.
- **The CAR-T product table is exactly right.** Seven FDA-approved products as of 2026, CD19 and BCMA only, with
  Aucatzyl at 2024 (approved 8 November 2024). One secondary source says 2025; the FDA's own list and the trial
  record say 2024, which is what the topic has.
- **FlyWire's two neuron counts are not an inconsistency.** 139,255 total and 134,181 participating in connections
  of at least 5 synapses, each used in the problem that needs it. Precise, not sloppy.
- **No stale forward-looking claims other than concizumab.** Every instance of "in trials", "not yet approved",
  "under review", "expected to", "as of 2026" in Levels 6-9 was pulled and checked; the rest are properly dated or
  correctly qualified.
- **Fast-moving facts spot-checked and correct:** fitusiran's approval date (28 March 2025), Hemgenix's $3.5 million
  and November 2022, Casgevy's 29 of 31 and $2.2 million, sotorasib's 960 mg and May 2021.

## Could not verify

- **Sotorasib's exact responder count.** The FDA notice, the label and the review all give the rate, not the count.
  45 is arithmetic, not a published figure, so the topic says "about 45" and leans on the rate and its interval.
- Hemgenix's five-year figures come from the NEJM abstract and two conference reports of the same analysis, which
  agree. The full text was not opened.
- Everything the first reviews listed as needing journal access still does: the per-target RFdiffusion rates and the
  AlphaFold 3 PoseBusters comparators (both figure-only), the TRAILBLAZER-ALZ 2 combined-population figures, and
  Frangoul's Table 1 column assignment.
- An image for `l9-case-alzheimers` is still wanted. An amyloid PET pair before and after treatment would show the
  drug doing exactly what it claims to the target while the clinical effect stays small. Every candidate found is a
  journal figure whose licence could not be checked from here.

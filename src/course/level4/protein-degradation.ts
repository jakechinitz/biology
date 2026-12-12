import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Measured protein half-lives used in problems (hours). Sources: BioNumbers BNID 106377 (NIH3T3 median 46 h);
 * Cell Biology by the Numbers, "How fast do RNAs and proteins degrade?" (non-dividing HeLa median 36 h; H1299 average
 * removal 0.1 per hour, about 7 h).
 */
const MAMMALIAN_HALF_LIVES = [
  { label: 'the median protein in mouse NIH3T3 fibroblasts', hours: 46 },
  { label: 'the median protein in non-dividing HeLa cells', hours: 36 },
  { label: 'an average protein in human H1299 cells', hours: 7 },
]

/** N-end rule half-lives in budding yeast, minutes (Wikipedia, "N-end rule"). */
const N_END = [
  { residue: 'arginine', minutes: 2 },
  { residue: 'leucine', minutes: 3 },
  { residue: 'glutamine', minutes: 10 },
  { residue: 'glutamate', minutes: 30 },
]

export const proteinDegradation: Topic = {
  id: 'l4-protein-degradation',
  level: 4,
  unit: 'fate',
  title: 'Destroying proteins on purpose',
  summary:
    'Ubiquitin tags, more than 600 E3 ligases that choose the targets, and a 2 MDa shredder: the cell sets protein lifetimes from minutes to years, and drugs can now hijack the system.',
  prereqs: ['l4-dynamics', 'l1-enzymes'],
  minutes: 20,
  why: `A protein's level is set by two taps: how fast it is made and how fast it is removed. Removal is the tap that
can be turned quickly, and cells use it to make decisions irreversible: the cell cycle advances by destroying its own
regulators. The same machinery is now a drug target, and a way to switch a single protein off in a living animal.`,
  body: [
    {
      kind: 'text',
      md: `From the topic on response times: a protein made at rate $\\beta$ and removed at rate $\\alpha$ per unit time
settles at $x^* = \\beta/\\alpha$, and it gets there with a half-time of $\\ln 2/\\alpha$. Removal has two parts,

$$\\alpha = \\alpha_{\\text{active}} + \\alpha_{\\text{dilution}}, \\qquad \\alpha_{\\text{dilution}} = \\frac{\\ln 2}{T_{\\text{div}}}$$

where $T_{\\text{div}}$ is the time between divisions. Dilution is not destruction: each division shares the molecules
between two daughters, so concentration halves unless synthesis keeps up. Raising $\\alpha_{\\text{active}}$ does two
things at once: it lowers the steady level and it makes the protein respond faster.`,
    },
    {
      kind: 'text',
      md: `**How long proteins last.** The range is enormous, which is the point:

| Case | Lifetime |
|---|---|
| *E. coli*, the 2-7% of proteins actively degraded | half-life about 1 h; the rest are only diluted |
| Human H1299 cells (a lung-cancer cell line), 100 tagged proteins | average removal 0.1 per hour (half-life about 7 h); fastest under 1 h |
| Non-dividing HeLa cells (a human cancer cell line grown in labs for decades), 4100 proteins | median half-life 36 h |
| Mouse NIH3T3 fibroblasts (a connective-tissue cell line), about 5000 proteins | median half-life 46 h |
| Non-dividing primary cells, taken straight from the body (immune B and NK cells, liver hepatocytes) | 10 h to more than 1000 h |
| Mouse histones; nuclear pore scaffold | about 200 days; more than a year |

In fast-growing bacteria most proteins outlive the cell cycle, so dilution sets their response time. In human cells
active degradation matters more, and a typical protein lasts a day or two, longer than a typical mRNA (about
10 hours, from Level 1).`,
    },
    {
      kind: 'text',
      md: `**The tag: ubiquitin.** Ubiquitin is a small protein, 76 amino acids and about 8.6 kDa (a dalton, Da, is about the mass of one hydrogen atom), nearly identical in yeast
and humans (96% of residues shared). The cell attaches it to a lysine (one of the 20 amino acids, whose side chain ends in a reactive amine group) on the
doomed protein in three enzymatic steps:

1. **E1** (two genes in humans) uses ATP to activate ubiquitin.
2. **E2** (about 35 in humans) takes the ubiquitin over.
3. **E3**, a *ubiquitin ligase*, binds both the E2 and the target and moves ubiquitin onto the target. The human
   genome encodes more than 600 E3s.

Repeating the cycle builds a chain. A chain of at least four ubiquitins linked through lysine 48 of each ubiquitin is
the classic signal for destruction. The fan-out (2 E1s, about 35 E2s, 600+ E3s) is the logic of the system:
specificity lives almost entirely in the E3s, which is why there are so many.`,
    },
    {
      kind: 'text',
      md: `**What the E3 recognises: degrons.** A *degron* is the feature of a protein that marks it for destruction:
a short sequence motif, an exposed hydrophobic patch on a misfolded protein, or a site that becomes recognisable only
after phosphorylation (a kinase enzyme attaching a phosphate group). The first rule found (Varshavsky and colleagues, 1986) was the **N-end rule**: in yeast the
identity of the first amino acid alone sets the half-life.

| N-terminal residue | Half-life in yeast |
|---|---|
| Met, Gly, Ala, Ser, Thr, Val, Pro | more than 20 h |
| Glu, Ile | about 30 min |
| Gln, Tyr | about 10 min |
| Leu, Phe, Asp, Lys | about 3 min |
| Arg | about 2 min |

One residue changes lifetime more than 600-fold. Regulated degrons are how signals act: a kinase adds a phosphate, an E3
now recognises the protein, and the protein is gone within minutes.`,
    },
    {
      kind: 'text',
      md: `**The shredder: the 26S proteasome.** About 2000 kDa, it has a barrel-shaped core of 28 subunits (four stacked
rings of seven) capped by a 19-protein regulatory particle. The cap binds the ubiquitin chain, strips the ubiquitins
off for reuse, and uses ATP to unfold the target and thread it through an entrance as narrow as 13 Å. Inside, protease
sites cut it into peptides mostly 7-9 residues long. Hiding the blades inside a barrel means nothing is cut unless
it has been tagged and unfolded first.

Aaron Ciechanover, Avram Hershko and Irwin Rose shared the 2004 Nobel Prize in Chemistry for discovering this
pathway in the early 1980s. Proteasome inhibitors such as bortezomib became cancer drugs.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Ubiquitin: **76 amino acids**. E3 ligases: **600+** in humans. Proteasome: **about 2 MDa**, 28-subunit core.
Median protein half-life in cultured mammalian cells: **about 1.5-2 days** (36 h HeLa, 46 h NIH3T3).`,
    },
    {
      kind: 'text',
      md: `**Destruction as a decision.** Making a protein takes minutes to hours; destroying it can take minutes, and
it cannot be undone except by making the protein again. Cells use that asymmetry to make transitions one-way.
Tim Hunt found the first *cyclin* in sea urchin eggs in the early 1980s, named for the way its level rises through
each cell cycle and then collapses as it is destroyed at division. The cell cycle topic shows that degradation is
what resets the clock and stops it running backwards.`,
    },
    {
      kind: 'text',
      md: `**The other route: autophagy.** Proteasomes take single, unfolded chains. Larger cargo (aggregates, whole
mitochondria, the cell's power stations, and invading bacteria) goes by *autophagy*, "self-eating": a double membrane, the
autophagosome, closes around a patch of cytoplasm and fuses with a lysosome, an acidic membrane sac whose enzymes digest the lot. Yoshinori Ohsumi found the
machinery in starving yeast, publishing in 1992 and identifying 15 genes essential for it, and received the 2016 Nobel Prize in
Physiology or Medicine. Autophagy rises in starvation, recycling the cell's own material for energy and building blocks.`,
    },
    {
      kind: 'text',
      md: `**Hijacking the system.** A conventional drug must sit in a protein's active site, which many proteins
(transcription factors, scaffolds) do not have. A **PROTAC** (proteolysis-targeting chimera, first described by
Sakamoto, Crews and Deshaies in 2001) is two binders joined by a linker: one end grabs the target anywhere on its
surface, the other grabs an E3 ligase. The E3 ubiquitinates the target, the proteasome destroys it, and the PROTAC is
released to do it again. It acts as a catalyst, so it can remove far more target molecules than it has drug molecules.

As of 2026 the first PROTAC is on the market: the FDA approved **vepdegestrant** in May 2026 for breast cancers
driven by a mutated estrogen receptor (ESR1; the receptor is a transcription factor switched on by the hormone estrogen),
which it degrades. In its phase 3 trial (the large comparison trial that precedes approval; 270 patients) the median time before
the cancer grew again, the *progression-free survival*, was 5 months against 2.1 months on fulvestrant, the standard
estrogen-receptor drug.`,
    },
    {
      kind: 'text',
      md: `**A switch for experiments.** The same idea gives biologists an off-switch. The auxin-inducible degron (Nishimura
and colleagues, 2009) borrows a plant E3 that recognises a short tag only in the presence of the hormone auxin: tag a
protein, add auxin, and it is destroyed rapidly and reversibly. Removing a protein quickly, rather than deleting its gene
and waiting for the old copies to dilute away, separates what it does now from what it did earlier. Level 6 uses exactly
this: Wei Hu, Gabriel Dolsten (second author) and colleagues in Alexander Rudensky's and Yuri Pritykin's labs (2025) built a
drug-inducible system to destroy the transcription factor Foxp3 on command in regulatory T cells (immune cells that restrain
immune responses) of living mice.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `A long half-life does not make a protein unregulated, and a short one does not make it unimportant. Lifetime
sets **how fast** a level can change and **how much synthesis it costs** to hold it; the steady level itself is
$\\beta/\\alpha$, synthesis over removal.`,
    },
  ],
  worked: {
    problem: `A protein in a human cell line has an active-degradation half-life of 46 h, and the cells divide every 24 h.
(a) What is its effective half-life? (b) A degrader drug makes its active-degradation half-life 1 h, with synthesis
unchanged. What is the new steady-state level as a percentage of the old, and roughly how fast is it reached?`,
    steps: [
      'Rates add, so half-lives add as reciprocals: $1/t_{\\text{eff}} = 1/46 + 1/24$ per hour.',
      '$1/t_{\\text{eff}} = 0.0217 + 0.0417 = 0.0634$ per hour, so $t_{\\text{eff}} \\approx 15.8$ h. Dilution removes the protein faster than destruction does.',
      'With the drug: $1/t_{\\text{eff}} = 1/1 + 1/24 = 1.042$ per hour, so $t_{\\text{eff}} \\approx 0.96$ h.',
      'Steady state is $\\beta/\\alpha$ and $\\alpha = \\ln 2 / t_{\\text{eff}}$, so the new level over the old is $0.96/15.8 \\approx 0.061$.',
      'The approach to the new level has a half-time equal to the new effective half-life, about 1 h; after about 4 h it is within a few percent of the new level.',
    ],
    answer: `Effective half-life about 16 h before the drug. With the drug the protein falls to about 6% of its old level,
and gets there within a few hours. Degradation changes both the level and the speed.`,
  },
  problems: [
    {
      id: 'remaining',
      make(rng) {
        const p = rng.pick(MAMMALIAN_HALF_LIVES)
        const t = rng.pick([6, 12, 24, 48, 72])
        const pct = 100 * Math.pow(0.5, t / p.hours)
        return {
          kind: 'numeric',
          prompt: `Protein synthesis is blocked in a cell line, and a protein decays with the half-life of ${p.label}, ${p.hours} h.
Ignoring growth, what percentage of the protein is left after ${t} h?`,
          answer: pct,
          unit: '%',
          solution: `Fraction left $= (1/2)^{t/t_{1/2}} = 0.5^{${t}/${p.hours}} \\approx$ ${num(pct / 100)}, that is ${num(pct)}%.`,
          hint: 'Count half-lives: $t / t_{1/2}$.',
        }
      },
    },
    {
      id: 'effective-half-life',
      make(rng) {
        const deg = rng.pick([7, 20, 36, 46, 100])
        const div = rng.pick([12, 20, 24, 48])
        const eff = 1 / (1 / deg + 1 / div)
        return {
          kind: 'numeric',
          prompt: `A protein has an active-degradation half-life of ${deg} h in cells that divide every ${div} h. What is its
effective half-life, counting dilution by growth, in hours?`,
          answer: eff,
          unit: 'h',
          solution: `Removal rates add: $1/t_{\\text{eff}} = 1/${deg} + 1/${div}$ per hour, so $t_{\\text{eff}} \\approx$ ${num(eff)} h.
It is always shorter than either half-life alone.`,
          hint: 'Each process removes protein at rate $\\ln 2 / t_{1/2}$; the rates add.',
        }
      },
    },
    {
      id: 'steady-shift',
      make(rng) {
        const before = rng.pick([12, 24, 36, 46])
        const after = rng.pick([0.5, 1, 2, 4])
        const pct = (100 * after) / before
        return {
          kind: 'numeric',
          prompt: `A protein is made at a constant rate and has an effective half-life of ${before} h. A degrader drug shortens its
effective half-life to ${after} h without changing synthesis. What is the new steady-state level as a percentage of the old?`,
          answer: pct,
          unit: '%',
          solution: `Steady state $= \\beta/\\alpha$ with $\\alpha = \\ln 2/t_{1/2}$, so the level is proportional to the half-life:
${after}/${before} = ${num(pct / 100)}, about ${num(pct)}% of the old level.`,
        }
      },
    },
    {
      id: 'dilution-only',
      make(rng) {
        const div = rng.pick([20, 30, 60, 90])
        const target = rng.pick([50, 25, 10, 1])
        const t = div * Math.log2(100 / target)
        return {
          kind: 'numeric',
          prompt: `A bacterium divides every ${div} min. One of its proteins is never actively degraded. Its gene is switched off
completely. How many minutes until the protein's concentration falls to ${target}% of its starting value?`,
          answer: t,
          unit: 'min',
          solution: `Only dilution acts, halving the concentration each division. Halvings needed: $\\log_2(100/${target}) \\approx$
${num(Math.log2(100 / target))}, so $t \\approx$ ${num(Math.log2(100 / target))} × ${div} ≈ ${num(t)} min.`,
          hint: 'With no active degradation, the only loss is sharing between daughters at each division.',
        }
      },
    },
    {
      id: 'n-end',
      make(rng) {
        const fast = rng.pick(N_END)
        const t = rng.pick([10, 20, 30, 60])
        const pct = 100 * Math.pow(0.5, t / fast.minutes)
        return {
          kind: 'numeric',
          prompt: `In budding yeast a protein whose N-terminal residue is ${fast.residue} has a half-life of about ${fast.minutes} min
(N-end rule). Translation is blocked. What percentage of it remains after ${t} min?`,
          answer: pct,
          unit: '%',
          tolerance: 0.1,
          solution: `${t}/${fast.minutes} = ${num(t / fast.minutes)} half-lives, so $0.5^{${fmt(t / fast.minutes)}} \\approx$ ${num(pct / 100)},
that is ${num(pct)}%. The same protein starting with methionine would have lost very little (half-life more than 20 h).`,
        }
      },
    },
    {
      id: 'ubiquitin-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of ubiquitin-proteasome degradation in order.',
          items: [
            'E1 uses ATP to activate ubiquitin',
            'Ubiquitin is handed to an E2',
            'An E3 binds the target\'s degron and transfers ubiquitin to a lysine',
            'Repeated rounds build a chain of four or more lysine-48-linked ubiquitins',
            'The proteasome cap binds the chain, removes the ubiquitins and unfolds the target',
            'The core cuts the unfolded chain into short peptides',
          ],
          solution: 'Activate (E1), carry (E2), choose and attach (E3), build a chain, then recognise, unfold and cut (proteasome). The ubiquitins are recycled.',
        }
      },
    },
    {
      id: 'why-many-e3',
      make() {
        return {
          kind: 'choice',
          prompt: 'Humans have 2 E1 enzymes, about 35 E2s and more than 600 E3 ligases. What does that fan-out tell you?',
          options: [
            'Target choice is made mainly by the E3s, so a large family is needed to recognise many different degrons.',
            'Most ubiquitin is used up by E3s, so cells need many to keep enough ubiquitin in circulation.',
            'E3s are the step that uses ATP, so their number sets the energy budget of degradation.',
            'Each E3 forms one subunit of the proteasome, so the proteasome needs hundreds of them.',
          ],
          correct: 0,
          solution: 'E1 and E2 are shared and general. The E3 binds the target, so specificity, and hence the size of the family, sits there.',
        }
      },
    },
    {
      id: 'protac',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why can a PROTAC degrader work on proteins that ordinary inhibitors cannot touch, at low doses?',
          options: [
            'It only needs to bind the target somewhere and bring an E3 close; it is released after each destruction and can act again.',
            'It binds the target\'s active site more tightly than any inhibitor, so it needs less drug.',
            'It stops the target\'s gene from being transcribed, so no new protein is made.',
            'It acts as a permanent cap on the target, so each drug molecule disables one protein for good.',
          ],
          correct: 0,
          solution: 'A PROTAC needs a binding surface, not an active site, and it is catalytic: one molecule can direct the destruction of many target molecules.',
        }
      },
    },
    {
      id: 'why-destroy',
      make() {
        return {
          kind: 'explain',
          prompt: 'Cells could lower a protein by stopping its synthesis. Why do they so often destroy it actively instead? Answer in two or three sentences.',
          modelAnswer: `If synthesis simply stops, the level falls at the rate set by the existing half-life and dilution, which for a
typical mammalian protein is a day or more. Active degradation removes it in minutes, so the response is fast and
switch-like. Destruction also makes a step hard to reverse, since the protein must be made again, which is how the cell
cycle avoids slipping backwards.`,
          rubric: [
            'Notes that stopping synthesis leaves the decay rate unchanged, so it is slow for stable proteins',
            'States that active degradation raises the removal rate and so speeds the response',
            'Mentions irreversibility or switch-like transitions (for example cyclin destruction)',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do RNAs and proteins degrade?"',
      url: 'https://book.bionumbers.org/how-fast-do-rnas-and-proteins-degrade/',
      detail:
        'E. coli: 2-7% of the proteome actively degraded, half-life ≈ 1 h; dilution dominates. Non-dividing HeLa median 36 h (4100 proteins). H1299 (Eden et al.): removal 0.03-0.82 per hour, average 0.1 per hour ≈ 7 h, fastest under 1 h. Mouse histones ≈ 200 days, nuclear pore scaffold > 1 year. α = α_active + α_dilution.',
    },
    {
      title: 'BioNumbers BNID 106377: median half-life of proteins (Schwanhäusser et al. 2011, Nature 473:337)',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=106377',
      detail: '46 h, NIH3T3 mouse fibroblasts; more than 5000 genes measured by pulse labelling.',
    },
    {
      title: 'Mathieson et al. (2018), "Systematic analysis of protein turnover in primary cells", Nature Communications 9',
      url: 'https://doi.org/10.1038/s41467-018-03106-1',
      detail: 'Half-lives from 10 to more than 1000 h in non-dividing B cells, NK cells, monocytes, hepatocytes and neurons.',
    },
    {
      title: 'Wikipedia, "Ubiquitin"',
      url: 'https://en.wikipedia.org/wiki/Ubiquitin',
      detail: '76 amino acids, ≈ 8.6 kDa; 96% identity human vs yeast; two human E1s, 35 E2s; chains of at least four ubiquitins for proteasome recognition.',
    },
    {
      title: 'Wikipedia, "Ubiquitin ligase"',
      url: 'https://en.wikipedia.org/wiki/Ubiquitin_ligase',
      detail: 'Human genome encodes over 600 putative E3s; one major E1; K48-linked 4-ubiquitin tag targets the proteasome.',
    },
    {
      title: 'Wikipedia, "Proteasome"',
      url: 'https://en.wikipedia.org/wiki/Proteasome',
      detail: '26S ≈ 2000 kDa; 20S core of four heptameric rings (28 subunits); 19S cap of 19 proteins; entrance as narrow as 13 Å; peptides ≈ 7-9 residues (4-25); ATP for unfolding; bortezomib first clinical proteasome inhibitor.',
    },
    {
      title: 'Wikipedia, "N-end rule"',
      url: 'https://en.wikipedia.org/wiki/N-end_rule',
      detail: 'Yeast half-lives by N-terminal residue: Met, Gly, Ala, Ser, Thr, Val, Pro > 20 h; Ile, Glu ≈ 30 min; Tyr, Gln ≈ 10 min; Leu, Phe, Asp, Lys ≈ 3 min; Arg ≈ 2 min. Varshavsky and co-workers, 1986.',
    },
    {
      title: 'NobelPrize.org, The Nobel Prize in Chemistry 2004, press release',
      url: 'https://www.nobelprize.org/prizes/chemistry/2004/press-release/',
      detail: 'Ciechanover, Hershko and Rose, "for the discovery of ubiquitin-mediated protein degradation", made at the beginning of the 1980s.',
    },
    {
      title: 'NobelPrize.org, The Nobel Prize in Physiology or Medicine 2001, press release',
      url: 'https://www.nobelprize.org/prizes/medicine/2001/press-release/',
      detail: 'Tim Hunt discovered cyclins in the early 1980s in sea urchin eggs; they are degraded at each cell division.',
    },
    {
      title: 'NobelPrize.org, The Nobel Prize in Physiology or Medicine 2016, press release',
      url: 'https://www.nobelprize.org/prizes/medicine/2016/press-release/',
      detail: 'Ohsumi, mechanisms of autophagy; yeast results published 1992; 15 genes essential for autophagy; autophagosome fuses with the lysosome.',
    },
    {
      title: 'Wikipedia, "Proteolysis targeting chimera"',
      url: 'https://en.wikipedia.org/wiki/Proteolysis_targeting_chimera',
      detail: 'Heterobifunctional molecule (target binder, linker, E3 binder), recycled after each degradation; Sakamoto, Crews & Deshaies 2001; vepdegestrant (Veppanu) first FDA-approved PROTAC, 2026.',
    },
    {
      title: 'AACR, "First-in-class protein degrader approved for ESR1-mutated breast cancer" (2026)',
      url: 'https://www.aacr.org/patients-caregivers/progress-against-cancer/first-in-class-protein-degrader-approved-for-esr1-mutated-breast-cancer/',
      detail: 'FDA approval announced 1 May 2026 ("the first PROTAC approved for any cancer indication"; secondary reports give the day variously as 1, 4 or 7 May); degrades the estrogen receptor; VERITAC-2, median progression-free survival 5.0 vs 2.1 months against fulvestrant in the 270 patients with ESR1 mutations, and 3.8 vs 3.6 months overall, which was not significant.',
    },
    {
      title: 'Nishimura et al. (2009), "An auxin-based degron system for the rapid depletion of proteins in nonplant cells", Nature Methods 6',
      url: 'https://doi.org/10.1038/nmeth.1401',
      detail: 'Plant SCF E3 transplanted into yeast and vertebrate cells; auxin induces rapid, reversible degradation of tagged proteins.',
    },
    {
      title: 'Hu, Dolsten et al. (2025), "Temporal and context-dependent requirements for the transcription factor Foxp3 expression in regulatory T cells", Nature Immunology',
      url: 'https://pritykinlab.github.io/publication/2025-treg-foxp3-degrade',
      detail: 'Authors Wei Hu (first), Gabriel Dolsten (second), ... Yuri Pritykin, Alexander Y. Rudensky (last); October 2025; "a novel chemogenetic system of inducible Foxp3 protein degradation in vivo" in regulatory T cells of mice (discussed in Level 6).',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell', detail: 'Ch. 6, The ubiquitin-proteasome system; Ch. 13, Autophagy' },
  ],
}

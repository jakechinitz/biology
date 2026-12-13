import { AVOGADRO } from '../constants'
import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Antibodies and biologics.
 *
 * Local constants with sources (full citations in `sources`):
 * - IgG about 150 kDa: two ~50 kDa heavy chains and two ~25 kDa light chains, two binding sites;
 *   IgG1/IgG2/IgG4 half-life 21 days, IgG3 7 days; IgG is ~75% of serum antibody (Wikipedia, "Immunoglobulin G").
 * - FcRn binds IgG with nanomolar affinity at endosomal pH ~6.0 and little affinity at pH 7.4 (Qi & Cao 2021).
 * - CHO fed-batch titres 1-5 g/L (10-13 g/L reported), bioreactors 5,000-25,000 L, cost of goods ~$124/g at
 *   0.5 g/L and ~$16/g at 5 g/L (Kelley 2009).
 * - Trastuzumab deruxtecan 6.4 mg/kg every three weeks; blinatumomab 54 kDa, half-life 2.11 h.
 */
const IGG_MASS_DA = 150000
const IGG_HALF_LIFE_DAYS = 21

const occupancy = (concentration: number, kd: number) => concentration / (concentration + kd)
const remaining = (days: number, halfLife = IGG_HALF_LIFE_DAYS) => 0.5 ** (days / halfLife)

/** Antibody formats, for the matching problem. */
const FORMATS = [
  {
    name: 'A plain (naked) IgG',
    job: 'sit on a receptor or soak up a signalling protein for weeks, with dosing every two to four weeks',
  },
  {
    name: 'An antibody-drug conjugate',
    job: 'carry a cell-killing chemical to a tumour cell that takes the antibody inside, so the toxin acts where the target is',
  },
  {
    name: 'A bispecific T-cell engager',
    job: 'hold a T cell and a cancer cell together so the T cell kills a target it would otherwise ignore',
  },
  {
    name: 'A single-target antibody fragment without the Fc region',
    job: 'block one target for hours rather than weeks, and get into a tissue that a 150 kDa molecule penetrates poorly',
  },
]

export const antibodiesBiologics: Topic = {
  id: 'l8-antibodies-biologics',
  level: 8,
  unit: 'drugs',
  title: 'Antibodies and biologics',
  summary:
    'A 150 kDa Y-shaped protein with picomolar grip and a three-week half-life, made in hamster cells at a few grams per litre: why antibody drugs are injected, why they last so long, and what the Fc stem is really for.',
  prereqs: ['l6-immune', 'l1-binding'],
  minutes: 20,
  why: `Antibodies are the second great drug class, and they work on a principle opposite to that of small molecules:
instead of squeezing into a pocket, they clamp onto a surface. That gives them exquisite selectivity and a reach that
small molecules do not have, at the cost of needles, cold chains and bioreactors. The same molecule also carries a
built-in half-life trick, which is the single most useful piece of pharmacology in this level.`,
  body: [
    {
      kind: 'text',
      md: `A small-molecule drug is swallowed. An antibody drug is put in through a needle, often as an hour-long drip,
and dosed every few weeks rather than daily.

Both facts follow from one number. An antibody is a protein of about **150,000 daltons**, roughly 300 times the mass
of a typical oral drug. It cannot cross the gut wall, it is digested if swallowed, and it does not cross a membrane,
so its targets must be outside the cell or on its surface. In exchange, it gets specificity and persistence that no
small molecule can match.`,
    },
    {
      kind: 'text',
      md: `## The molecule

From Level 6 you know where antibodies come from: B cells build receptors by cutting and joining gene segments at
random, and the ones that bind are selected and improved. The workhorse class in medicine is **IgG**, which makes up
about **75% of the antibody in blood**.

An IgG is four chains: **two identical heavy chains of about 50 kDa** and **two identical light chains of about
25 kDa**, giving 150 kDa in all. They assemble into a Y.

- The two tips of the Y (the **Fab** arms) each hold one binding site. Both are identical, so one antibody grips two
  copies of its target.
- The stem (the **Fc** region) binds nothing on the target. It is the handle the rest of the immune system, and the
  body's recycling machinery, holds onto.

The division of labour is the thing to remember: **the arms decide what the drug does; the stem decides how long it
lasts and who else joins in.**`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Two jobs, two ends. Change the Fab arms and you change the target. Change the Fc stem and you change the
half-life and whether immune cells are recruited to kill whatever the arms grabbed.`,
    },
    {
      kind: 'check',
      prompt: `Two antibodies recognise the same surface feature equally well. One stays in circulation longer. Is that a
contradiction?`,
      explanation: `Recognising a target and being cleared from the blood are different processes. The binding tips could be
identical while the rest of the antibody interacts differently with the cells that recycle it.`,
    },
    {
      kind: 'text',
      md: `## Grip: why picomolar matters

Level 1 gives the only formula needed:

$$p = \\frac{c}{c + K_d}$$

Antibodies raised and matured against a target routinely reach $K_d$ in the nanomolar to picomolar range, far
tighter than the micromolar-to-nanomolar binding typical of small molecules in a pocket, because a Fab arm buries a
large contact area rather than a small one.

Work out what that buys. A drug held at 10 nM free concentration in plasma against a target with $K_d = 0.1$ nM:

$$p = \\frac{10}{10 + 0.1} = 0.990$$

99% of the target is occupied. The same 10 nM against a $K_d$ of 100 nM gives $10/110 = 9\\%$, which does nothing.
Use the simulation to feel the gap: the useful range of a binder is roughly $K_d$ to $100 K_d$, and everything
outside it is either waste or no drug at all.`,
    },
    {
      kind: 'sim',
      sim: 'binding-curve',
      caption: 'Set Kd to 0.1 nM (a matured antibody) and then to 100 nM, and read off occupancy at the same concentration.',
    },
    {
      kind: 'text',
      md: `## Persistence: the FcRn trick

IgG lasts about **21 days** in the blood (IgG1, IgG2 and IgG4; IgG3 is the exception at 7 days), which for a
protein is extraordinary: when the rescue mechanism below is missing, IgG turnover rises to **31-36% per day**, a
half-life of about two days. The mechanism is a receptor called **FcRn**, which pulls IgG back out of the disposal
route:

1. A cell lining a blood vessel swallows a sip of plasma, IgG included, into an endosome.
2. The cell acidifies the endosome to about **pH 6.0**. At that pH FcRn grips the Fc stem with nanomolar affinity.
3. The endosome's other contents go on to the lysosome and are digested. The FcRn-bound IgG is carried back to the
   surface.
4. At the blood's **pH 7.4**, FcRn has almost no affinity for IgG, so it lets go, and the antibody is back in
   circulation.

A pH-dependent affinity, used as a sorting switch. Engineered Fc regions that bind FcRn harder at pH 6 push
half-lives higher still, in some cases beyond 100 days.

**What a 21-day half-life means in practice.** After one week, $0.5^{7/21} = 0.79$ of the dose is left; after three
weeks, half; after four weeks, 40%. That is why antibody drugs are dosed every two to four weeks and why their
levels change slowly. It also means that if the drug is causing harm, stopping it does not clear it for months.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**IgG: ~150 kDa, two binding sites, $K_d$ usually nanomolar to picomolar, half-life ~21 days through
pH-dependent FcRn recycling.** Half-life falls to hours if you remove the Fc stem.`,
    },
    {
      kind: 'text',
      md: `## Four things an antibody drug can do

**1. Block.** The simplest mechanism: sit on a receptor so its ligand cannot, or soak up a signalling protein before
it reaches a receptor. This is occupancy arithmetic and nothing else.

**2. Recruit killing.** The Fc stem is recognised by receptors on natural killer cells and macrophages and by the
complement system, so an antibody coating a cell can mark it for destruction. The same Fc can be engineered to
enhance or silence this.

**3. Carry a toxin: the antibody-drug conjugate (ADC).** Chemically attach a cell-killing molecule to the antibody,
and the antibody becomes a delivery address. Trastuzumab deruxtecan targets **HER2**, a growth-signal receptor that
some breast and stomach cancers carry far more of than normal tissue does, and carries a derivative of exatecan, a
poison of the DNA-handling enzyme topoisomerase I. It is given intravenously every three weeks
(**6.4 mg/kg** in its gastric-cancer trial); in the 184-patient breast-cancer trial supporting its 2019 US approval,
60.3% of patients responded, with a median response duration of 14.8 months. The trade is that the payload also leaks, which is why these drugs have real toxicity.

**4. Bridge two cells: the bispecific.** Give the two arms different targets, one on a cancer cell and one on a T
cell, and the molecule forces a contact the immune system would not otherwise make. Blinatumomab, approved in 2014,
is a **54 kDa** construct binding **CD19** on B cells and **CD3** on T cells. Note the mass: no Fc region, so no
FcRn rescue, so a half-life of **2.11 hours**, so it is given by continuous infusion rather than as an injection.
That one number explains the whole clinical protocol.`,
    },
    {
      kind: 'text',
      md: `## Where the grams come from

Antibodies are made by mammalian cells, usually **CHO cells** (Chinese hamster ovary cells, the standard industrial
cell line, and where almost every antibody drug you have heard of is actually made), grown in stirred tanks of
**5,000 to 25,000 litres**. A modern fed-batch process reaches **1-5 grams per
litre** of antibody in the broth, with 10-13 g/L reported for long cultures; the first recombinant processes managed
well under 1 g/L.

Titre is what sets cost. One published model plant's cost of goods falls from about **\\$124 per gram at 0.5 g/L
to about \\$16 per gram at 5 g/L**, because almost everything else in the plant is fixed.

Now connect that to a patient. At 6.4 mg/kg every three weeks, a 70 kg patient receives 448 mg per dose and about
17 doses a year: **roughly 7.8 grams of antibody per patient-year**. At the \\$16-50 per gram that published
models give for a modern titre, the drug substance in a year of treatment costs a few hundred dollars. Whatever an
antibody is priced at, it is not the manufacturing.

Compare that with the previous topic's cell therapy, where one batch treats one patient. This is the structural
difference between a biologic and a cell therapy: an antibody has a factory with scale economics, a CAR-T product
does not.`,
    },
    {
      kind: 'media',
      id: 'mitosis-cho-cell',
      caption:
        'The factory. Real time-lapse microscopy through a light microscope of Chinese hamster ovary cells dividing: the cell line almost every antibody drug is made in. Nothing here looks industrial, and that is the point. A production bioreactor is twenty thousand litres of this.',
    },
    {
      kind: 'text',
      md: `**How big the class is.** As of early 2025 more than **200 antibody therapeutics** were on the market, with
a pipeline of nearly **1,400** candidates in clinical studies, and **21** antibody therapeutics received a first
approval somewhere in the world during 2024. The next year's survey counted **19** more first approvals during 2025
and **209** molecules in the late-stage pipeline, so the class is still growing by roughly twenty medicines a year.
Bispecifics and ADCs make up a rising share of them.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Three traps. A tight $K_d$ is useless if the drug cannot reach the target, and a 150 kDa protein penetrates
solid tissue and crosses the blood-brain barrier poorly (Level 9 puts numbers on this). A long half-life cuts both
ways: slow to clear when something goes wrong. And "humanised" does not mean invisible; patients can still make
antibodies against the drug, which clears it faster.`,
    },
  ],
  worked: {
    problem: `An antibody drug has $K_d = 0.2$ nM for its target. The dose gives a free plasma concentration of 15 nM
immediately after infusion. (a) What fraction of the target is occupied? (b) The half-life is 21 days and dosing is
every 3 weeks. What is the concentration just before the next dose, ignoring accumulation? (c) What is occupancy
then?`,
    steps: [
      '(a) $p = 15 / (15 + 0.2) = 0.987$, so 98.7%.',
      '(b) Three weeks is exactly one half-life: $15 / 2 = 7.5$ nM.',
      '(c) $p = 7.5 / (7.5 + 0.2) = 0.974$, so 97.4%.',
    ],
    answer: `Occupancy falls from 98.7% to 97.4% while the drug concentration halves. That is the useful consequence of
binding far above $K_d$: the pharmacology is flat even though the pharmacokinetics are not, which is why a
three-week dosing interval works at all.`,
  },
  problems: [
    {
      id: 'occupancy-at-dose',
      make(rng) {
        const kd = rng.pick([0.05, 0.1, 0.5, 2, 10])
        const conc = rng.pick([1, 5, 20, 100])
        const p = occupancy(conc, kd) * 100
        return {
          kind: 'numeric',
          prompt: `An antibody has $K_d = ${kd}$ nM for its target and the free drug concentration is ${conc} nM. What percentage of
the target is occupied? (Use $p = c/(c+K_d)$.)`,
          answer: p,
          unit: '%',
          tolerance: 0.02,
          solution: `$p = ${conc}/(${conc} + ${kd}) = ${fmt(occupancy(conc, kd))}$, i.e. ${num(p)}%.`,
        }
      },
    },
    {
      id: 'concentration-for-occupancy',
      make(rng) {
        const kd = rng.pick([0.1, 0.5, 1, 5])
        const target = rng.pick([0.9, 0.95, 0.99])
        const conc = (kd * target) / (1 - target)
        return {
          kind: 'numeric',
          prompt: `You want ${target * 100}% of the target occupied by an antibody with $K_d = ${kd}$ nM. What free concentration
is needed, in nM?`,
          answer: conc,
          unit: 'nM',
          tolerance: 0.02,
          hint: 'Rearrange $p = c/(c+K_d)$ to $c = K_d\\,p/(1-p)$.',
          solution: `$c = K_d \\dfrac{p}{1-p} = ${kd} \\times \\dfrac{${target}}{${fmt(1 - target)}} = ${fmt(conc)}$ nM.`,
        }
      },
    },
    {
      id: 'half-life-remaining',
      make(rng) {
        const days = rng.pick([7, 14, 21, 28, 42])
        const halfLife = rng.pick([7, 21, 100])
        const fraction = remaining(days, halfLife) * 100
        return {
          kind: 'numeric',
          prompt: `An antibody has a half-life of ${halfLife} days. What percentage of a dose is still in the body after ${days} days?`,
          answer: fraction,
          unit: '%',
          tolerance: 0.03,
          solution: `$0.5^{${days}/${halfLife}} = ${fmt(remaining(days, halfLife))}$, i.e. ${num(fraction)}%.`,
        }
      },
    },
    {
      id: 'grams-per-year',
      make(rng) {
        const mgPerKg = rng.pick([1, 3.6, 6.4, 10])
        const weight = rng.pick([60, 70, 80])
        const weeks = rng.pick([2, 3, 4])
        const dosesPerYear = 52 / weeks
        const grams = (mgPerKg * weight * dosesPerYear) / 1000
        return {
          kind: 'numeric',
          prompt: `An antibody is dosed at ${mgPerKg} mg/kg every ${weeks} weeks. For a ${weight} kg patient, how many grams of antibody
are needed per year (52 weeks)?`,
          answer: grams,
          unit: 'g per year',
          tolerance: 0.03,
          solution: `Per dose: $${mgPerKg} \\times ${weight} = ${fmt(mgPerKg * weight)}$ mg. Doses per year: $52/${weeks} = ${fmt(dosesPerYear)}$.
Total: $${fmt(mgPerKg * weight)} \\times ${fmt(dosesPerYear)} = ${fmt(mgPerKg * weight * dosesPerYear)}$ mg $= ${fmt(grams)}$ g.`,
        }
      },
    },
    {
      id: 'cost-of-goods',
      make(rng) {
        const grams = rng.pick([2, 5, 8, 12])
        const costPerGram = rng.pick([16, 50, 124])
        const cost = grams * costPerGram
        return {
          kind: 'numeric',
          prompt: `A patient needs ${grams} grams of an antibody per year, and the bulk drug substance costs ${costPerGram} dollars per gram.
What is the cost of the drug substance for one patient-year?`,
          answer: cost,
          unit: 'dollars',
          tolerance: 0.02,
          solution: `$${grams} \\times ${costPerGram} = ${fmt(cost)}$ dollars of drug substance per patient-year. Published model
plants put cost of goods at about 124 dollars per gram at a titre of 0.5 g/L and about 16 dollars per gram at 5 g/L.`,
        }
      },
    },
    {
      id: 'molecules-in-dose',
      make(rng) {
        const mg = rng.pick([50, 200, 448, 700])
        const molecules = ((mg * 1e-3) / IGG_MASS_DA) * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `An IgG antibody has a mass of ${num(IGG_MASS_DA)} daltons (g/mol). How many antibody molecules are in a ${mg} mg dose?`,
          answer: molecules,
          unit: 'molecules',
          tolerance: 0.05,
          solution: `Moles: $${mg} \\times 10^{-3}\\,\\text{g} / ${fmt(IGG_MASS_DA)}\\,\\text{g/mol} = ${fmt((mg * 1e-3) / IGG_MASS_DA)}$.
Molecules: $${fmt((mg * 1e-3) / IGG_MASS_DA)} \\times 6.02 \\times 10^{23} = ${fmt(molecules)}$.`,
        }
      },
    },
    {
      id: 'why-injected',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why are antibody drugs injected rather than swallowed, and why must their targets be outside the cell?',
          options: [
            'At about 150 kDa they are digested in the gut, do not cross the gut wall, and cannot cross a lipid bilayer, so they only reach targets in blood, in tissue fluid or on cell surfaces.',
            'They are destroyed by stomach acid but would otherwise cross membranes easily, so any target is reachable once injected.',
            'They are too tightly binding to be absorbed; affinity, not size, is what blocks oral dosing.',
            'They need a cold chain, and swallowing would warm them above their melting point.',
          ],
          correct: 0,
          solution:
            'Size and charge, not affinity, decide the route. A 150 kDa protein is digested in the gut and cannot pass a bilayer, so antibody targets are extracellular or surface proteins.',
        }
      },
    },
    {
      id: 'format-choice',
      make(rng) {
        const index = rng.int(0, FORMATS.length - 1)
        const target = FORMATS[index]
        const others = rng.shuffle(FORMATS.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `Which format is designed to ${target.job}?`,
          options: options.map((option) => option.name),
          correct: options.indexOf(target),
          solution: `${target.name} is the format whose job is to ${target.job}.`,
        }
      },
    },
    {
      id: 'fcrn-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of FcRn recycling in order, starting from an antibody in the blood.',
          items: [
            'A cell takes up a sip of plasma, antibody included, into an endosome',
            'The endosome is acidified to about pH 6.0',
            'FcRn binds the antibody\'s Fc stem with nanomolar affinity at that pH',
            'The endosome carries the bound antibody back to the cell surface while its other contents go to the lysosome',
            'At pH 7.4 FcRn releases the antibody back into the blood',
          ],
          solution:
            'Uptake, acidification, pH-dependent binding, return to the surface, release at blood pH. Removing the Fc stem removes this rescue and cuts the half-life from weeks to hours.',
        }
      },
    },
    {
      id: 'bite-infusion',
      make(rng) {
        const hours = rng.pick([4, 8, 12, 24])
        const fraction = 0.5 ** (hours / 2.11) * 100
        return {
          kind: 'numeric',
          prompt: `A bispecific T-cell engager has no Fc region and a half-life of 2.11 hours. What percentage of an injected dose
remains after ${hours} hours?`,
          answer: fraction,
          unit: '%',
          tolerance: 0.05,
          solution: `$0.5^{${hours}/2.11} = ${fmt(0.5 ** (hours / 2.11))}$, i.e. ${num(fraction)}%. With so little left so fast, the
drug is given as a continuous infusion rather than as separate injections.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Immunoglobulin G"',
      url: 'https://en.wikipedia.org/wiki/Immunoglobulin_G',
      detail:
        'About 150 kDa in total: two identical ~50 kDa heavy chains and two ~25 kDa light chains, with two identical antigen-binding sites; about 75% of serum antibodies; subclass shares IgG1 66%, IgG2 23%, IgG3 7%, IgG4 4%; half-lives 21 days for IgG1, IgG2 and IgG4 and 7 days for IgG3.',
    },
    {
      title: 'Qi & Cao (2021), "In translation: FcRn across the therapeutic spectrum", International Journal of Molecular Sciences 22:3048',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8002405/',
      detail:
        'IgG binds FcRn with high (nanomolar) affinity at endosomal pH ~6.0 and little or none at pH 7.4; IgG half-life ~21 days; FcRn deficiency raises IgG catabolism to 31-36% per day; engineered Fc variants (YTE, LS, KF, DHS) extend half-life, in some cases beyond 100 days.',
    },
    {
      title: 'Kelley (2009), "Industrialization of mAb production technology: the bioprocessing industry at a crossroads", mAbs 1:443',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2759494/',
      detail:
        'Fed-batch CHO titres 1-5 g/L, with 10-13 g/L reported for longer cultures, against well below 1 g/L for early processes; production bioreactors 5,000-25,000 L; cost of goods about $124/g at 0.5 g/L and about $16/g at 5 g/L in the model plant, with published estimates falling from ~$300/g to ~$100/g and $50-100/g for titres of 2 g/L or more; median demand about 200 kg/year per product.',
    },
    {
      title: 'Wikipedia, "Trastuzumab deruxtecan"',
      url: 'https://en.wikipedia.org/wiki/Trastuzumab_deruxtecan',
      detail:
        'HER2-targeted antibody-drug conjugate carrying deruxtecan, a topoisomerase I inhibitor derived from exatecan; US approval December 2019; 6.4 mg/kg intravenously every three weeks in DESTINY-Gastric01; 60.3% objective response rate with median duration 14.8 months in the 184-patient breast cancer trial supporting US approval.',
    },
    {
      title: 'Wikipedia, "Blinatumomab"',
      url: 'https://en.wikipedia.org/wiki/Blinatumomab',
      detail: 'Bispecific T-cell engager of about 54.1 kDa binding CD19 and CD3; elimination half-life 2.11 hours; US approval December 2014.',
    },
    {
      title: 'Crescioli, Kaplon, Wang et al. (2025), "Antibodies to watch in 2025", mAbs 17:2443538',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12952251/',
      detail:
        'Over 200 marketed antibody therapeutics and a pipeline of nearly 1,400 investigational candidates in clinical studies; 21 antibody therapeutics granted a first approval in at least one country during 2024; growing share of bispecifics and antibody-drug conjugates.',
    },
    {
      title: 'Crescioli, Kaplon, Wang et al. (2026), "Antibodies to watch in 2026", mAbs',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12826703/',
      detail:
        'First marketing approvals granted to 19 antibody therapeutics during 2025; 26 molecules in regulatory review; 209 molecules in the commercial late-stage pipeline, grown from 26 when the series began in 2010; clinical development plus regulatory review typically took about 6 years. Abstract read 12 December 2026.',
    },
    {
      title: 'Janeway\'s Immunobiology, 10th ed.',
      detail: 'General reference for IgG architecture (Fab and Fc regions), Fc receptor functions and complement activation.',
    },
  ],
}

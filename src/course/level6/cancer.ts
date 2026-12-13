import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** `fmt` without the surrounding dollars, for numbers that sit inside a larger math expression. */
const plain = (value: number) => fmt(value)

export const cancer: Topic = {
  id: 'l6-cancer',
  level: 6,
  unit: 'breakdown',
  title: 'Cancer: cells defecting from the collective',
  summary:
    'Cancer is evolution running inside a body on a timescale of decades: a typical tumour carries 2 to 8 driver mutations among 33 to 66 altered genes, and incidence rising with about the sixth power of age is the fingerprint of needing several hits in one lineage.',
  prereqs: ['l6-stem-cells', 'l4-apoptosis', 'l6-bioelectric'],
  // The cancer biology is settled; the bioelectric reading of it, which this topic carries, is not.
  confidence: 'mainstream',
  minutes: 25,
  why: `A tiny advantage in leaving descendants can be invisible during one cell division. Follow the descendants
for many generations and the balance in an entire tissue can shift. That is where evolution enters the
story of cancer.`,
  body: [
    {
      kind: 'text',
      md: `**The defection.** The multicellularity topic set out the problem: in a body, almost every cell gives up
reproducing so that the germ line can. Any cell lineage that starts reproducing on its own account outgrows its
neighbours, and because its daughters inherit the change, the advantage compounds.

That is selection, and it has the three ingredients the immune topic listed: **variation** (mutations in a dividing
cell), **heritability** (daughters keep them), and **differential reproduction** (the altered cells divide more or
die less). Cancer is somatic evolution, with the body as the environment, running over decades.

The word for a mutation that confers this advantage is a **driver**; the far more numerous mutations that happen to
be along for the ride are **passengers**.`,
    },
    {
      kind: 'media',
      id: 'mitosis-3d-garvan',
      caption:
        'Real time-lapse microscopy, reconstructed in 3D (Andrew Burgess, Garvan Institute): a living cell dividing, with a chromosome bridge stretched between the two halves. A division that mis-segregates like this is one route to genome instability, which the hallmarks framework lists not as a hallmark but as an enabling characteristic: it is what supplies the variation the rest of the process selects on.',
    },
    {
      kind: 'text',
      md: `**Two kinds of gene.** Drivers come in two flavours, and the distinction matters for how many mutations are
needed.

| | Oncogene | Tumour suppressor |
|---|---|---|
| Normal job | push division when told to | block division, or kill the cell |
| How it goes wrong | gain of function: one copy mutated and overactive | loss of function: both copies must be knocked out |
| Analogy | a stuck accelerator | a cut brake cable, and there are two cables |
| Mutations needed | one | two (Knudson's two-hit idea) |

Of about 140 genes known as drivers, 125 were found through point mutations, of which 71 are tumour suppressors and
54 are oncogenes; adding genes that act by amplification or deletion gives 138. A typical tumour carries **2 to 8**
driver mutations among **33 to 66** genes with protein-altering changes, accumulated over 20 to 30 years, and
metastasis, the spread to other organs, happens only a few years before death.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Each driver mutation is estimated to give a clone a selective growth advantage of about **0.4%** per
division. That is tiny, and it is why cancer takes decades: a 0.4% edge needs about 170 divisions to double a clone's
share of a tissue, and then it needs to do it again, and again.`,
    },
    {
      kind: 'check',
      prompt: `A family of cells leaves slightly more surviving daughters per generation than its neighbours. Would its
share keep rising by the same number of percentage points each generation?`,
      explanation: `The advantage multiplies the ratio of that family to its neighbours. Early on it applies to very few
cells. Later it applies to many, and eventually there are few neighbours left to displace.`,
    },
    {
      kind: 'text',
      md: `**The age curve, and what it tells you.** In 1954 Peter Armitage and Richard Doll took up an observation of
Nordling's, that cancer death rates rise roughly with the **sixth power of age** between 25 and 74, and tested it.
Their fitted exponents ran from 4.97 to 6.48 for cancers of the oesophagus, stomach, colon, rectum and pancreas.

Here is why a power law is the signature of multiple hits. Suppose a cell needs $k$ rare changes, one after another in
the same lineage, each arriving at constant rate $u$ per year. The chance that all $k$ have happened in order by age
$t$ is roughly

$$P(t) \\approx \\frac{(ut)^k}{k!}$$

and the incidence, the rate at which new cases appear, is its derivative:

$$I(t) \\approx \\frac{k\\,u^k t^{k-1}}{k!} \\propto t^{k-1}.$$

An exponent of 6 therefore implies about **7** steps. Armitage and Doll said their data accorded with 6 or 7
successive changes, and immediately added the caveat that this does not prove a seven-stage process: fewer stages,
one of which speeds up with age, would fit the same curve. Lung, bladder, prostate, breast, ovary and cervix do not
follow the sixth-power pattern at all, which they attributed to exposures that change over a lifetime, such as
smoking and hormones.

Retinoblastoma, a childhood eye cancer, needs as few as one or two hits, and it appears in children. The number of
required changes and the age of onset are the same fact seen twice.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A cancer is not one event but a sequence in a single lineage, which is why the age curve is a power law
rather than a straight line, and why the exponent is a (crude) reading of the number of steps.`,
    },
    {
      kind: 'text',
      md: `**The defences, and the hallmarks.** Everything a cell must acquire to become a cancer corresponds to a
defence it has to get round: apoptosis (Level 4) is a tripwire that kills a cell with damaged DNA or the wrong
signals; the limit on how many times a cell can divide closes another route; the immune system patrols; and tissue
architecture physically keeps cells in place.

Hanahan and Weinberg's **hallmarks of cancer** organise this. The 2000 paper listed six: sustaining proliferative
signalling, evading growth suppressors, resisting cell death, enabling replicative immortality, inducing
angiogenesis (growing a blood supply), and activating invasion and metastasis. The 2011 version added altered
metabolism and evasion of the immune system as hallmarks, plus genome instability and inflammation as *enabling
characteristics* (they do not help the tumour directly; they supply what the hallmarks need). The 2022 update
proposed four more: unlocking phenotypic plasticity, non-mutational epigenetic reprogramming, polymorphic
microbiomes, and senescent cells.

Treat the hallmarks as a well-organised checklist of what has to be true, not as a theory with parameters. The
checklist grows as the field finds more things that have to be true.`,
    },
    {
      kind: 'text',
      md: `**Immune evasion, concretely.** The two immune topics of this unit supply the mechanism behind one
hallmark. A tumour that presents itself as damaged-but-friendly tissue recruits regulatory T cells, which are
enriched to 20-30% of the helper (CD4) T cells inside a tumour against 5-10% elsewhere. Drugs that interfere with
this are now standard practice, and the Foxp3 degradation experiments are an attempt to weaken the brake cells inside
a tumour without releasing the brakes everywhere else.`,
    },
    {
      kind: 'text',
      md: `**How much is bad luck? A fight about a correlation.** In 2015 Cristian Tomasetti and Bert Vogelstein
compared 31 tissue types and found that the lifetime number of stem cell divisions in a tissue correlates with the
lifetime risk of cancer in that tissue, at a rank correlation of 0.81, which they read as about 65% of the variation
in risk **among tissues** being explained by division number alone, and therefore attributable to replication errors
rather than environment or heredity.

Song Wu and Yusuf Hannun answered that extrinsic risk factors contribute more than 70-90% of risk for most common
cancers, with only 10-30% attributable to intrinsic random mutation, and pointed out that the correlation also holds
against total cell divisions, so stem cells specifically are not established as the cause.

Both can be right, because they are answering different questions. "Why is colon cancer commoner than brain cancer?"
is a question about variation among tissues. "Why does this population get three times as much colon cancer as that
one?" is a question about variation within a tissue, and division counts do not vary between populations. Confusing
explained variance in one comparison with cause in another is the commonest statistical error in this literature.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `$r = 0.81$ means $r^2 = 0.66$: two thirds of the **variance across tissues**, in a sample of 31 tissues,
on log axes. It says nothing about what fraction of any individual's cancer risk is unavoidable, and nothing about
whether stem cell divisions cause the cancers rather than tracking something else that does.`,
    },
    {
      kind: 'text',
      md: `**Cancer as a failure of coordination (one framing).** The account above is cell-centred: mutations
accumulate, selection acts, a lineage escapes. There is a second framing that this level's earlier topics make
natural: a tumour is a tissue that has lost the signals which tell its cells what to be and where to stop.

The framing has experimental support of its own. Tumour cells are typically **depolarised** relative to normal cells,
as the bioelectric topic described for proliferating tissue generally. In frog embryos, Brook Chernet and Michael
Levin made tumour-like growths by injecting oncogenes, and then hyperpolarised cells **far away from** the injection
site by expressing a potassium channel there; tumour incidence fell by roughly a third (about 35% for one oncogene
and 29% for another, with similar reductions from raising chloride). The suppression needed the cells' own chloride
channel and a histone deacetylase, so it is a signalling effect and not a direct electrical one on the tumour cells.

Levin reads this as cells reverting to a single-cell scale of goals, the shrunken cognitive light cone of the
collective-intelligence topic. Keep the layers separate: the measurement is that distant membrane voltage changes
tumour incidence in a frog embryo by tens of percent, and the paper's own percentages differ between text and figure
legends. Whether "the cells stopped being part of the collective" is a better description than "a signalling pathway
was perturbed" is the same open question as in that topic.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Mutations are necessary and not sufficient. Normal tissue is full of mutant clones that never become cancer:
in sun-exposed eyelid skin from middle-aged people, Martincorena and colleagues (2015) found that 18 to 32% of
physiologically normal cells already carried a positively selected driver mutation. And the same oncogene can produce a
tumour or nothing depending on the tissue it lands in. The genetic account explains the variation; the tissue context
sets the odds.`,
    },
    {
      kind: 'text',
      md: `Level 9 returns to this as a case study in targeted therapy and resistance, where somatic evolution becomes
the enemy of the treatment: a drug that kills 99.9% of a tumour's cells is also a selection pressure applied to the
remaining 0.1%. The next topic takes the other failure mode of a cell collective, in which nothing defects and
everything slowly loses coordination.`,
    },
  ],
  worked: {
    problem: `(a) If cancer incidence rises as $t^{k-1}$ and the measured exponent is 6, how many steps $k$ does the
Armitage-Doll model imply? (b) By what factor should incidence rise between ages 40 and 70 on that curve?
(c) A driver mutation gives a clone a 0.4% growth advantage per division. How many divisions does it take for that
clone to double its share of the tissue? (d) What does the comparison of (b) and (c) tell you about the time course?`,
    steps: [
      '(a) $k - 1 = 6$, so $k = 7$.',
      '(b) $(70/40)^6 = 1.75^6 \\approx 28.7$, nearly thirtyfold.',
      '(c) $1.004^n = 2$ gives $n = \\ln 2 / \\ln 1.004 \\approx 174$ divisions.',
      '(d) Each step needs hundreds of divisions of the preceding clone, and the steps must happen in the same lineage, one after another. Seven such waits take decades, and the incidence curve measures the waiting, not the growth.',
    ],
    answer: `Seven steps, a roughly thirtyfold rise in incidence from 40 to 70, and about 174 divisions for one driver
to double its clone. The arithmetic also shows why early detection changes so much: by the time a tumour is
detectable the first driver is typically 20 to 30 years old, and metastasis, the event that kills, comes only a few
years before death.`,
  },
  problems: [
    {
      id: 'incidence-ratio',
      make(rng) {
        const exponent = rng.pick([4, 5, 6, 7])
        const age1 = rng.pick([30, 40, 50])
        const age2 = rng.pick([60, 70, 80])
        const ratio = (age2 / age1) ** exponent
        return {
          kind: 'numeric',
          prompt: `Cancer incidence in a tissue rises as age to the power ${exponent}. By what factor does it rise
between ages ${age1} and ${age2}?`,
          answer: ratio,
          unit: '×',
          solution: `$(${age2}/${age1})^{${exponent}} =$ ${num(ratio)}.`,
        }
      },
    },
    {
      id: 'steps-from-exponent',
      make(rng) {
        const steps = rng.pick([2, 3, 5, 6, 7])
        const exponent = steps - 1
        return {
          kind: 'numeric',
          prompt: `In the Armitage-Doll multistage model, incidence rises as $t^{k-1}$ for $k$ required changes. A
cancer's age-incidence curve has an exponent of ${exponent}. How many changes does that imply?`,
          answer: steps,
          unit: 'changes',
          solution: `$k - 1 = ${exponent}$, so $k = ${steps}$. Armitage and Doll warned that the inference is not
tight: a model with fewer stages, one of which accelerates with age, fits the same data.`,
        }
      },
    },
    {
      id: 'driver-advantage',
      make(rng) {
        const advantage = rng.pick([0.1, 0.2, 0.4, 1])
        const fold = rng.pick([2, 10, 100])
        const divisions = Math.log(fold) / Math.log(1 + advantage / 100)
        return {
          kind: 'numeric',
          prompt: `A driver mutation gives a clone a ${advantage}% growth advantage per division. How many divisions
does it take for the clone to grow ${fold}-fold relative to its neighbours?`,
          answer: divisions,
          unit: 'divisions',
          solution: `$(1 + ${advantage / 100})^n = ${fold}$, so $n = \\ln ${fold} / \\ln ${1 + advantage / 100}
\\approx$ ${num(divisions)} divisions.`,
          hint: 'Compound growth: take logs.',
        }
      },
    },
    {
      id: 'hit-probability',
      make(rng) {
        const rate = rng.pick([1e-6, 1e-5, 1e-4])
        const years = rng.pick([30, 50, 70])
        const k = rng.pick([2, 3, 4])
        const factorial = [1, 1, 2, 6, 24][k]
        const p = (rate * years) ** k / factorial
        return {
          kind: 'numeric',
          prompt: `A cell lineage needs ${k} changes, one after another, each arriving at a rate of ${num(rate)} per year.
Using $P \\approx (ut)^k/k!$ (the $k!$ is there because the changes must come in order), what is the chance that all
${k} have occurred in one lineage after ${years} years?`,
          answer: p,
          solution: `$ut = ${plain(rate)} \\times ${years} = ${plain(rate * years)}$, so
$P \\approx (${plain(rate * years)})^{${k}}/${factorial} =$ ${num(p)}. Multiply by the number of cells at risk in the
tissue, often $10^8$ or more, to get an expected number of cases.`,
        }
      },
    },
    {
      id: 'variance-explained',
      make(rng) {
        const r = rng.pick([0.6, 0.7, 0.81, 0.9])
        const r2 = r * r
        return {
          kind: 'numeric',
          prompt: `Lifetime stem cell divisions and lifetime cancer risk across tissues correlate with $r = ${r}$.
What fraction of the variation across tissues does that correlation account for?`,
          answer: r2,
          solution: `$r^2 = ${r}^2 =$ ${num(r2)}. Note what the quantity is: variance in a comparison **between
tissues**, not the share of any person's risk that is unavoidable.`,
        }
      },
    },
    {
      id: 'oncogene-vs-suppressor',
      make(rng) {
        const case_ = rng.pick([
          {
            text: 'A gene normally halts the cell cycle when DNA is damaged. A tumour has lost both copies.',
            right: 'A tumour suppressor: loss of function, and both copies must go, which is why inheriting one broken copy raises risk so much.',
          },
          {
            text: 'A gene normally relays a growth signal only when a hormone is present. A tumour has one copy mutated so that it signals constantly.',
            right: 'An oncogene: gain of function in one copy is enough.',
          },
        ])
        const options = [
          case_.right,
          'A tumour suppressor: loss of function, and both copies must go, which is why inheriting one broken copy raises risk so much.',
          'An oncogene: gain of function in one copy is enough.',
          'A passenger mutation: it has no effect on the clone\'s growth.',
          'An enabling characteristic rather than a driver gene.',
        ].filter((option, index) => index === 0 || option !== case_.right)
        return {
          kind: 'choice',
          prompt: `${case_.text} Which is it?`,
          options,
          correct: 0,
          solution:
            'Accelerators break by being switched on (one hit); brakes break by being removed (two hits). The arithmetic of how many hits a cancer needs follows from the mix.',
        }
      },
    },
    {
      id: 'bad-luck-statistics',
      make() {
        return {
          kind: 'choice',
          prompt: 'The division-number correlation accounts for about 65% of the variation in cancer risk across 31 tissues. Which conclusion follows?',
          options: [
            'Tissues whose stem cells divide more tend to get more cancer, which explains much of the difference between tissues; it does not say what share of an individual\'s risk is avoidable.',
            'About 65% of cancers are unavoidable bad luck.',
            'Environmental exposures account for at most 35% of cancer cases.',
            'Reducing stem cell division rates by 65% would prevent two thirds of cancers.',
          ],
          correct: 0,
          solution:
            'Explained variance in a between-tissue comparison is not a share of individual risk, and a correlation across 31 tissues does not establish the mechanism. Wu and Hannun\'s reanalysis put extrinsic contributions above 70-90% for most common cancers.',
        }
      },
    },
    {
      id: 'somatic-evolution-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the usual sequence of somatic evolution in a tissue in order.',
          items: [
            'A dividing cell acquires a mutation that slightly increases its rate of division or survival',
            'Its descendants slowly expand as a clone, outcompeting neighbouring lineages over years',
            'Within the larger clone, a further driver mutation appears and expands in turn',
            'After several such rounds, the lineage ignores tissue signals, resists cell death and recruits a blood supply',
            'Cells acquire the ability to leave the tissue and grow elsewhere, which happens late and causes most deaths',
          ],
          solution:
            'Each round needs a mutation in a cell of the previous clone, so the bigger the clone, the faster the next step arrives. This is why the process accelerates and why most of the decades are spent in the early rounds.',
        }
      },
    },
  ],
  media: ['mitosis-cho-cell'],
  sources: [
    {
      title: 'Armitage & Doll (1954), "The age distribution of cancer and a multi-stage theory of carcinogenesis", British Journal of Cancer 8:1-12',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2410148',
      detail:
        'Death rate rising with about the sixth power of age between ages 25 and 74 (after Nordling); regression coefficients 4.97-6.48 for oesophagus, stomach, colon, rectum and pancreas in men, and stomach, colon, rectum and pancreas in women; lung, bladder and prostate in men and lung, breast, ovary, cervix and corpus uteri in women diverge, attributed to exposures varying over a lifetime; data "accord with the theory that 6 or 7 successive changes in the cell are necessary", with the explicit caveat that fewer stages, one accelerating with age, would fit equally.',
    },
    {
      title: 'Wikipedia, "Armitage-Doll multistage model of carcinogenesis"',
      url: 'https://en.wikipedia.org/wiki/Armitage%E2%80%93Doll_multistage_model_of_carcinogenesis',
      detail: 'Number of stages in the original paper typically between 5 and 7; retinoblastoma can emerge from as few as 1 or 2 mutations.',
    },
    {
      title: 'Vogelstein et al. (2013), "Cancer genome landscapes", Science 339:1546-1558',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/3749880',
      detail:
        'An average of 33 to 66 genes with subtle protein-altering somatic mutations in common solid tumours; a typical tumour contains 2 to 8 driver mutations, accumulated over 20-30 years; ~140 driver genes, of which 125 found through point mutations (71 tumour suppressors, 54 oncogenes) and 138 including amplification or homozygous deletion; each driver mutation confers a selective growth advantage of about 0.4%; decades to a metastatic cancer, with metastasis only a few years before death.',
    },
    {
      title: 'Wikipedia, "The Hallmarks of Cancer"',
      url: 'https://en.wikipedia.org/wiki/The_Hallmarks_of_Cancer',
      detail:
        'Hanahan & Weinberg, Cell 100:57-70 (2000): six hallmarks. Hanahan & Weinberg, Cell 144:646-674 (2011): adds altered metabolism and immune evasion as hallmarks plus genome instability and inflammation as enabling characteristics. Hanahan, Cell 189:2254-2277 (2026): synthesis of the framework and co-targeting of hallmarks.',
    },
    {
      title: 'Abcam, "Emerging hallmarks of cancer" (summary of Hanahan 2022, "Hallmarks of Cancer: New Dimensions", Cancer Discovery 12:31-46)',
      url: 'https://www.abcam.com/en-us/technical-resources/guides/cancer-hallmarks/emerging-hallmarks',
      detail: 'The four additions proposed in 2022: unlocking phenotypic plasticity, non-mutational epigenetic reprogramming, polymorphic microbiomes, senescent cells.',
    },
    {
      title: 'Tomasetti & Vogelstein (2015), "Variation in cancer risk among tissues can be explained by the number of stem cell divisions", Science 347:78-81',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4446723/',
      detail:
        '31 tissue types; Spearman rho 0.81 between lifetime stem cell divisions and lifetime cancer risk (Pearson 0.804, CI 0.63-0.90); about 65% (CI 39-81%) of the differences in risk among tissues explained; classification into 22 replicative (R) and 9 deterministic (D) tumour types.',
    },
    {
      title: 'Wu & Hannun (2016), "The importance of extrinsic factors in the development of cancers", Molecular & Cellular Oncology',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4909422',
      detail:
        'Response to Tomasetti & Vogelstein: extrinsic risk factors contribute more than 70-90% to most common cancers, with only 10-30% attributable to intrinsic random mutation; the same correlation holds against total tissue cell divisions, so stem cell divisions alone do not establish causation; supported by geographic and migration patterns, SEER trends, mutational signatures and modelling.',
    },
    {
      title: 'Chernet & Levin (2014), "Transmembrane voltage potential of somatic cells controls oncogene-mediated tumorigenesis at long-range", Oncotarget 5:3287',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4102810',
      detail:
        'Xenopus tadpoles injected with Xrel3, Gli1 or KRAS G12D form tumour-like growths with hypoxia, acidity and enlarged nuclei. Hyperpolarising distant non-tumour cells by expressing Kv1.5 reduced Xrel3 tumours by about 35% and Gli1 tumours by about 29%; 70 mM chloride reduced KRAS tumours by about 31-38%; blocking CLIC1 removed the chloride effect while CLIC1 overexpression lowered incidence by about 44%; dominant-negative HDAC1 blocked suppression and raised incidence about 36%; butyrate from gut bacteria proposed as the link, with antibiotics raising tumours 26-32%. Percentages differ between text and figure legends (e.g. 34.9% vs 39.4% for Kv1.5/Xrel3).',
    },
    {
      title: 'Martincorena et al. (2015), "High burden and pervasive positive selection of somatic mutations in normal human skin", Science 348:880-886',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25999502/',
      detail:
        'Ultradeep sequencing of 74 cancer genes in normal sun-exposed eyelid epidermis: 2-6 mutations per megabase per cell; positively selected driver mutations in 18-32% of normal skin cells, about 140 driver mutations per cm², in physiologically normal epidermis.',
    },
    {
      title: 'Wikipedia, "Regulatory T cell"',
      url: 'https://en.wikipedia.org/wiki/Regulatory_T_cell',
      detail: 'Tregs 5-10% of mature CD4 T cells, rising to 20-30% of the CD4 population in tumour microenvironments; high tumour Treg numbers predict worse prognosis in several cancers.',
    },
  ],
}

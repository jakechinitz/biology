import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * Cell therapy: CAR-T.
 *
 * Local constants with sources (full citations in `sources`):
 * - ELIANA (Maude 2018): 75 infused, 81% remission within 3 months, EFS 73%/50% at 6/12 months, OS 90%/76%,
 *   CRS 77% (47% grade 3-4), neurologic events 40%, median persistence in blood 168 days,
 *   median dose 3.1e6 transduced viable T cells/kg, median 45 days enrolment to infusion.
 * - 2025 US list prices (wholesale acquisition cost), HMPI 2026: Kymriah $593,533 ... Tecartus $462,000.
 * - Mackensen 2022: five SLE patients, 1e6 CAR T cells/kg, DORIS remission at 3 months, B cells back at 110 ± 32 days.
 * - Müller 2024: 15 patients (8 SLE, 3 myositis, 4 systemic sclerosis), fludarabine + cyclophosphamide preconditioning.
 */
const ELIANA_INFUSED = 75
const ELIANA_REMISSION = 0.81
const ELIANA_DOSE_PER_KG = 3.1e6

/** Approved CAR-T products as of 2026, with FDA approval date and target (Wikipedia, "Chimeric antigen receptor T cell"). */
const PRODUCTS = [
  { name: 'Kymriah (tisagenlecleucel)', year: 2017, target: 'CD19', costim: '4-1BB' },
  { name: 'Yescarta (axicabtagene ciloleucel)', year: 2017, target: 'CD19', costim: 'CD28' },
  { name: 'Tecartus (brexucabtagene autoleucel)', year: 2020, target: 'CD19', costim: 'CD28' },
  { name: 'Breyanzi (lisocabtagene maraleucel)', year: 2021, target: 'CD19', costim: '4-1BB' },
  { name: 'Abecma (idecabtagene vicleucel)', year: 2021, target: 'BCMA', costim: '4-1BB' },
  { name: 'Carvykti (ciltacabtagene autoleucel)', year: 2022, target: 'BCMA', costim: '4-1BB' },
  { name: 'Aucatzyl (obecabtagene autoleucel)', year: 2024, target: 'CD19', costim: '4-1BB' },
]

/** CAR parts, for the matching problem. */
const CAR_PARTS = [
  { part: 'The antigen-binding head (an antibody fragment)', job: 'grips a protein on the surface of the target cell, with no help from MHC' },
  { part: 'The hinge and transmembrane segment', job: 'holds the binding head at the right distance and anchors the receptor in the membrane' },
  { part: 'The CD3ζ signalling tail', job: 'is the part of the natural T cell receptor that tells the cell "target engaged, start killing"' },
  { part: 'The co-stimulatory domain (CD28 or 4-1BB)', job: 'supplies the second signal a T cell needs to divide and persist rather than shut down' },
]

export const cellTherapy: Topic = {
  id: 'l8-cell-therapy',
  level: 8,
  unit: 'drugs',
  title: 'Cell therapy: CAR-T and beyond',
  summary:
    'Take a patient\'s T cells, give them a synthetic receptor with a lentivirus, grow them and put them back: a drug that divides inside the patient, with 81% remissions, 77% cytokine release syndrome and a half-million-dollar price.',
  prereqs: ['l8-gene-delivery', 'l6-immune'],
  minutes: 22,
  why: `Imagine signing up for a treatment and then waiting while the treatment itself is made from your cells.
What happens during the wait matters when you read the results. Follow the people in the trial as
carefully as the cells.`,
  body: [
    {
      kind: 'text',
      md: `Here is the whole treatment, as it happens.

A patient with leukaemia sits for a few hours attached to a machine that takes blood out of one arm, spins out the
white cells, and returns the rest. The bag of white cells is shipped to a facility. There, **T cells** (the
immune system's killers from Level 6, which normally recognise fragments of protein displayed on other cells) are
isolated and infected with a lentivirus carrying one synthetic gene. The cells are then expanded in culture,
frozen, tested and shipped back; for the first approved product that manufacturing takes about **22 days**. In the
trial that led to that approval, the median time from enrolment to infusion was **45 days**.

Before the cells go in, the patient is given chemotherapy to make room, which is called **lymphodepletion**. Then
the modified cells are infused, usually from a single bag, in under an hour. Over the next week the patient's
temperature climbs, their blood pressure may fall, and they may end up in intensive care. That is the drug working:
the cells are dividing and killing, and the signalling molecules they release are what makes the patient ill.`,
    },
    {
      kind: 'media',
      id: 'neutrophil-phagocytosis-mrsa-niaid',
      caption:
        'Real microscopy footage of a human white blood cell (a neutrophil, part of the innate system, not a T cell) engulfing bacteria. Compare that with how a T cell kills by touching a target and triggering it to die rather than by swallowing it.',
    },
    {
      kind: 'text',
      md: `## What the synthetic gene encodes

A **chimeric antigen receptor (CAR)** is a single protein stitched together from parts of several others, which is
what *chimeric* means. It has four regions:

| Region | What it is | What it does |
|---|---|---|
| Binding head | an antibody fragment (a single-chain variable fragment, scFv) | grips a chosen protein on the target cell's surface |
| Hinge | a short extracellular spacer | sets the distance |
| Transmembrane segment | a hydrophobic helix, as in Level 1 | anchors the receptor in the membrane |
| Signalling tail | CD3ζ, the signalling chain of the real T cell receptor, plus a co-stimulatory domain (CD28 or 4-1BB) | tells the T cell to kill, divide and persist |

The point of the design is that it fuses an **antibody's way of seeing** with a **T cell's way of acting**. From
Level 6, a normal T cell receptor reads short protein fragments held up by another cell; the surface protein that
holds them up is called **MHC**, and a T cell receptor can see nothing that is not sitting in its groove. Tumours
routinely stop holding fragments up, which makes them invisible. A CAR binds a surface protein directly, so that
escape route is closed.

Generations are counted by the tail: first generation was CD3ζ alone and worked poorly, second generation added one
co-stimulatory domain (this is what every approved product uses), third adds more, fourth also makes a cytokine.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A CAR gives a killer cell an antibody's eyes. Its cost is that it can only see surface proteins, so the
target has to be a protein that the cancer carries and the tissues you need do not.`,
    },
    {
      kind: 'text',
      md: `## Why CD19

The first and still most used target is **CD19**, a protein on the surface of B cells (the antibody-making
lymphocytes of Level 6). It is not tumour-specific at all: it is on essentially every B cell, healthy or malignant.
That is tolerable because a person can live without B cells, topped up with injected antibodies. Every CAR-T product
on the FDA's list of approved cell and gene therapies, checked against that list in December 2026, targets either CD19
or **BCMA**, another protein of the B-cell lineage. Nine years after the first approval the set of usable targets is
still those two, which says more about how hard target choice is than about how hard the engineering is.

| Product | Approved | Target | Co-stimulatory domain |
|---|---|---|---|
| Kymriah (tisagenlecleucel) | 2017 | CD19 | 4-1BB |
| Yescarta (axicabtagene ciloleucel) | 2017 | CD19 | CD28 |
| Tecartus (brexucabtagene autoleucel) | 2020 | CD19 | CD28 |
| Breyanzi (lisocabtagene maraleucel) | 2021 | CD19 | 4-1BB |
| Abecma (idecabtagene vicleucel) | 2021 | BCMA | 4-1BB |
| Carvykti (ciltacabtagene autoleucel) | 2022 | BCMA | 4-1BB |
| Aucatzyl (obecabtagene autoleucel) | 2024 | CD19 | 4-1BB |`,
    },
    {
      kind: 'text',
      md: `## What it does, in numbers

The registration trial of the first product (ELIANA) treated children and young adults whose B-cell acute
lymphoblastic leukaemia had come back or never responded. Of 92 enrolled, **75 were infused**, at a median dose of
$3.1 \\times 10^6$ engineered T cells per kilogram of body weight.

- **81%** (95% CI 71-89) were in remission within three months.
- Every patient in remission had no detectable disease by a sensitive flow-cytometry test.
- Event-free survival was **73% at 6 months** and **50% at 12 months**; overall survival **90%** and **76%**.
- The cells could be found in the blood for a median of **168 days**, and in some patients for 20 months.

Read the third line against the first. An 81% remission rate with 50% event-free survival at one year is a real
result and not a cure for half the patients. This is a general habit worth building: response rate and durability
are different numbers, and the second one is the one that matters.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**ELIANA: 75 patients infused, 81% remission within 3 months, 50% event-free at 12 months. Cytokine release
syndrome in 77% (47% grade 3-4), neurologic events in 40%.** The dose is about $3 \\times 10^6$ cells per kg, roughly
$10^8$ cells for a small child.`,
    },
    {
      kind: 'check',
      prompt: `A headline gives the fraction of treated patients who responded. Someone else divides the same response
count by everyone enrolled. Why might the second number be smaller?`,
      explanation: `Some enrolled patients may never have received the cells. The first fraction describes outcomes among
recipients. The second includes the difficulty of getting from enrolment to treatment. Check who entered
the denominator.`,
    },
    {
      kind: 'text',
      md: `## The toxicity is the mechanism

**Cytokine release syndrome (CRS)** is what happens when a large number of T cells are activated at once: they
release signalling proteins (cytokines) that cause fever, low blood pressure and organ stress. In ELIANA it occurred
in **77%** of patients, was grade 3 or 4 in **47%**, began a median of 3 days after infusion, and was treated in 37%
with tocilizumab, an antibody against the receptor for the cytokine IL-6. (That treatment is itself a nice closing of
the loop: an antibody drug used to dial down a cell drug.) **Neurologic events** occurred in 40%, grade 3 in 13%.

Note what this means. Unlike a small molecule, you cannot stop the dose: the drug is alive and dividing. Management
is about blocking the cytokines, not clearing the agent.`,
    },
    {
      kind: 'text',
      md: `## Why it costs what it costs

Every other drug in this level is made in bulk: one fermenter run of an antibody serves thousands of patients. A
CAR-T product is **autologous**, made from the patient's own cells, so there is one batch per person, with its own
shipping, release testing and failure risk. There are no economies of scale in the usual sense; the cost of goods
falls only if the process itself gets shorter or more automated.

US list prices (wholesale acquisition cost) in 2025 ran from about **\\$462,000 to \\$594,000** per infusion, and that
excludes the hospital stay, the lymphodepleting chemotherapy and the management of CRS.

Two directions out of this, both active as of 2026:

- **Allogeneic ("off the shelf") cells** from a healthy donor, made in large batches. The difficulty is that donor
  T cells attack the recipient and the recipient rejects them, so more editing is needed.
- **In vivo CAR-T**: deliver the CAR gene or its mRNA to T cells inside the patient, which removes manufacturing
  altogether. Shown in mice with T-cell-targeted lipid nanoparticles, and early clinical studies were reported at
  the 2025 American Society of Hematology meeting.`,
    },
    {
      kind: 'text',
      md: `## The surprise: autoimmune disease

In 2022 a German group treated five patients with severe, drug-refractory **systemic lupus erythematosus**, a disease
in which the immune system attacks the patient's own DNA and tissues, with CD19 CAR-T at $1 \\times 10^6$ cells per kg
after the usual lymphodepletion. All five reached remission by three months, autoantibodies disappeared, and the
remissions held without drugs.

The detail that makes it interesting: B cells came back, a mean of **110 ± 32 days** after the infusion, and the
patients stayed well. The returning B cells were naive ones with unswitched receptors. The treatment had not simply
removed B cells; it had removed the selected, autoreactive population and allowed the repertoire to be rebuilt. A
later series followed **15 patients** for up to two years with similar results: 8 with lupus, 3 with inflammatory
myositis (in which the immune system attacks muscle) and 4 with systemic sclerosis (in which it drives skin and
internal organs to scar).

That is a different theory of cure from oncology: not "kill every malignant cell", but "reset a mis-selected
repertoire". If it holds up in randomised trials, the market logic also inverts, because autoimmune disease is
common and oncology indications are rare.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Case series of five and fifteen patients, however striking, are not trials: there is no control group, the
patients were selected, and follow-up is short. The honest summary as of 2026 is a strong signal in autoimmunity
awaiting randomised evidence.`,
    },
  ],
  worked: {
    problem: `A 20 kg child is to receive a CAR-T dose of $3.1 \\times 10^6$ engineered cells per kilogram. The
manufacturing run starts from $2 \\times 10^7$ T cells, of which 30% are successfully transduced by the lentivirus.
(a) What is the total dose? (b) How many doublings of the transduced cells are needed to reach it?`,
    steps: [
      '(a) Dose: $3.1 \\times 10^6 \\times 20 = 6.2 \\times 10^7$ cells.',
      '(b) Transduced starting cells: $2 \\times 10^7 \\times 0.30 = 6 \\times 10^6$.',
      'Fold expansion needed: $6.2 \\times 10^7 / 6 \\times 10^6 \\approx 10.3$.',
      'Doublings: $\\log_2(10.3) \\approx 3.4$, so four doublings is enough.',
    ],
    answer: `About $6.2 \\times 10^7$ cells, reached in roughly 3.4 doublings (call it four). T cells divide about once
a day in culture under stimulation, which is why the culture step is days rather than months, and why most of the
45-day vein-to-vein time is shipping, testing and scheduling rather than growth.`,
  },
  problems: [
    {
      id: 'total-cell-dose',
      make(rng) {
        const weight = rng.pick([15, 20, 25, 60, 80])
        const perKg = rng.pick([1e6, 2e6, ELIANA_DOSE_PER_KG])
        const total = weight * perKg
        return {
          kind: 'numeric',
          prompt: `A CAR-T product is dosed at ${num(perKg)} engineered cells per kilogram of body weight. What is the total dose
for a ${weight} kg patient?`,
          answer: total,
          unit: 'cells',
          tolerance: 0.02,
          solution: `$${fmt(perKg)} \\times ${weight} = ${fmt(total)}$ cells.`,
        }
      },
    },
    {
      id: 'expansion-doublings',
      make(rng) {
        const startMillions = rng.pick([2, 5, 10, 20])
        const transduced = rng.pick([0.2, 0.3, 0.5])
        const target = rng.pick([5e7, 1e8, 2e8])
        const start = startMillions * 1e6 * transduced
        const doublings = Math.log2(target / start)
        return {
          kind: 'numeric',
          prompt: `A manufacturing run starts with ${startMillions} million T cells, of which ${transduced * 100}% are successfully
transduced. The dose needs ${num(target)} engineered cells. How many doublings of the transduced cells are required?`,
          answer: doublings,
          unit: 'doublings',
          tolerance: 0.05,
          hint: 'Fold expansion first, then take a base-2 logarithm.',
          solution: `Transduced cells: $${startMillions} \\times 10^6 \\times ${transduced} = ${fmt(start)}$.
Fold expansion: $${fmt(target)} / ${fmt(start)} = ${fmt(target / start)}$.
Doublings: $\\log_2(${fmt(target / start)}) = ${fmt(doublings)}$.`,
        }
      },
    },
    {
      id: 'remission-count',
      make(rng) {
        const patients = rng.pick([40, 60, 75, 120])
        const rate = rng.pick([0.4, 0.5, 0.81])
        const count = Math.round(patients * rate)
        return {
          kind: 'numeric',
          prompt: `A trial infuses ${patients} patients and ${rate * 100}% reach remission. How many patients is that?`,
          answer: count,
          unit: 'patients',
          tolerance: 0.02,
          solution: `$${patients} \\times ${rate} = ${fmt(patients * rate)}$, i.e. ${count} patients.`,
        }
      },
    },
    {
      id: 'crs-counts',
      make(rng) {
        const percent = rng.pick([77, 47, 40, 13])
        const count = Math.round((ELIANA_INFUSED * percent) / 100)
        return {
          kind: 'numeric',
          prompt: `In the ELIANA trial ${ELIANA_INFUSED} patients were infused, and ${percent}% had a particular adverse event. How many
patients is that, to the nearest whole patient?`,
          answer: count,
          unit: 'patients',
          tolerance: 0.03,
          solution: `$${ELIANA_INFUSED} \\times ${percent / 100} = ${fmt((ELIANA_INFUSED * percent) / 100)}$, i.e. ${count} patients.`,
        }
      },
    },
    {
      id: 'remission-vs-durability',
      make(rng) {
        const infused = rng.pick([75, 100, 150])
        const remission = Math.round(infused * ELIANA_REMISSION)
        const eventFree = Math.round(infused * 0.5)
        const relapsedOrWorse = remission - eventFree
        return {
          kind: 'numeric',
          prompt: `Of ${infused} patients infused, 81% reach remission within three months, and 50% are event-free at 12 months.
How many patients reached remission but were no longer event-free at 12 months?`,
          answer: relapsedOrWorse,
          unit: 'patients',
          tolerance: 0.1,
          hint: 'Count both groups as numbers of patients, then subtract.',
          solution: `Remission: $${infused} \\times 0.81 \\approx ${remission}$. Event-free at 12 months: $${infused} \\times 0.5 = ${eventFree}$.
Difference: ${remission} − ${eventFree} = ${relapsedOrWorse} patients. Response rate and durability are different
numbers; the second is the one that decides whether a treatment is a cure.`,
        }
      },
    },
    {
      id: 'cost-arithmetic',
      make(rng) {
        const price = rng.pick([462000, 503580, 555310, 593533])
        const patients = rng.pick([50, 200, 1000])
        const total = price * patients
        return {
          kind: 'numeric',
          prompt: `A CAR-T product has a list price of ${price.toLocaleString('en-US')} dollars per infusion. What is the total list cost of treating ${patients}
patients?`,
          answer: total,
          unit: 'dollars',
          tolerance: 0.02,
          solution: `$${fmt(price)} \\times ${patients} = ${fmt(total)}$. Because each dose is one bespoke batch, this cost does
not fall much with volume, which is the structural difference from an antibody made in a bioreactor.`,
        }
      },
    },
    {
      id: 'car-part-job',
      make(rng) {
        const index = rng.int(0, CAR_PARTS.length - 1)
        const target = CAR_PARTS[index]
        const others = rng.shuffle(CAR_PARTS.filter((_, i) => i !== index)).slice(0, 3)
        const options = rng.shuffle([target, ...others])
        return {
          kind: 'choice',
          prompt: `In a chimeric antigen receptor, which part ${target.job}?`,
          options: options.map((option) => option.part),
          correct: options.indexOf(target),
          solution: `${target.part} ${target.job}.`,
        }
      },
    },
    {
      id: 'why-car-beats-tcr',
      make() {
        return {
          kind: 'choice',
          prompt: 'What is the main advantage of a chimeric antigen receptor over a natural T cell receptor?',
          options: [
            'It binds a protein on the target cell\'s surface directly, so the tumour cannot hide by stopping presentation of peptides on MHC.',
            'It allows the T cell to recognise targets inside the target cell, which a T cell receptor cannot do.',
            'It makes the T cell divide without any signal from the target.',
            'It removes the need for the T cell to touch the target cell at all.',
          ],
          correct: 0,
          solution:
            'A T cell receptor only sees peptides presented on MHC, and tumours commonly downregulate presentation. A CAR binds a surface protein directly. The price is that only surface proteins can be targeted, which is why every approved product aims at CD19 or BCMA.',
        }
      },
    },
    {
      id: 'manufacturing-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of autologous CAR-T manufacturing and treatment in order.',
          items: [
            'White cells are collected from the patient\'s blood and T cells isolated',
            'A lentivirus delivers the CAR gene and integrates it into the T cells\' chromosomes',
            'The engineered cells are grown for days, then frozen and released by testing',
            'The patient is given lymphodepleting chemotherapy',
            'The cells are infused and expand inside the patient, often causing cytokine release syndrome',
          ],
          solution:
            'Collect, transduce, expand and test, lymphodeplete, infuse. The median enrolment-to-infusion time in the first registration trial was 45 days, most of it logistics rather than cell growth.',
        }
      },
    },
    {
      id: 'product-target',
      make(rng) {
        const product = rng.pick(PRODUCTS)
        const options = ['CD19', 'BCMA', 'HER2', 'PD-1']
        return {
          kind: 'choice',
          prompt: `Which protein does ${product.name}, approved in ${product.year}, target?`,
          options,
          correct: options.indexOf(product.target),
          solution: `${product.name} targets ${product.target}. Every CAR-T product on the FDA's approved list as of 2026 targets CD19 or BCMA, both proteins of the B-cell lineage; HER2 is an antibody-drug target and PD-1 the brake that checkpoint-inhibitor antibodies release.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Maude et al. (2018), "Tisagenlecleucel in children and young adults with B-cell lymphoblastic leukemia", NEJM 378:439 (ELIANA)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5996391/',
      detail:
        '107 screened, 92 enrolled, 75 infused; median enrolment-to-infusion 45 days; median dose 3.1 × 10^6 transduced viable T cells/kg (range 0.2-5.4 × 10^6); overall remission within 3 months 81% (95% CI 71-89); all remitters MRD-negative by flow; event-free survival 73% at 6 months and 50% at 12 months; overall survival 90% and 76%; median persistence in blood 168 days (range 20-617); CRS 77% with grade 3 in 21% and grade 4 in 25%, median onset day 3, tocilizumab in 37%; neurologic events 40% within 8 weeks, grade 3 in 13%.',
    },
    {
      title: 'Wikipedia, "Chimeric antigen receptor T cell"',
      url: 'https://en.wikipedia.org/wiki/Chimeric_antigen_receptor_T_cell',
      detail:
        'CAR regions: antigen recognition domain, extracellular hinge, transmembrane domain, intracellular signalling domain; generations defined by the signalling tail (CD3ζ alone, plus one or more co-stimulatory domains, plus a cytokine); approved products and FDA dates: Kymriah 30 Aug 2017 (CD19, 4-1BB), Yescarta 18 Oct 2017 (CD19, CD28), Tecartus 24 Jul 2020 (CD19, CD28), Breyanzi 5 Feb 2021 (CD19, 4-1BB), Abecma 26 Mar 2021 (BCMA, 4-1BB), Carvykti 28 Feb 2022 (BCMA, 4-1BB), Aucatzyl 8 Nov 2024 (CD19, 4-1BB); autologous versus allogeneic sourcing.',
    },
    {
      title: 'Wikipedia, "Tisagenlecleucel"',
      url: 'https://en.wikipedia.org/wiki/Tisagenlecleucel',
      detail: 'FDA approval August 2017 for B-cell precursor ALL in patients under 25, May 2018 for relapsed/refractory DLBCL; 4-1BB co-stimulatory domain; manufacturing about 22 days.',
    },
    {
      title: 'FDA, "Approved Cellular and Gene Therapy Products" (page content current as of 30 October 2026)',
      url: 'https://www.fda.gov/vaccines-blood-biologics/cellular-gene-therapy-products/approved-cellular-and-gene-therapy-products',
      detail:
        'The licensed list holds exactly seven CAR-T products: ABECMA, AUCATZYL, BREYANZI, CARVYKTI, KYMRIAH, TECARTUS and YESCARTA, i.e. no CAR-T approved since Aucatzyl in November 2024 and none aimed at a target other than CD19 or BCMA. The list also holds engineered T cells that are not CAR-T (TECELRA, a T-cell-receptor therapy) and tumour-infiltrating lymphocytes (AMTAGVI). Page read 12 December 2026.',
    },
    {
      title: 'Health Management, Policy and Innovation (2026), "CAR-T therapy: escalating costs in an expanding market"',
      url: 'https://hmpi.org/2026/02/18/car-t-therapy-escalating-costs-in-an-expanding-market/',
      detail:
        '2025 US wholesale acquisition costs (Micromedex Red Book): Kymriah $593,533; Yescarta $503,580; Tecartus $462,000; Breyanzi $531,350; Abecma $528,312; Carvykti $555,310. Published February 2026.',
    },
    {
      title: 'Mackensen et al. (2022), "Anti-CD19 CAR T cell therapy for refractory systemic lupus erythematosus", Nature Medicine 28:2124',
      url: 'https://doi.org/10.1038/s41591-022-02017-5',
      detail:
        'Five patients (four women, one man, median age 22) with refractory SLE; autologous T cells transduced with a lentiviral anti-CD19 CAR and infused at 1 × 10^6 CAR T cells/kg after fludarabine and cyclophosphamide lymphodepletion; DORIS remission in all five at 3 months, drug-free remission maintained; B cells reappeared at a mean of 110 ± 32 days, naive and non-class-switched; only mild cytokine release syndrome.',
    },
    {
      title: 'Müller et al. (2024), "CD19 CAR T-cell therapy in autoimmune disease — a case series with follow-up", NEJM 390:687',
      url: 'https://doi.org/10.1056/NEJMoa2308917',
      detail:
        '15 patients: 8 with severe SLE, 3 with idiopathic inflammatory myositis, 4 with systemic sclerosis; single infusion of CD19 CAR T cells after fludarabine and cyclophosphamide preconditioning; efficacy assessed up to 2 years by DORIS, ACR-EULAR major clinical response and the European Scleroderma Trials and Research score.',
    },
    {
      title: 'Wang, Kong, Zhong, Yang & Zhou (2026), "In vivo CAR-T therapy: latest updates from the 2025 ASH annual meeting", Biomarker Research 14:51',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13198039/',
      detail:
        'In vivo CAR-T delivers CAR-encoding vectors systemically to reprogram endogenous T cells, bypassing ex vivo manufacturing and potentially lymphodepletion; review of viral, RNA/lipid nanoparticle, non-viral DNA and gene-writing platforms and the early clinical studies presented at ASH 2025.',
    },
    {
      title: 'Rurik et al. (2022), "CAR T cells produced in vivo to treat cardiac injury", Science 375:91',
      url: 'https://doi.org/10.1126/science.abm0594',
      detail: 'CD5-targeted lipid nanoparticles carrying modified mRNA generated transient CAR T cells in vivo in mice, reducing cardiac fibrosis and restoring function.',
    },
  ],
}

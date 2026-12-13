import { fmt } from '../answers'
import type { Topic } from '../types'

/**
 * Modalities compared.
 *
 * Local constants with sources (full citations in `sources`):
 * - IgG about 150 kDa; half-life 21 days for IgG1/2/4, 7 days for IgG3; about 75% of serum antibodies.
 * - PCSK9 attacked three ways: alirocumab (FDA 24 July 2015) and evolocumab (27 August 2015) antibodies; inclisiran
 *   siRNA given twice yearly (EMA December 2020, FDA December 2021); Merck's oral macrocyclic peptide enlicitide
 *   decanoate reported phase 3 outcomes on 2 September 2025.
 * - Inclisiran 284 mg subcutaneously on day 1, day 90, day 270, day 450; LDL-C down 51%, 46% and 40% at day 510.
 * - Nusinersen 12 mg intrathecal, three doses 14 days apart then a fourth 30 days later, then every 4 months;
 *   US list price $125,000 per injection, about $750,000 in the first year and $375,000 a year after.
 * - Onasemnogene abeparvovec: AAV9 carrying SMN1, single IV infusion, FDA May 2019, US$2.125 million (2019).
 * - Exagamglogene autotemcel (Casgevy): ex vivo CRISPR, FDA December 2023, US$2.2 million.
 * - Etranacogene dezaparvovec (Hemgenix): AAV factor IX, FDA November 2022, US$3.5 million, 54% reduction (months
 *   7-18, the label's window; 63% over months 7-60 in the five-year final analysis) in
 *   annualised bleeding rate in 54 participants.
 * - Tisagenlecleucel (Kymriah): CD19 CAR-T, FDA August 2017, 22-day customised manufacturing process, $475,000.
 * - Elexacaftor/tezacaftor/ivacaftor: US$322,000 per year.
 * - Enzyme replacement therapy: IV every week to every two weeks, over $200,000 a year in the US.
 * - Small-molecule and antibody properties (rule of five, 150 kDa, FcRn, CHO titres) come from Level 8.
 */
const IGG_HALF_LIFE_DAYS = 21
const INCLISIRAN_MG = 284
const NUSINERSEN_PRICE = 125_000

/** One-time and chronic therapies with sourced US list prices. */
const PRICES = [
  { product: 'etranacogene dezaparvovec, an AAV gene therapy for haemophilia B', price: 3_500_000, basis: 'one dose' },
  { product: 'exagamglogene autotemcel, ex vivo CRISPR editing for sickle cell disease', price: 2_200_000, basis: 'one course' },
  { product: 'onasemnogene abeparvovec, an AAV gene therapy for spinal muscular atrophy', price: 2_125_000, basis: 'one dose' },
  { product: 'tisagenlecleucel, a CD19 CAR-T cell therapy', price: 475_000, basis: 'one course' },
  { product: 'the elexacaftor/tezacaftor/ivacaftor combination for cystic fibrosis', price: 322_000, basis: 'a year' },
  { product: 'nusinersen, an antisense oligonucleotide for spinal muscular atrophy', price: NUSINERSEN_PRICE, basis: 'one injection' },
]

/** Modality facts for the matching problem. */
const MODALITIES = [
  { name: 'a small molecule', reach: 'anywhere in the body including inside cells, and the brain if it is small and greasy enough' },
  { name: 'an antibody', reach: 'anywhere outside cells except the brain, which it enters at well under 0.01% of its plasma concentration' },
  { name: 'a GalNAc-conjugated siRNA', reach: 'the liver, through a sugar receptor that cycles through the hepatocyte surface every 15 minutes' },
  { name: 'an intrathecal antisense oligonucleotide', reach: 'the central nervous system, because it is injected into the cerebrospinal fluid' },
  { name: 'an AAV gene therapy', reach: 'whichever tissues the chosen virus shell happens to enter, with the liver easiest' },
  { name: 'an autologous cell therapy', reach: 'wherever the infused cells go and survive, after being made one patient at a time' },
]

export const modalities: Topic = {
  id: 'l9-modalities',
  level: 9,
  unit: 'fix',
  title: 'Modalities compared',
  summary:
    'Seven ways to build a medicine, compared on what they can target, where they reach, how long they last, how they are dosed, what they cost to make, and whether you can stop them.',
  prereqs: ['l8-mrna', 'l8-antibodies-biologics', 'l8-small-molecules', 'l8-cell-therapy', 'l8-gene-delivery'],
  minutes: 22,
  why: `Imagine two treatments that produce the same change on a blood test. One wears off quickly and the other
lasts for months. What happens if the patient needs the effect to stop?`,
  body: [
    {
      kind: 'text',
      md: `Take one target: PCSK9, the liver protein from Level 8 whose absence lowers LDL cholesterol and protects
against heart attacks. The same instruction, *lower PCSK9*, has been carried out in three completely different ways.

- **An antibody**, binding and neutralising the protein in the blood. Alirocumab and evolocumab, approved in July
  and August 2015, given by injection every two to four weeks.
- **A short RNA**, destroying the message before any protein is made. Inclisiran, approved in Europe in December
  2020 and in the United States in December 2021, given **twice a year**.
- **An oral molecule**. Merck's enlicitide decanoate, a macrocyclic peptide, reported phase 3 outcomes on
  2 September 2025: a tablet.

Same mechanism, same direction, same organ, three products with nothing in common except the sentence they
implement. This topic is about what separates them.`,
    },
    {
      kind: 'text',
      md: `## The six axes

**1. Target space.** What kinds of molecule can it act on at all?

A small molecule needs a pocket, so it reaches enzymes, receptors and channels, and historically struggles with
flat protein-protein interfaces (Level 8's "undruggable"). An antibody needs a surface, so it reaches anything
outside a cell and nothing inside one. An **oligonucleotide** is a short synthetic strand of nucleic acid, twenty or
so letters long, and it needs a *sequence* rather than a pocket, so it reaches any gene whose message it can match,
which is why it works on transcription factors and scaffolds. A gene therapy needs a gene small enough to package
into its delivery vehicle, which for the viruses used in practice means a few thousand bases.

**2. Tissue reach.** Transport, from two topics ago. This is usually the binding constraint.

**3. Durability.** How long one administration works.

**4. Dosing.** The practical consequence of durability, plus route.

**5. Cost of goods.** What it costs to make a dose, which is a different question from what it is priced at.

**6. Reversibility.** Can you stop it? This is a safety axis and a commercial one at once.`,
    },
    {
      kind: 'text',
      md: `## The table

Three names in it need introducing first, since they do most of the work in the tissue-reach column. **AAV** is
adeno-associated virus: a small harmless virus emptied of its own genes and used as a shell to carry one in, and the
tissues it enters depend on which variety of shell is chosen. **GalNAc** is a sugar; hang a cluster of it on a drug
and liver cells pull the drug in through a receptor they already use for sugar-marked proteins. **Intrathecal**
means injected into the cerebrospinal fluid, on the brain's side of the barrier that keeps drugs out of it.

| | Target space | Tissue reach | Durability | Dosing | Reversible? |
|---|---|---|---|---|---|
| **Small molecule** | pockets: enzymes, receptors, channels; intracellular fine | everywhere, brain if under ~400 Da and fat-soluble | hours to days | usually a daily tablet | yes, within hours or days |
| **Antibody** | surfaces of extracellular and cell-surface proteins | everywhere outside cells; essentially not the brain | ${IGG_HALF_LIFE_DAYS}-day half-life (IgG1) | injection every 2-4 weeks | slowly: months to clear |
| **Oligonucleotide (siRNA, or ASO, antisense oligonucleotide)** | any sequence, so any gene product | liver via GalNAc; central nervous system via intrathecal injection; little else | months per dose | 2 to 6 times a year, or 3 times a year intrathecally | partly: stop dosing and expression returns |
| **mRNA** | makes any protein you can encode, transiently | liver and muscle with current lipid nanoparticles | days | repeated as needed | yes, the message is degraded |
| **Gene therapy (AAV)** | restores or adds a gene under ~5 kb | whichever tissues the chosen shell enters; liver easiest | years, possibly life | **once** | no |
| **Gene editing** | rewrites the sequence itself | ex vivo, or in vivo where the vector reaches | permanent | **once** | no |
| **Cell therapy** | whatever the engineered cell can recognise | wherever the cells traffic and survive | as long as the cells persist | once, sometimes repeated | no, once infused |

The row that surprises people is the oligonucleotide one. It has the widest target space of anything on the list,
because a sequence is easier to find than a pocket, and the narrowest tissue reach, because getting a charged
20-mer into a cell is hard everywhere except the liver. It is a modality defined entirely by delivery.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**Durability is set by whatever persists.** The drug molecule (small molecule, hours), the drug protein
(antibody, weeks), the silencing it set up (oligonucleotide, months), the edited or added gene (gene therapy, years
or life), or the engineered cell (cell therapy, as long as it survives). Dosing schedules follow directly, and so
does the risk: the longer the persistence, the less you can change your mind.`,
    },
    {
      kind: 'check',
      prompt: `A single treatment has an effect that lasts a long time. Why might that property look different before and
after an unexpected side effect appears?`,
      explanation: `Long persistence reduces the burden of repeated treatment. It can also mean that withholding the next dose
does little to reverse an effect already under way. Duration and ease of reversal belong in the same
comparison.`,
    },
    {
      kind: 'text',
      md: `## What dosing looks like in practice

The numbers are worth holding because they are the patient's actual experience and the payer's actual bill.

| Product | Schedule |
|---|---|
| a small-molecule tablet | once or twice daily, indefinitely |
| an IgG1 antibody | injection every 2 to 4 weeks |
| inclisiran (GalNAc-siRNA) | ${INCLISIRAN_MG} mg under the skin on day 1 and day 90, then every 6 months |
| nusinersen (an antisense oligonucleotide injected into the cerebrospinal fluid) | 12 mg: three doses 14 days apart, a fourth 30 days later, then every 4 months |
| onasemnogene abeparvovec (AAV gene therapy) | one intravenous infusion, ever |
| exagamglogene autotemcel (ex vivo editing) | one course: collect stem cells, edit, give chemotherapy, re-infuse |
| tisagenlecleucel (CAR-T) | one infusion, after a 22-day manufacturing process for that patient |

Trace the inclisiran schedule and you can see where the "twice yearly" comes from: doses at day 1 and day 90 load
the liver, and from then on it is one injection every six months, which is **two patient contacts a year** against
about 17 for a three-weekly antibody.`,
    },
    {
      kind: 'text',
      md: `## What sets cost, and what sets price

These are different, and conflating them is the commonest error in this area.

**Cost of goods** follows the manufacturing physics. A small molecule is chemistry: tonnes per year from a plant, and
when the patent expires the price falls towards the cost of synthesis. An antibody is a biological process:
mammalian cells in stirred tanks, measured in grams per litre of broth, with real but modest unit costs and genuine
scale economics (Level 8). An oligonucleotide is chemistry again, though a more elaborate chemistry. A viral vector
is a biological process with a difficult purification. An autologous cell therapy has **no scale economics at all**:
one batch treats one patient, for ever.

**Price** is set by what the product replaces and what a payer will bear. Sourced US list prices:

| Product | Price | For |
|---|---|---|
| etranacogene dezaparvovec (AAV gene therapy, haemophilia B) | \\$3.5 million | one dose |
| exagamglogene autotemcel (editing, sickle cell) | \\$2.2 million | one course |
| onasemnogene abeparvovec (AAV gene therapy, spinal muscular atrophy) | \\$2.125 million | one dose |
| tisagenlecleucel (CAR-T) | \\$475,000 | one course |
| elexacaftor/tezacaftor/ivacaftor (small molecules, CF) | \\$322,000 | per year |
| nusinersen (antisense oligonucleotide, spinal muscular atrophy) | \\$${NUSINERSEN_PRICE.toLocaleString('en-US')} | per injection |
| enzyme replacement therapy (various) | over \\$200,000 | per year |

Note that the one-time therapies are priced against the lifetime cost of the chronic alternative, which is why the
arithmetic in the *Root versus product* topic matters: a one-time price only looks large next to an annual one.
Nusinersen is the clearest case, at about \\$750,000 in the first year (six injections) and \\$375,000 a year
afterwards (three), for life.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**One-time therapies as of 2026: \\$2.1 to \\$3.5 million.** Chronic genetic-disease therapies: \\$200,000
to \\$400,000 a year. Divide one by the other and a one-time price equals between about **five and eighteen years**
of the chronic alternative before discounting, and longer once the annual stream is discounted. That is the whole
economic argument for durable medicines and the whole payer objection to them.`,
    },
    {
      kind: 'text',
      md: `## Reversibility cuts both ways

An antibody's ${IGG_HALF_LIFE_DAYS}-day half-life means that if it is causing harm, stopping it does not clear it
for months. A gene therapy cannot be stopped at all. Against that, a daily tablet can be discontinued this
afternoon.

So irreversibility is not a free benefit that comes with durability. It transfers risk from the dosing schedule to
the decision to dose at all, which raises the evidential bar before the first patient, and it removes the option to
titrate. A patient on a tablet can have the dose halved; a patient who has received an AAV vector cannot, and
cannot usually be re-dosed either, because the immune response to the capsid (Level 8) blocks a second attempt.

**How to choose.** Run the three tests of this level in order and most options eliminate themselves.

1. Where is the target, and which modalities **reach** it? (Inside a cell rules out antibodies. In the brain rules
   out antibodies and systemic oligonucleotides. In the liver admits almost everything.)
2. What kind of molecule is the target, and which modalities can **identify** it? (No pocket rules out small
   molecules. Not a protein rules out antibodies and degraders.)
3. What has to change, and for how long? (A missing protein for life argues for durability; a reversible blockade in
   a tissue that may need the target later argues against it.)`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Three traps when comparing modalities. **Durability is not efficacy**: a therapy that works for life at
half the needed effect size is worse than a daily tablet that works. **Price is not cost**, and the gap between
them is a policy and competition question, not a biological one. And **a modality is not a strategy**: the same
mechanism done three ways gives three different products, and which one wins is decided by delivery, dosing and
evidence rather than by the elegance of the platform.`,
    },
  ],
  worked: {
    problem: `Compare two ways of lowering the same liver protein in a patient who will be treated for 20 years: an
antibody given every 3 weeks at \\$1,200 per dose, and an siRNA given twice a year at \\$3,000 per dose.
(a) How many doses and what annual cost for each? (b) Over 20 years, undiscounted? (c) At a 5% discount rate, what
is the present value of each stream, using the annuity factor $(1 - 1.05^{-20})/0.05 = 12.46$? (d) What else, besides
the money, differs?`,
    steps: [
      '(a) Antibody: $365/21 = 17.4$ doses a year, so about $17.4 \\times 1200 = \\$20,860$ a year. siRNA: 2 doses, $\\$6,000$ a year.',
      '(b) Over 20 years: antibody $\\$417,000$; siRNA $\\$120,000$.',
      '(c) Present values: antibody $20,860 \\times 12.46 = \\$260,000$; siRNA $6,000 \\times 12.46 = \\$74,800$.',
      '(d) 348 injections against 40, and the antibody clears in weeks while the siRNA\'s effect persists for months after the last dose.',
    ],
    answer: `About \\$20,900 against \\$6,000 a year, \\$260,000 against \\$75,000 in present value, and 348
injections against 40. The money is the smaller difference. The patient-contact count is what drives adherence in a
chronic preventive therapy, which is the clinical argument for a twice-yearly dose, and the slower reversibility is
the price paid for it.`,
  },
  problems: [
    {
      id: 'doses-per-year',
      make(rng) {
        const intervalWeeks = rng.pick([2, 3, 4, 8, 13, 26])
        const doses = 52 / intervalWeeks
        return {
          kind: 'numeric',
          prompt: `A drug is given once every ${intervalWeeks} week${intervalWeeks === 1 ? '' : 's'}. How many doses
does a patient receive in a 52-week year?`,
          answer: doses,
          unit: 'doses',
          solution: `$52/${intervalWeeks} = ${fmt(doses)}$ doses a year.`,
        }
      },
    },
    {
      id: 'annual-cost',
      make(rng) {
        const perDose = rng.pick([1200, 3000, 8000, 125_000])
        const doses = rng.pick([2, 3, 6, 13, 17])
        const annual = perDose * doses
        return {
          kind: 'numeric',
          prompt: `A therapy costs \\$${perDose.toLocaleString('en-US')} per dose and is given ${doses} times a year.
What is the annual cost, in dollars?`,
          answer: annual,
          unit: '$',
          solution: `$${perDose} \\times ${doses} = ${fmt(annual)}$ dollars. Nusinersen's published figures work
exactly this way: six injections at \\$125,000 in the first year, then three a year.`,
        }
      },
    },
    {
      id: 'breakeven-years',
      make(rng) {
        const oneTime = rng.pick([2_125_000, 2_200_000, 3_500_000])
        const annual = rng.pick([200_000, 322_000, 375_000])
        const years = oneTime / annual
        return {
          kind: 'numeric',
          prompt: `A one-time therapy is priced at \\$${oneTime.toLocaleString('en-US')}. The chronic alternative
costs \\$${annual.toLocaleString('en-US')} a year. Ignoring discounting, after how many years do the two cost the
same?`,
          answer: years,
          unit: 'years',
          solution: `$${oneTime}/${annual} = ${fmt(years)}$ years. Discounting the annual stream pushes the crossover
later, which is why payers and manufacturers argue about the discount rate rather than the biology.`,
        }
      },
    },
    {
      id: 'present-value',
      make(rng) {
        const annual = rng.pick([200_000, 322_000, 375_000])
        const years = rng.pick([10, 20, 30, 40])
        const rate = rng.pick([0.03, 0.05, 0.07])
        const factor = (1 - (1 + rate) ** -years) / rate
        const pv = annual * factor
        return {
          kind: 'numeric',
          prompt: `A chronic therapy costs \\$${annual.toLocaleString('en-US')} a year for ${years} years. At a
discount rate of ${(rate * 100).toFixed(0)}% a year, what is the present value of that stream, in dollars? Use
$PV = A(1 - (1+r)^{-n})/r$.`,
          answer: pv,
          unit: '$',
          solution: `Annuity factor $= (1 - ${fmt(1 + rate)}^{-${years}})/${rate} = ${fmt(factor)}$, so
$PV = ${annual} \\times ${fmt(factor)} = ${fmt(pv)}$ dollars.`,
          hint: 'This is the ordinary annuity formula; the biology is only in the number of years.',
        }
      },
    },
    {
      id: 'injections-saved',
      make(rng) {
        const weeksA = rng.pick([2, 3, 4])
        const perYearB = rng.pick([2, 3])
        const years = rng.pick([5, 10, 20, 30])
        const total = (52 / weeksA) * years - perYearB * years
        return {
          kind: 'numeric',
          prompt: `One therapy is injected every ${weeksA} weeks; a replacement is injected ${perYearB} times a year.
Over ${years} years, how many fewer injections does the patient receive?`,
          answer: total,
          unit: 'injections',
          solution: `$(52/${weeksA}) \\times ${years} = ${fmt((52 / weeksA) * years)}$ against
$${perYearB} \\times ${years} = ${perYearB * years}$, a difference of ${fmt(total)}.`,
        }
      },
    },
    {
      id: 'price-match',
      make(rng) {
        const chosen = rng.pick(PRICES)
        const options = rng.shuffle([
          `\\$${chosen.price.toLocaleString('en-US')} for ${chosen.basis}`,
          ...PRICES.filter((entry) => entry.price !== chosen.price)
            .slice(0, 3)
            .map((entry) => `\\$${entry.price.toLocaleString('en-US')} for ${entry.basis}`),
        ])
        return {
          kind: 'choice',
          prompt: `What is the published US list price of ${chosen.product}?`,
          options,
          correct: options.indexOf(`\\$${chosen.price.toLocaleString('en-US')} for ${chosen.basis}`),
          solution: `\\$${chosen.price.toLocaleString('en-US')} for ${chosen.basis}. One-time gene and cell therapies
sit between about \\$2.1 million and \\$3.5 million as of 2026; chronic genetic-disease therapies run a few hundred
thousand dollars a year.`,
        }
      },
    },
    {
      id: 'reach-match',
      make(rng) {
        const chosen = rng.pick(MODALITIES)
        const options = [
          chosen.reach,
          ...rng.shuffle(MODALITIES.filter((entry) => entry.reach !== chosen.reach).map((entry) => entry.reach)).slice(0, 3),
        ]
        return {
          kind: 'choice',
          prompt: `Which tissues can ${chosen.name} reach?`,
          options,
          correct: 0,
          solution: `${chosen.name.charAt(0).toUpperCase()}${chosen.name.slice(1)} reaches ${chosen.reach}. Tissue
reach is usually the axis that eliminates modalities first, before target space or cost is even considered.`,
        }
      },
    },
    {
      id: 'pick-modality',
      make(rng) {
        const cases = [
          {
            target: 'a transcription factor inside liver cells, with no pocket a small molecule can bind',
            answer: 'a GalNAc-conjugated siRNA, which needs a sequence rather than a pocket and reaches the liver efficiently',
          },
          {
            target: 'a signalling protein in the fluid between cells, which must be neutralised for years',
            answer: 'an antibody, which clamps onto a surface outside cells and is dosed every few weeks',
          },
          {
            target: 'an enzyme inside neurons in the brain',
            answer: 'a small molecule, since it is the only modality that crosses the blood-brain barrier and a cell membrane unaided',
          },
          {
            target: 'a missing clotting factor that the liver should be secreting but does not',
            answer: 'an AAV gene therapy delivering the missing gene to the liver, giving years of secretion from one dose',
          },
        ]
        const chosen = rng.pick(cases)
        const options = [
          chosen.answer,
          ...rng.shuffle(cases.filter((entry) => entry !== chosen).map((entry) => entry.answer)).slice(0, 3),
        ]
        return {
          kind: 'choice',
          prompt: `Which modality is the natural first choice for ${chosen.target}?`,
          options,
          correct: 0,
          solution: `${chosen.answer.charAt(0).toUpperCase()}${chosen.answer.slice(1)}. Run the questions in order:
can it reach the target, can it recognise that kind of molecule, and does the required duration match.`,
        }
      },
    },
    {
      id: 'durability-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put these in order of how long one administration keeps working, shortest first.',
          items: [
            'a small-molecule tablet',
            'an mRNA dose in a lipid nanoparticle',
            'an IgG1 antibody injection',
            'a GalNAc-conjugated siRNA injection',
            'a single AAV gene therapy infusion',
          ],
          solution: `Hours, then days, then weeks (a 21-day half-life), then months, then years. Each step up is a
different thing persisting: the molecule, the message, the protein, the silencing, the delivered gene.`,
        }
      },
    },
    {
      id: 'reversibility',
      make() {
        return {
          kind: 'choice',
          prompt: `Why is the irreversibility of a one-time gene therapy a cost rather than simply a feature?`,
          options: [
            'It removes the ability to stop or titrate if harm appears, which raises the evidence needed before the first dose, and re-dosing is usually blocked by the immune response to the vector.',
            'Because the drug is cleared from the body, so there is nothing left to act.',
            'Because durable effects are always weaker than repeated dosing.',
            'Because regulators do not approve single-dose treatments.',
          ],
          correct: 0,
          solution: `Durability and reversibility are the same property with opposite signs. A daily tablet can be
halved or stopped this afternoon; a vector that has already delivered its gene cannot, and the anti-capsid antibodies
it raises normally prevent a second attempt.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "PCSK9"',
      url: 'https://en.wikipedia.org/wiki/PCSK9',
      detail:
        'Alirocumab and evolocumab are monoclonal antibodies against PCSK9, FDA-approved 24 July and 27 August 2015; inclisiran is an siRNA given twice yearly, EMA December 2020 and FDA December 2021; Merck\'s oral macrocyclic peptide enlicitide decanoate reported phase 3 outcomes on 2 September 2025; bococizumab was discontinued in 2016.',
    },
    {
      title: 'Wikipedia, "Inclisiran"',
      url: 'https://en.wikipedia.org/wiki/Inclisiran',
      detail:
        'An siRNA inhibiting translation of PCSK9; trials gave 284 mg subcutaneously on day 1, day 90, day 270 and day 450; LDL-C at day 510 fell 51% (1,561 patients with ASCVD), 46% (1,414 with ASCVD) and 40% (482 with heterozygous familial hypercholesterolaemia) against placebo; EU December 2020, UK August 2021, US December 2021, US expansion July 2023, China August 2023.',
    },
    {
      title: 'SPINRAZA (nusinersen) US prescribing information, via DailyMed',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dd70cd5f-b0fc-4ba4-a5ea-89a34778bd94',
      detail:
        '12 mg per dose intrathecally; loading doses every 14 days for three doses, a fourth 30 days after the third, then maintenance once every 4 months starting 4 months after the last loading dose; CSF terminal half-life 135-177 days.',
    },
    {
      title: 'Wikipedia, "Nusinersen"',
      url: 'https://en.wikipedia.org/wiki/Nusinersen',
      detail:
        'Antisense oligonucleotide modulating SMN2 splicing; intrathecal; CSF half-life 135-177 days, plasma 63-87 days; FDA December 2016, EMA May 2017; US list price $125,000 per injection, about $750,000 in the first year and $375,000 a year after.',
    },
    {
      title: 'Wikipedia, "Onasemnogene abeparvovec"',
      url: 'https://en.wikipedia.org/wiki/Onasemnogene_abeparvovec',
      detail:
        'AAV9 capsid delivering SMN1 to motor neurons; Zolgensma given as a one-time intravenous infusion dosed by body weight for children under two, FDA May 2019, list price US$2.125 million per treatment (2019); Itvisma, a single intrathecal injection for age two and over, FDA November 2025 and EU June 2026.',
    },
    {
      title: 'Wikipedia, "Exagamglogene autotemcel"',
      url: 'https://en.wikipedia.org/wiki/Exagamglogene_autotemcel',
      detail:
        'CRISPR/Cas9 therapy for sickle cell disease and transfusion-dependent beta thalassaemia; the patient\'s own blood stem cells are collected, modified and re-infused after high-dose chemotherapy, raising fetal haemoglobin; MHRA November 2023, FDA December 2023 (sickle cell) and January 2024 (beta thalassaemia), EU February 2024; 29 of 31 evaluable participants (93.5%) free of severe vaso-occlusive crises for at least 12 consecutive months; list price US$2.2 million.',
    },
    {
      title: 'Wikipedia, "Etranacogene dezaparvovec"',
      url: 'https://en.wikipedia.org/wiki/Etranacogene_dezaparvovec',
      detail:
        'AAV vector carrying a factor IX gene, given by intravenous infusion for haemophilia B; FDA November 2022, EU February 2023, Canada October 2023; in 54 participants, increased factor IX activity, reduced need for prophylaxis and a 54% reduction in annualised bleeding rate; US list price US$3.5 million per dose. The 54% is the label\'s months 7-18 window; the HOPE-B five-year final analysis (N Engl J Med 2026;394:463) reports 1.52 against 4.16 over months 7-60, a 63% reduction (95% CI 24-82), with 51 of 54 off prophylaxis.',
    },
    {
      title: 'Wikipedia, "Tisagenlecleucel"',
      url: 'https://en.wikipedia.org/wiki/Tisagenlecleucel',
      detail:
        'CD19-directed CAR-T therapy (Kymriah) using the patient\'s own T cells; FDA approval August 2017 for acute lymphoblastic leukaemia; customised for each person in a 22-day process; the cited approval coverage gives a cost of $475,000.',
    },
    {
      title: 'Wikipedia, "Elexacaftor/tezacaftor/ivacaftor"',
      url: 'https://en.wikipedia.org/wiki/Elexacaftor/tezacaftor/ivacaftor',
      detail: 'US list price US$322,000 per year (up from US$311,000); ICER estimated a health-benefit price of about $67,900-$85,500 a year.',
    },
    {
      title: 'Wikipedia, "Enzyme replacement therapy"',
      url: 'https://en.wikipedia.org/wiki/Enzyme_replacement_therapy',
      detail:
        'Intravenous infusions typically every week or every two weeks, for some types as infrequently as every four weeks; may cost over $200,000 annually in the United States; the enzyme is less available to bone, lung and brain, and efficacy is often reduced by an immune response.',
    },
    {
      title: 'Wikipedia, "Immunoglobulin G"',
      url: 'https://en.wikipedia.org/wiki/Immunoglobulin_G',
      detail: 'About 150 kDa; half-life 21 days for IgG1, IgG2 and IgG4, 7 days for IgG3; about 75% of serum antibodies.',
    },
    {
      title: 'Pardridge, review of antibody delivery across the blood-brain barrier (PMC10426772)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10426772',
      detail: 'Primate IgG in brain is less than 0.01% of the plasma concentration, cited from Yadav et al. 2017.',
    },
    {
      title: 'Ramírez-Cortés & Ménová (2025), "Hepatocyte targeting via the asialoglycoprotein receptor", RSC Medicinal Chemistry 16:525',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11609720/',
      detail: 'Up to 500,000 ASGPR sites per hepatocyte, recycled about every 15 minutes; inclisiran dosed three months after the first dose, then every six months.',
    },
    {
      title: 'Wikipedia, "Blood-brain barrier"',
      url: 'https://en.wikipedia.org/wiki/Blood%E2%80%93brain_barrier',
      detail: 'Fat-soluble molecules under about 400 daltons cross by passive diffusion; the barrier excludes 100% of large-molecule neurotherapeutics and more than 98% of small-molecule drugs.',
    },
  ],
}

import { fmt, num } from '../answers'
import type { Topic } from '../types'

/**
 * What a disease mechanism is.
 *
 * Local constants with sources (full citations in `sources`):
 * - Cystic fibrosis: CFTR on chromosome 7, 1,480 amino acids; F508del is a 3-nucleotide deletion accounting for
 *   66-70% of CF alleles worldwide; about 1 in 3,000 newborns affected, up to 1 in 25 Northern Europeans a carrier;
 *   over 1,900 CFTR variants described, about 700 recognised as CF-causing, only 5 above 1% frequency.
 *   (Wikipedia, "Cystic fibrosis")
 * - Elexacaftor/tezacaftor/ivacaftor: at least one F508del covers about 90% of the CF population.
 * - GWAS: median odds ratio per risk variant 1.33; genome-wide significance 5e-8. (Wikipedia, "GWAS")
 * - Phenylketonuria: about 1 in 12,000 babies; treatment target blood phenylalanine 120-360 µmol/L.
 */
const F508DEL_SHARE = 0.7
const GWAS_MEDIAN_OR = 1.33

/** The cystic fibrosis chain, for the ordering problem. */
const CF_CHAIN = [
  'both copies of the CFTR gene carry a disabling mutation',
  'little or no working CFTR chloride channel reaches the cell surface',
  'the airway lining secretes too little chloride, and water follows the chloride',
  'the watery layer the cilia beat in becomes too thin to move mucus',
  'mucus accumulates and plugs the small airways',
  'bacteria grow in the trapped mucus and are not cleared',
  'repeated infection and inflammation destroy lung tissue',
]

/** Rungs of the same chain where a real therapy acts, for the matching problem. */
const CF_RUNGS = [
  { therapy: 'a gene therapy delivering a working CFTR gene', rung: 'the gene itself' },
  { therapy: 'a corrector such as tezacaftor', rung: 'the folding of the mutant protein, so more of it reaches the surface' },
  { therapy: 'a potentiator such as ivacaftor', rung: 'the gating of the channel that did reach the surface' },
  { therapy: 'inhaled hypertonic saline', rung: 'the water content of the mucus, two steps downstream of the protein' },
  { therapy: 'an inhaled antibiotic', rung: 'the bacteria that colonise the trapped mucus' },
  { therapy: 'physiotherapy to clear the chest', rung: 'the symptom, with the whole chain left intact' },
]

export const diseaseMechanism: Topic = {
  id: 'l9-disease-mechanism',
  level: 9,
  unit: 'mechanism',
  title: 'What a disease mechanism is',
  summary:
    'A disease is a causal chain from a gene or an exposure down to a symptom, and a drug acts on exactly one link of it; naming that link is the whole of drug design.',
  prereqs: ['l4-signalling', 'l8-genomes'],
  minutes: 20,
  why: `A genetic test, a salty sweat sample and a persistent cough can all point to the same illness. How can
one change in a protein explain both symptoms? A useful explanation also suggests where the path might be interrupted.`,
  body: [
    {
      kind: 'text',
      md: `A six-month-old has a sweat test. Two electrodes on the forearm coax a few drops onto a pad, and the chloride in
them is measured. Below 30 millimoles per litre the diagnosis is unlikely; in this one it is over 60, which says
the chloride channel is not working, and the diagnosis is **cystic fibrosis**.

That one measurement sits five steps away from the baby's problem, which is lungs that will fill with mucus and get
infected. Working out what joins the two is what this topic is about.`,
    },
    {
      kind: 'text',
      md: `## The chain

Cystic fibrosis is caused by mutations in a single gene, **CFTR**, on chromosome 7, which encodes a 1,480-amino-acid
protein. That protein is a **chloride channel**: a pore through the membrane that lets chloride ions out of the cell,
down their electrochemical gradient (Level 1). Sweat glands and the lining of the airway both use it.

Now read the chain downward. Each arrow is a separate scientific claim, and each one was established separately.

| Level | What goes wrong |
|---|---|
| Gene | both copies of *CFTR* carry a disabling mutation |
| Protein | little or no working channel reaches the cell surface |
| Cell | the airway lining cannot secrete chloride, and water follows the chloride |
| Tissue | the thin watery layer the cilia beat in dries out, so mucus is not swept away |
| Organ | mucus plugs small airways; bacteria grow in it undisturbed |
| Patient | repeated infection, inflammation, and lungs that are progressively destroyed |

**Cilia** are the short beating hairs on the airway lining that move a sheet of mucus up towards the throat; they are
the escalator, and the drying of the fluid they stand in is what stops the escalator. The sweat chloride test reads
the chain two rows down, in a gland where the same channel does the same job but nothing dangerous happens.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A disease mechanism is a **chain of causes**, not a cause. Naming the gene is not naming the mechanism; the
mechanism is the whole path, and a drug has to pick one link of it.`,
    },
    {
      kind: 'check',
      prompt: `Two people have the same change in a gene but experience different symptoms. Does that observation rule
out a causal role for the gene?`,
      explanation: `No. A shared starting change can lead to different outcomes if another step also depends on the
environment or on other genes. The observation challenges the claim that the gene alone fixes the outcome.`,
    },
    {
      kind: 'text',
      md: `## Necessary, sufficient, and neither

Two words from logic do most of the work here.

A cause is **necessary** if the disease cannot happen without it. Two broken copies of *CFTR* are necessary for
cystic fibrosis: find a patient with one good copy and the diagnosis is wrong.

A cause is **sufficient** if it is enough on its own. Two broken copies of *CFTR* are very nearly sufficient too:
essentially everyone with them gets the disease. That double property is what makes cystic fibrosis a clean
mechanism, and clean mechanisms are rare.

Compare coronary heart disease. High LDL cholesterol (Level 8's PCSK9 story) is neither necessary nor sufficient:
people with low LDL still have heart attacks, and people with high LDL often do not. It is a cause with a measurable
effect size and nothing more. The same is true of almost every common disease.

The fraction of people carrying a genetic cause who actually get the disease is its **penetrance**. *CFTR* mutations
are close to fully penetrant. Most risk variants found by genome-wide association studies (Level 8) have penetrance
so low that it is not a useful word for them: the median risk variant multiplies the odds of disease by about
${GWAS_MEDIAN_OR}, which is nothing you would notice in one person.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Monogenic versus complex, in two numbers.** One *CFTR* genotype, penetrance near 1. One typical GWAS
variant, odds ratio about ${GWAS_MEDIAN_OR}, detected only at a significance threshold of ${num(5e-8)} because
hundreds of thousands of variants are tested at once. Ten such variants together multiply the odds by
$${GWAS_MEDIAN_OR}^{10} \\approx ${fmt(GWAS_MEDIAN_OR ** 10)}$, and that is the whole of what common-variant genetics
usually offers.`,
    },
    {
      kind: 'text',
      md: `## Where a drug can attach

Once the chain is drawn, every link is a candidate. This is the useful part of the exercise, because real cystic
fibrosis medicine exists at six different links of the one chain above.

| Therapy | Link it acts on |
|---|---|
| gene therapy delivering a working *CFTR* gene | the gene |
| a **corrector** (tezacaftor, elexacaftor) | the folding of the mutant protein, so more reaches the surface |
| a **potentiator** (ivacaftor) | the gating of the channels that did reach the surface |
| inhaled hypertonic saline | the water in the airway lining, two links below the protein |
| inhaled antibiotics | the bacteria growing in the trapped mucus |
| chest physiotherapy | the symptom, with the whole chain intact |

They are not alternatives in a single sense. The higher up the chain you act, the more of the disease you address
and the harder the intervention is to deliver; the lower down, the easier and the more partial. The topic
*Root versus product* later in this unit is entirely about that trade.

A practical consequence: the same chain explains why *CFTR* correctors do not help everyone. They were built around
the commonest mutation, **F508del**, a three-nucleotide deletion that removes one phenylalanine and leaves a protein
that folds badly. It accounts for ${Math.round(F508DEL_SHARE * 100)}% of CF *alleles* worldwide, which is a
different statement from 70% of patients and is the one the next section's arithmetic uses. A mutation that produces
no protein at all gives the corrector nothing to correct.`,
    },
    {
      kind: 'text',
      md: `## How much of medicine has a chain this clean

Over **1,900** *CFTR* variants have been described as leading to cystic fibrosis, about **700** are recognised as
disease-causing, and only **five** have a frequency above 1%. The disease affects about **1 in 3,000** newborns, and
up to **1 in 25** people of Northern European ancestry carry one copy.

Phenylketonuria is the other textbook chain, and it is even shorter: the enzyme **phenylalanine hydroxylase** cannot
convert the amino acid phenylalanine to tyrosine, phenylalanine accumulates in the blood, and at high concentrations
it damages the developing brain. It affects about **1 in 12,000** babies. Treatment is a diet low in phenylalanine,
holding blood levels between **120 and 360 µmol/L** for life, and it works because it cuts the chain at the top: no
phenylalanine coming in, nothing to accumulate.

Most diseases are not like this. For schizophrenia, type 2 diabetes or hypertension the chain is a web with hundreds
of contributing links, no single one necessary, and the honest statement is that the mechanism is partly unknown.
That is not a reason to give up on them; it is the reason the next topic exists.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `**The three tests, which the rest of this level applies one at a time.** A drug has to

1. **reach** the link it acts on (transport),
2. **act on that link and essentially nothing else** (identify),
3. **change the disease rather than a reading on the chain** (fix).

A compound can pass any two and be worthless.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Two traps. A **marker** is a measurement somewhere on the chain, and moving it is not the same as
changing the outcome: sweat chloride is informative about CFTR and completely uninformative about whether this
month's lung infection resolves. And **correlation picks out markers, not links**: something measured in sick people
may sit on a different branch entirely, or be a consequence of the illness rather than a cause.`,
    },
  ],
  worked: {
    problem: `F508del accounts for about 70% of cystic fibrosis alleles worldwide. A patient has two CF alleles, one
from each parent. Assuming the two are drawn independently from that pool, (a) what fraction of patients carry two
copies of F508del, and (b) what fraction carry at least one? (c) The first triple-modulator combination was approved
for patients with at least one F508del. What fraction of the CF population does that reach, and how does your answer
compare with the figure quoted for the approval?`,
    steps: [
      '(a) Two independent draws of a 0.70 allele: $0.70^2 = 0.49$.',
      '(b) "At least one" is one minus "neither": $1 - 0.30^2 = 1 - 0.09 = 0.91$.',
      '(c) 91% by this arithmetic; the approval was described as covering about 90% of the CF population.',
    ],
    answer: `About 49% of patients are F508del homozygotes and about 91% carry at least one copy, which matches the
roughly 90% population coverage quoted for the triple combination. The agreement is the point: a frequency measured
in a gene, squared, predicts the commercial and clinical reach of a drug built against one protein defect. Note what
the arithmetic assumes (independent alleles, one worldwide pool) and that real populations differ: in the United
States F508del is quoted at about 90% of *cases*, meaning patients with at least one copy, against the 70% quoted as
an *allele* frequency worldwide. The two kinds of percentage are easy to mix up, and only the allele frequency can be
squared.`,
  },
  problems: [
    {
      id: 'allele-to-patients',
      make(rng) {
        const share = rng.pick([0.4, 0.5, 0.6, 0.7, 0.8])
        const atLeastOne = 1 - (1 - share) ** 2
        return {
          kind: 'numeric',
          prompt: `In one population, a single mutation accounts for ${Math.round(share * 100)}% of all disease
alleles of a recessive gene. Patients carry two disease alleles, drawn independently from that pool. What fraction of
patients carry **at least one** copy of this mutation? Give a fraction between 0 and 1.`,
          answer: atLeastOne,
          solution: `"At least one" = $1 - (\\text{neither})$. Neither copy is the mutation with probability
$${fmt(1 - share)}^2 = ${fmt((1 - share) ** 2)}$, so at least one has probability ${num(atLeastOne)}.`,
          hint: 'Work out the probability that neither allele is the mutation, then subtract from 1.',
        }
      },
    },
    {
      id: 'homozygotes',
      make(rng) {
        const share = rng.pick([0.3, 0.45, 0.55, 0.7])
        const both = share * share
        return {
          kind: 'numeric',
          prompt: `The same mutation accounts for ${Math.round(share * 100)}% of a recessive gene's disease alleles.
A drug only works in patients with **two** copies of it. What fraction of patients is that? Give a fraction between
0 and 1.`,
          answer: both,
          solution: `$${fmt(share)}^2 = ${fmt(both)}$, about ${Math.round(both * 100)}% of patients.`,
        }
      },
    },
    {
      id: 'carrier-to-incidence',
      make(rng) {
        const carrier = rng.pick([25, 30, 40, 60, 100])
        // carrier frequency 2q(1-q) ≈ 2q, so q ≈ 1/(2 * carrier), and affected = q².
        const q = 1 / (2 * carrier)
        const affected = q * q
        return {
          kind: 'numeric',
          prompt: `In a population, 1 person in ${carrier} carries one copy of a recessive disease allele. Use the
approximation that the carrier frequency equals $2q$, where $q$ is the allele frequency, and that affected births
occur at a rate $q^2$. How many births per affected child, i.e. what is $1/q^2$?`,
          answer: 1 / affected,
          unit: 'births per affected child',
          solution: `$q \\approx 1/(2 \\times ${carrier}) = ${fmt(q)}$, so $q^2 = ${fmt(affected)}$ and
$1/q^2 \\approx ${fmt(1 / affected)}$: about 1 affected child in ${fmt(1 / affected)} births.`,
          hint: 'Halve the carrier frequency to get the allele frequency, then square it.',
        }
      },
    },
    {
      id: 'odds-stacking',
      make(rng) {
        const or = rng.pick([1.1, 1.2, 1.33, 1.5])
        const n = rng.int(4, 12)
        const total = or ** n
        return {
          kind: 'numeric',
          prompt: `A person carries ${n} independent common risk variants, each multiplying the odds of a disease by
${or}. By what factor are their odds raised in total?`,
          answer: total,
          solution: `Independent multipliers multiply: $${or}^{${n}} = ${fmt(total)}$.`,
        }
      },
    },
    {
      id: 'necessary-sufficient',
      make(rng) {
        const cases = [
          {
            statement: 'Everyone with two disabling CFTR mutations develops cystic fibrosis, and nobody without them does.',
            correct: 'The genotype is both necessary and sufficient.',
          },
          {
            statement: 'Smoking causes most lung cancer, but some smokers never get it and some non-smokers do.',
            correct: 'The cause is neither necessary nor sufficient.',
          },
          {
            statement: 'Every case of cervical cancer carries human papillomavirus, but most infected people never develop it.',
            correct: 'The cause is necessary but not sufficient.',
          },
        ]
        const chosen = rng.pick(cases)
        const options = [
          'The genotype is both necessary and sufficient.',
          'The cause is neither necessary nor sufficient.',
          'The cause is necessary but not sufficient.',
          'The cause is sufficient but not necessary.',
        ]
        return {
          kind: 'choice',
          prompt: `${chosen.statement}\n\nWhich description fits?`,
          options,
          correct: options.indexOf(chosen.correct),
          solution: `**Necessary** means the disease cannot occur without it; **sufficient** means it is enough on its
own. Here: ${chosen.correct.toLowerCase()}`,
        }
      },
    },
    {
      id: 'chain-order',
      make(rng) {
        const start = rng.int(0, 2)
        return {
          kind: 'order',
          prompt: 'Put these links of the cystic fibrosis chain in causal order, from cause to consequence.',
          items: CF_CHAIN.slice(start, start + 5),
          solution: `The chain runs gene → protein → cell → tissue → organ → patient. Each arrow is a separate
claim that had to be established on its own.`,
        }
      },
    },
    {
      id: 'which-rung',
      make(rng) {
        const chosen = rng.pick(CF_RUNGS)
        const wrong = CF_RUNGS.filter((rung) => rung.rung !== chosen.rung).map((rung) => rung.rung)
        const options = [chosen.rung, ...rng.shuffle(wrong).slice(0, 3)]
        return {
          kind: 'choice',
          prompt: `In cystic fibrosis, which link of the causal chain does **${chosen.therapy}** act on?`,
          options,
          correct: 0,
          solution: `It acts on ${chosen.rung}. Six real cystic fibrosis therapies attach at six different links of
one chain; that is what makes the chain worth drawing.`,
        }
      },
    },
    {
      id: 'marker-vs-link',
      make() {
        return {
          kind: 'choice',
          prompt: `A protein is found at three times the normal concentration in the blood of patients with a disease,
and the difference is highly statistically significant. What does this establish?`,
          options: [
            'That the protein differs between the groups, and nothing yet about whether it causes the disease, is caused by it, or sits on an unrelated branch.',
            'That the protein is a cause of the disease, since the association is significant.',
            'That lowering the protein would treat the disease.',
            'That the protein is necessary for the disease.',
          ],
          correct: 0,
          solution: `An association identifies a marker. Cause, consequence and bystander all produce the same
measurement. The next topic is about the one kind of evidence that separates them.`,
        }
      },
    },
    {
      id: 'explain-chain',
      make() {
        return {
          kind: 'explain',
          prompt: `A company says its drug "targets the genetic cause of disease X". In three or four sentences,
explain what you would need to know about the causal chain of X before that claim means anything.`,
          modelAnswer: `You need the chain itself: which gene, what the gene's product does, and the steps from the
molecular defect through the cell and tissue to the symptom that bothers the patient. You need to know whether the
genetic cause is necessary and sufficient, or one contributor among many, because a drug against one contributor in
a complex disease can only deliver a fraction of the effect. You need to know which link the drug actually acts on,
since acting on the gene itself, on the mutant protein, or on a consequence three steps downstream are different
interventions with different durability. And you need to know what fraction of patients carry the specific defect
the drug is built around, because a mutation-specific mechanism reaches only the patients with that mutation.`,
          rubric: [
            'Asks for the chain from gene to symptom, not just the gene',
            'Distinguishes a necessary and sufficient cause from one contributor among many',
            'Asks which link the drug acts on',
            'Notes that patient coverage depends on the specific defect',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Cystic fibrosis"',
      url: 'https://en.wikipedia.org/wiki/Cystic_fibrosis',
      detail:
        'CFTR on chromosome 7q31.2, 1,480 amino acids, a chloride ion channel; sweat chloride above 60 mmol/L indicates dysfunctional CFTR and below 30 mmol/L makes the diagnosis unlikely; F508del a three-nucleotide deletion removing phenylalanine 508, listed in the mutation table at 66-70% worldwide frequency, i.e. of alleles, while the prose says it "accounts for 70% of CF cases worldwide and 90% of cases in the United States" (the allele reading is the one that reproduces both the ~90% with at least one copy and the ~45% homozygous share reported in registries); about 1 in 3,000 newborns affected; up to 1 in 25 people of Northern European ancestry a carrier; over 1,900 CF-causing variants described, about 700 recognised as causing CF, only 5 above 1% frequency among patients; causal chain from reduced chloride transport to thin airway surface liquid, failed mucociliary clearance, biofilm infection and airway damage; US predicted median survival 65.4 years in 2024 against 40.1 in 2014.',
    },
    {
      title: 'Wikipedia, "Elexacaftor/tezacaftor/ivacaftor"',
      url: 'https://en.wikipedia.org/wiki/Elexacaftor/tezacaftor/ivacaftor',
      detail:
        'Elexacaftor and tezacaftor are CFTR correctors (helping the mutant protein reach the cell surface), ivacaftor a potentiator (opening the channel); 2019 US approval covered people with at least one F508del, described as about 90% of the CF population; December 2020 expansion to 177 further mutations.',
    },
    {
      title: 'Wikipedia, "Genome-wide association study"',
      url: 'https://en.wikipedia.org/wiki/Genome-wide_association_study',
      detail:
        'Median odds ratio 1.33 per risk SNP, few above 3.0; genome-wide significance threshold p < 5 × 10^-8 because hundreds of thousands to millions of variants are tested; over 3,000 GWA studies covering over 1,800 traits as of 2017.',
    },
    {
      title: 'Wikipedia, "Phenylketonuria"',
      url: 'https://en.wikipedia.org/wiki/Phenylketonuria',
      detail:
        'PAH gene on chromosome 12 encodes phenylalanine hydroxylase, which converts phenylalanine to tyrosine; phenylalanine accumulates and is toxic to the developing brain, also competing with other large neutral amino acids for transport across the blood-brain barrier; about 1 in 12,000 babies (1 in 25,000 in the United States, 1 in 2,600 in Turkey); lifelong low-phenylalanine diet with a target blood concentration of 120-360 µmol/L (2-6 mg/dL); untreated, severe intellectual disability.',
    },
  ],
}

import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Haploid human reference genome, base pairs (Wikipedia, Human genome: GRCh38.p14 ≈ 3.1 × 10⁹ bp). */
const HUMAN_HAPLOID_BP = 3.1e9
/** Protein-coding genes in the human genome (T2T-CHM13 annotation, Nurk et al. 2022: 19,969). */
const CODING_GENES = 19969

/** A whole number with thousands separators, for counts that must be shown exactly. */
function exact(value: number): string {
  return Math.round(value).toLocaleString('en-US')
}

export const genomes: Topic = {
  id: 'l8-genomes',
  level: 8,
  unit: 'reading',
  title: 'Reading a genome',
  summary:
    'Three billion letters, about 20,000 protein-coding genes and only a per cent or two of coding sequence; any two people differ at four to five million sites, and the rare variants that break a gene outright are the most useful evidence in drug discovery.',
  prereqs: ['l8-sequencing'],
  minutes: 22,
  why: `A genome sequence is a three-billion-letter file, and by itself it explains nothing. What makes it useful is
comparison: this person against the reference, people with a disease against people without, a gene broken by chance
against the same gene intact. This topic is where human genetics becomes an engine for finding drug targets, and the
PCSK9 story in it is the cleanest example in medicine of a number read off a genome turning into a medicine.`,
  body: [
    {
      kind: 'text',
      md: `Open the human genome and the first surprise is how little of it looks like instructions.

| | Amount |
|---|---|
| Total length (one copy of each chromosome) | about 3.1 billion base pairs |
| Chromosomes | 24 distinct ones: 22 autosomes plus X and Y (23 pairs in a cell) |
| Protein-coding genes | 19,000-20,000 (19,969 in the 2022 finished assembly) |
| Fraction that codes for protein | about 1-2% |
| Repetitive DNA | about half |
| Transposable elements and their relics | over half of all human DNA: LINEs 20.4%, SINEs 13.1%, LTR retrotransposons 8.3%, DNA transposons 2.9% |

A **transposable element** is a stretch of DNA that copies itself to new positions in the genome; most human ones are
dead copies that can no longer move. That they outweigh the genes is the central fact about genome structure in large
organisms.

Take the coding fraction at the low end of its range, 1%: that is about 31 megabases of coding sequence spread over
roughly 20,000 genes, so **about 1.6 kilobases of coding sequence per gene**, which is around 500 codons, a protein of
500 amino acids. That is the right order for a human protein. Sequencing only those parts is called **exome
sequencing** (an **exon** is a piece of a gene that survives into the final message; see the splicing topic), and it
covers about 1% of the genome, which is why it was the affordable option for a decade.`,
    },
    {
      kind: 'text',
      md: `Genes are also spread thin. Divide 3.1 billion base pairs by 20,000 genes and the average gene gets 155
kilobases of genome to itself, of which 1.6 kb codes. The rest is introns (the parts of a gene cut out of the message),
promoters, enhancers, repeats and sequence with no known job. The enhancers that control a gene can sit hundreds of
kilobases away, which is why the 3D folding of the genome mattered enough for its own topic.`,
    },
    {
      kind: 'text',
      md: `**How much do two people differ?** Single-base differences occur roughly once in a thousand base pairs, about
0.1% of the sequence. That sounds negligible until you multiply it by the length of the genome.

The 1000 Genomes Project sequenced 2,504 people from 26 populations and reported, per genome:

| Kind of difference | Number in one person's genome |
|---|---|
| All sites differing from the reference | 4.1 to 5.0 million |
| Single-nucleotide variants (SNVs) | 3.5 to 4.3 million |
| Short insertions and deletions (indels) | about 546,000 to 625,000 |
| Structural variants (large rearrangements) | about 2,100 to 2,500, affecting roughly 20 million bases |
| Variants with population frequency below 0.5% ("rare") | 40,000 to 200,000, i.e. 1-4% of the total |
| Sites where a protein is truncated outright | 149 to 182 |

Across all 2,504 people the project catalogued over 88 million variants: 84.7 million SNVs, 3.6 million indels and
60,000 structural variants.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Two numbers in that table point in opposite directions, and both are true.

*Most of the variants in your genome are common.* Only 1-4% of them are rarer than 1 in 200 people, so almost
everything that differs between you and the reference also differs in millions of other people.

*Most of the variants in the catalogue are rare.* There are only so many common variants to find (the project's 88
million came overwhelmingly from the rare tail), and rare ones are where the large effects live.`,
    },
    {
      kind: 'check',
      prompt: `In a class, everyone shares one spelling difference from a reference text. Each person also has a
different private typo. Which kind dominates the list of distinct changes? What does one person see?`,
      explanation: `The class list contains many private typos and just one shared difference. Each person sees one of each.
Counting distinct changes and counting their appearances answer different questions.`,
    },
    {
      kind: 'text',
      md: `**Looking for causes: the two ends of the frequency spectrum.**

A **genome-wide association study** (GWAS) genotypes a million or more common variants in a large group of people and
tests each one for association with a trait. Because so many tests are run, the significance threshold has to be
corrected for multiple testing: dividing a 5% error rate by a million tests gives the conventional genome-wide
threshold of $5 \\times 10^{-8}$.

What GWAS finds is real and small. The **odds ratio** compares the odds of having the disease among carriers of a
variant with the odds among non-carriers, so 1 means no effect and 2 means twice the odds. The median odds ratio per
risk variant is about 1.33, and only a few exceed 3.0. So
a common variant typically shifts risk by a third, not by a factor of ten, and hundreds or thousands of such variants
contribute to a trait. Modern studies accordingly use enormous samples: over a million participants in several studies
from 2018, three million in one from 2022. **UK Biobank** alone holds 500,000 people recruited at ages 40-69 between
2006 and 2010, with whole-genome sequences for all of them released in 2023.

Two honest caveats. **Heritability** is the share of a trait's variation within a population that is attributable to
genetic differences, usually estimated by comparing relatives. Added up, the variants found explain considerably less of
a trait's heritability than twin studies suggest it has, the **missing heritability** problem. And a **polygenic score**, which sums a person's risk variants
weighted by effect size, is a population-level predictor whose usefulness for an individual remains disputed.`,
    },
    {
      kind: 'text',
      md: `The other end of the spectrum is more powerful per person. A variant that destroys a gene, in someone walking
around healthy, is a natural experiment: it tells you what happens when that protein is absent for a lifetime,
including whether the absence is safe. The 1000 Genomes figures above say each of us carries 149-182 such
protein-truncating variants, so these experiments are everywhere once you can sequence enough people.`,
    },
    {
      kind: 'text',
      md: `**PCSK9: the example everyone cites.** PCSK9 is a protein made by the liver that binds the receptor for
**LDL** (low-density lipoprotein, the particle that carries cholesterol in blood) and sends it to be destroyed. Fewer
receptors means less cholesterol pulled out of the blood, so more PCSK9 activity means higher LDL.

The genetics arrived from both directions.

- In 2003 Abifadel and colleagues found PCSK9 mutations in families with inherited very high cholesterol. These turned
  out to *increase* PCSK9 activity.
- In 2005 Cohen and colleagues, looking at people with unusually low LDL, found nonsense mutations (changes that stop
  the protein short) in PCSK9. Kotowski and colleagues measured the effect in 2006: the Y142X variant, at an **allele
  frequency** (the share of all copies of that gene in the population which carry it) of 0.19% in self-identified black
  participants, came with about 49% lower LDL in carriers, and C679X, at
  0.72%, with about 37% lower.
- Then the outcome. Cohen and colleagues (2006) followed the Atherosclerosis Risk in Communities cohort, a group of
  people enrolled and then watched for years, for 15 years. The **hazard ratio** quoted below is the rate of new events
  among carriers divided by the rate among non-carriers, so 0.11 means events arrived at a ninth of the rate.
  Among 3,363 black participants, 2.6% carried a PCSK9 nonsense mutation; they had 28% lower mean LDL and an 88% lower
  rate of coronary heart disease (hazard ratio 0.11, 95% CI 0.02-0.81). Among 9,524 white participants, 3.2% carried a
  variant associated with 15% lower LDL and a 47% lower rate (hazard ratio 0.50, 95% CI 0.32-0.79).

Read what that argument gives you before any drug exists. The target is named. The direction is known: *lower* PCSK9.
The size of the effect of lifelong lowering is measured, in people, on the outcome that matters rather than on a
marker. And the safety of lifelong absence is demonstrated by the carriers themselves being healthy.`,
    },
    {
      kind: 'text',
      md: `Three medicines followed, by three different routes to the same instruction. **Antibodies** are immune
proteins that each bind one target very tightly; alirocumab and evolocumab are antibodies that bind and neutralise
PCSK9 in the blood, and both were approved in July and August 2015. Inclisiran, a short RNA that makes the cell destroy
the PCSK9 message before any protein is made from it, was approved by the European Medicines Agency in
December 2020 and the FDA in December 2021. Level 9 takes up what distinguishes those routes; the point here is that
the genome came first.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `An association is not a mechanism, and a variant is not a drug. GWAS usually points at a region, not a gene:
the associated variant is often in non-coding sequence whose target gene has to be worked out separately. And a variant
that lowers a protein from birth is not the same intervention as a drug given at 60; the direction usually carries
over, the magnitude often does not.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Human genome: **3.1 Gb**, **19,000-20,000** protein-coding genes, **1-2%** coding, about **half**
repetitive, one gene per **155 kb** on average. Per person: **4-5 million** differences from the reference, about
**150-180** truncated proteins. GWAS threshold **$5 \\times 10^{-8}$**, median odds ratio **1.33**. PCSK9 nonsense
carriers: **28%** lower LDL, **88%** lower coronary heart disease risk.`,
    },
  ],
  worked: {
    problem: `In the ARIC cohort, 2.6% of 3,363 black participants carried a PCSK9 nonsense mutation, and the hazard
ratio for coronary heart disease in carriers was 0.11. Roughly how many carriers were there? If non-carriers had a 15%
chance of a coronary event over the 15 years, how many events would you expect among carriers, and how many would you
have expected had they carried no protective variant?`,
    steps: [
      'Carriers: $0.026 \\times 3363 = 87$ people.',
      'Expected events without protection: $0.15 \\times 87 = 13.1$.',
      'With a hazard ratio of 0.11 the rate is 11% of that: $0.11 \\times 13.1 = 1.4$ events.',
      'So the protective effect in this group amounts to roughly 12 events avoided out of 13 expected: a large relative effect on a small absolute number, which is why the confidence interval (0.02 to 0.81) is so wide.',
    ],
    answer: `About 87 carriers, about 1 event observed against about 13 expected. The genetics is convincing because
the direction and the mechanism were independently known, not because this single comparison was statistically
overwhelming.`,
  },
  problems: [
    {
      id: 'coding-bases',
      make(rng) {
        const percent = rng.pick([1, 1.5, 2])
        const answer = (HUMAN_HAPLOID_BP * percent) / 100
        return {
          kind: 'numeric',
          prompt: `If ${percent}% of the 3.1 Gb human haploid genome is protein-coding sequence, how many base pairs of coding
sequence is that?`,
          answer,
          unit: 'bp',
          solution: `$3.1 \\times 10^{9} \\times ${percent}/100 =$ ${num(answer)} bp, about ${fmt(answer / 1e6, 2)} megabases.`,
        }
      },
    },
    {
      id: 'coding-per-gene',
      make(rng) {
        const percent = rng.pick([1, 1.5, 2])
        const coding = (HUMAN_HAPLOID_BP * percent) / 100
        const answer = coding / CODING_GENES / 3
        return {
          kind: 'numeric',
          prompt: `Taking ${percent}% of the 3.1 Gb genome as coding sequence, spread over ${exact(CODING_GENES)} protein-coding
genes, how many amino acids long is the average protein? (Three base pairs code for one amino acid.)`,
          answer,
          unit: 'amino acids',
          solution: `Coding sequence: ${num(coding)} bp. Per gene: ${num(coding / CODING_GENES)} bp. Divided by 3 bp per codon:
${num(answer)} amino acids.`,
          hint: 'Coding bases, then per gene, then per codon.',
        }
      },
    },
    {
      id: 'variants-per-genome',
      make(rng) {
        const perBase = rng.pick([
          { label: 'once every 1000 base pairs', rate: 1 / 1000 },
          { label: 'once every 1250 base pairs', rate: 1 / 1250 },
          { label: 'once every 800 base pairs', rate: 1 / 800 },
        ])
        const answer = HUMAN_HAPLOID_BP * perBase.rate
        return {
          kind: 'numeric',
          prompt: `Two human genomes differ at single bases about ${perBase.label}. Over the 3.1 Gb haploid genome, how many such
differences is that?`,
          answer,
          unit: 'sites',
          solution: `$3.1 \\times 10^{9} \\times ${fmt(perBase.rate)} =$ ${num(answer)} sites. The 1000 Genomes Project measured
3.5-4.3 million single-nucleotide variants per genome, so this estimate lands in the right place.`,
        }
      },
    },
    {
      id: 'multiple-testing',
      make(rng) {
        const tests = rng.pick([1e5, 5e5, 1e6, 5e6, 1e7])
        const alpha = rng.pick([0.05, 0.01])
        const answer = alpha / tests
        return {
          kind: 'numeric',
          prompt: `A study tests ${num(tests)} variants for association with a disease and wants no more than a ${alpha * 100}%
chance of a single false positive across the whole study. What per-test p-value threshold does a Bonferroni correction give?`,
          answer,
          unit: 'p-value',
          solution: `${num(alpha)} divided by ${num(tests)} is ${num(answer)}. The same sum with a million tests and a 5%
family-wise error rate gives $5 \\times 10^{-8}$, the conventional genome-wide significance threshold.`,
          hint: 'Divide the error rate you will tolerate by the number of tests.',
        }
      },
    },
    {
      id: 'false-positives',
      make(rng) {
        const tests = rng.pick([1e6, 2e6, 5e6])
        const threshold = rng.pick([0.05, 0.001, 1e-5])
        const answer = tests * threshold
        return {
          kind: 'numeric',
          prompt: `Suppose none of ${num(tests)} tested variants has any real effect, and you call a result significant whenever
the p-value is below ${num(threshold)}. How many significant results would you expect anyway?`,
          answer,
          unit: 'variants',
          solution: `Under the null hypothesis the p-value is uniform, so the expected count is just
${num(tests)} $\\times$ ${num(threshold)} $=$ ${num(answer)}. This is why the threshold has to be so small.`,
        }
      },
    },
    {
      id: 'carrier-count',
      make(rng) {
        const freq = rng.pick([0.026, 0.032, 0.0072, 0.0019])
        const cohort = rng.pick([3363, 9524, 500000, 50000])
        const answer = freq * cohort
        return {
          kind: 'numeric',
          prompt: `A variant is carried by ${(freq * 100).toFixed(2)}% of people. How many carriers would you expect in a cohort
of ${exact(cohort)}?`,
          answer,
          unit: 'carriers',
          solution: `${exact(cohort)} $\\times$ ${freq} $=$ ${num(answer)} carriers.`,
          hint: 'Rare variants need large cohorts: this is the whole argument for biobanks.',
        }
      },
    },
    {
      id: 'hazard-ratio',
      make(rng) {
        const hr = rng.pick([0.11, 0.5, 0.78, 0.33])
        const baseRisk = rng.pick([0.05, 0.1, 0.15, 0.2])
        const answer = baseRisk * (1 - hr) * 100
        return {
          kind: 'numeric',
          prompt: `Carriers of a protective variant have a hazard ratio of ${hr} for a disease. In a population where
non-carriers have a ${baseRisk * 100}% chance of the event over the study period, by how many percentage points is a carrier's
absolute risk lower? (Treat the hazard ratio as a straight multiplier on the risk.)`,
          answer,
          unit: 'percentage points',
          solution: `Carrier risk: $${baseRisk * 100}\\% \\times ${hr} = ${fmt(baseRisk * hr * 100)}\\%$. Difference:
$${baseRisk * 100}\\% - ${fmt(baseRisk * hr * 100)}\\% =$ ${num(answer)} percentage points. A large relative reduction can still be
a small absolute one when the baseline risk is low.`,
          hint: 'Absolute and relative reductions are different numbers.',
        }
      },
    },
    {
      id: 'gene-spacing',
      make(rng) {
        const genes = rng.pick([CODING_GENES, 20000, 4300, 6300])
        const genome = genes === 4300 ? 4.6e6 : genes === 6300 ? 1.22e7 : HUMAN_HAPLOID_BP
        const label = genes === 4300 ? '*E. coli* (4.6 Mb)' : genes === 6300 ? 'budding yeast (12.2 Mb)' : 'the human haploid genome (3.1 Gb)'
        const answer = genome / genes
        return {
          kind: 'numeric',
          prompt: `${label} has about ${exact(genes)} protein-coding genes. How many base pairs of genome are there per gene on
average?`,
          answer,
          unit: 'bp per gene',
          solution: `${num(genome)} / ${exact(genes)} $\\approx$ ${num(answer)} bp per gene. Bacteria pack their genes almost
end to end; human genes sit in a sea of non-coding sequence.`,
        }
      },
    },
    {
      id: 'why-loss-of-function',
      make() {
        return {
          kind: 'choice',
          prompt:
            'Why is a healthy adult who carries two broken copies of a gene unusually valuable evidence when choosing a drug target?',
          options: [
            'They show what a lifetime without that protein does, including the direction of the effect and the fact that losing it is tolerated, which is exactly what a drug blocking the protein would do.',
            'They prove the gene is not essential, so the protein can be ignored as a target.',
            'They let the effect size of a drug be predicted precisely, because genetic and pharmacological effects are the same size.',
            'Their variant can be given to patients directly, which is faster than developing a drug.',
          ],
          correct: 0,
          solution: `A loss-of-function human is nature's version of a lifelong drug trial with perfect adherence. It gives the
target, the direction and a safety signal. It does not give the magnitude of a drug's effect, because lifelong absence from
birth is a different exposure from a drug started in middle age.`,
        }
      },
    },
    {
      id: 'rare-vs-common',
      make() {
        return {
          kind: 'choice',
          prompt:
            'Only about 1-4% of the variants in any one person\'s genome are rarer than 1 in 200 people, yet the great majority of the 88 million variants catalogued across 2,504 people are rare. How can both be true?',
          options: [
            'There are few common variants but each appears in nearly everyone, while there are very many rare variants and each appears in almost no one; so the catalogue is dominated by rare variants and each individual genome by common ones.',
            'Rare variants are mostly sequencing errors, so they inflate the catalogue without appearing in any real genome.',
            'Rare variants occur only in populations that were under-sampled, so they are missing from individual genomes.',
            'The two figures count different things: the catalogue counts alleles and individual genomes count sites, which differ by a factor of two.',
          ],
          correct: 0,
          solution: `A common variant is counted once in the catalogue and found in millions of people; a singleton is counted
once in the catalogue and found in one. Summing over people weights by frequency; listing distinct variants does not.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia, "Human genome"',
      url: 'https://en.wikipedia.org/wiki/Human_genome',
      detail:
        'About 3.1 billion bp haploid (GRCh38.p14, July 2023); 19,000-20,000 protein-coding genes; coding DNA about 1-2%, exome sequencing covers about 1%; repetitive DNA about 50%, transposable elements over half of total DNA (LINEs 20.4%, SINEs 13.1%, LTR retrotransposons 8.3%, DNA transposons 2.9%); 24 distinct chromosomes; SNPs about 1 in 1,000 bp, roughly 0.1% divergence.',
    },
    {
      title: '1000 Genomes Project Consortium (2015), "A global reference for human genetic variation", Nature 526:68-74',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4750478/',
      detail:
        'Over 88 million variants: 84.7 million SNPs, 3.6 million short indels, 60,000 structural variants, from 2,504 individuals in 26 populations. Per genome: 4.1-5.0 million sites differing from the reference; 3.5-4.3 million SNPs; 546,000-625,000 indels; 2,100-2,500 structural variants affecting about 20 Mb; 40,000-200,000 variants (1-4%) below 0.5% frequency; 149-182 protein-truncating variants.',
    },
    {
      title: 'Nurk et al. (2022), "The complete sequence of a human genome", Science 376:44-53',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9186530/',
      detail: 'T2T-CHM13 annotation: 63,494 genes of which 19,969 protein-coding; total 3,054,815,472 bp nuclear DNA.',
    },
    {
      title: 'Wikipedia, "Genome-wide association study"',
      url: 'https://en.wikipedia.org/wiki/Genome-wide_association_study',
      detail:
        'Arrays typically genotype a million or more SNPs; genome-wide significance threshold 5 × 10⁻⁸ as a multiple-testing correction; median odds ratio 1.33 per risk SNP, few above 3.0; samples over 1 million (several 2018 studies; 1.1 million for educational attainment) and 3 million in a 2022 study; missing heritability; disagreement over the prognostic value of polygenic scores.',
    },
    {
      title: 'Wikipedia, "UK Biobank"',
      url: 'https://en.wikipedia.org/wiki/UK_Biobank',
      detail:
        'About 500,000 participants aged 40-69 at recruitment, recruited 2006-2010; array of 820,967 SNPs; exomes for about 470,000 by 2023; whole-genome sequences for all 500,000 released in 2023.',
    },
    {
      title: 'Cohen, Boerwinkle, Mosley & Hobbs (2006), "Sequence variations in PCSK9, low LDL, and protection against coronary heart disease", N Engl J Med 354:1264-1272',
      url: 'https://europepmc.org/article/MED/16554528',
      detail:
        'ARIC cohort followed 15 years. Black participants (3,363): 2.6% carried PCSK9 nonsense mutations, with a 28% reduction in mean LDL cholesterol and an 88% reduction in the risk of coronary heart disease (HR 0.11, 95% CI 0.02-0.81, P = 0.03). White participants (9,524): 3.2% carried a sequence variation with a 15% reduction in LDL and a 47% reduction in risk (HR 0.50, 95% CI 0.32-0.79, P = 0.003). Every figure above read from the published abstract (PMID 16554528) through Europe PMC on 12 December 2026, the publisher page being unreachable.',
    },
    {
      title: 'Kotowski et al. (2006), "A spectrum of PCSK9 alleles contributes to plasma levels of low-density lipoprotein cholesterol", Am J Hum Genet 78:410-422',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1380285/',
      detail:
        'Nonsense allele frequencies in black participants: Y142X 0.19%, C679X 0.72%. LDL-C in heterozygotes: 48.6% lower (50.9 mg/dl) for Y142X, 36.9% lower (38.7 mg/dl) for C679X; the introduction summarises the two as roughly a 40% reduction.',
    },
    {
      title: 'Wikipedia, "PCSK9"',
      url: 'https://en.wikipedia.org/wiki/PCSK9',
      detail:
        'PCSK9 directs the LDL receptor for degradation; Abifadel et al. 2003 linked gain-of-function mutations to autosomal dominant hypercholesterolaemia; Cohen et al. 2005 found frequent nonsense mutations in people of African descent with low LDL. Alirocumab (Praluent) FDA-approved 24 July 2015, evolocumab (Repatha) 27 August 2015; inclisiran (Leqvio) EMA December 2020, FDA December 2021.',
    },
  ],
}

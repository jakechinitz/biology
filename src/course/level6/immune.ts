import { num } from '../answers'
import { BODY_TEMPERATURE, GAS_CONSTANT } from '../constants'
import type { Topic } from '../types'

/**
 * Energy cost of a tenfold change in affinity at body temperature: RT ln 10 ≈ 5.9 kJ/mol
 * (the convention used in l1-binding).
 */
const kJ_PER_DECADE = (GAS_CONSTANT * BODY_TEMPERATURE * Math.LN10) / 1000

/** 1 kcal = 4.184 kJ (NIST). Germinal-centre energies are usually quoted in kcal/mol. */
const KJ_PER_KCAL = 4.184

export const immune: Topic = {
  id: 'l6-immune',
  level: 6,
  unit: 'breakdown',
  title: 'The immune system: a distributed decision',
  summary:
    'No cell knows what the infection is. Each lymphocyte carries one randomly built receptor, and the few that happen to fit are amplified fifty-thousand-fold in a week: a search run by selection, inside the body, in days.',
  prereqs: ['l6-cell-communication', 'l1-binding'],
  minutes: 25,
  why: `A white blood cell can recognise a target the body has never encountered. Where did the matching receptor
come from? Follow the rare cell that happens to match, then count its descendants.`,
  body: [
    {
      kind: 'media',
      id: 'neutrophil-chasing-bacterium-rogers',
      caption:
        'Real footage (David Rogers, Vanderbilt, 1950s), not a drawing. The large crawling cell is a neutrophil, the commonest white blood cell; the small dot it pursues is a bacterium. Notice that the neutrophil follows the bacterium through turns: it is reading a chemical trail, the chemotaxis of Level 5.',
    },
    {
      kind: 'text',
      md: `The neutrophil in that clip is doing the easy half of immunity. It recognises bacteria **in general**: a
neutrophil is born knowing what bacteria smell like, and it will chase one it has never met.

The hard half is recognising something **in particular**, including molecules that no ancestor of yours ever
encountered, while not attacking your own liver. This topic is about how a body with no commander solves that.`,
    },
    {
      kind: 'text',
      md: `**The two halves.** Immunology splits the system in two, and the split is about where the receptors come from.

| | Innate | Adaptive |
|---|---|---|
| Receptors | inherited, same in every individual | built at random in each cell, during that cell's life |
| What it sees | classes of molecule shared by whole groups of microbes | one specific molecular shape |
| Speed | minutes to hours | 4-7 days the first time |
| Memory | little | strong and long |

The innate side uses **pattern recognition receptors**: proteins that bind molecules microbes cannot easily do
without. Humans have ten **Toll-like receptors** (TLRs), a family named after a fly gene; TLR4 binds
lipopolysaccharide, a sugar-and-fat molecule in the outer wall of many bacteria, and TLR3 binds double-stranded RNA,
which is a sign of a virus copying itself. The **complement** system, a cascade of blood proteins named C1 to C9 and
several more, punches holes in bacteria and tags them for eating.

Inherited receptors are cheap and fast, and they are also predictable. A microbe that mutates its way out of them
is out of them for good, for every human alive. The adaptive side exists because of that.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Scale.** A reference 73 kg adult carries about $1.8 \\times 10^{12}$ immune cells weighing about
1.2 kg. About 40% of them are **lymphocytes** (the cells of the adaptive side: T cells and B cells), about 40% of
the cells sit in bone marrow and 39% in lymph nodes and spleen, and only about **2%** are in the blood at any moment.
Bone marrow makes more than 100 billion neutrophils a day.`,
    },
    {
      kind: 'text',
      md: `**The receptor is built, not inherited.** A **lymphocyte** is a small white blood cell that carries one kind
of receptor and nothing else. T cells carry a **T cell receptor** (TCR), which reads short protein fragments held up
by other cells; B cells carry an **antibody** (a Y-shaped protein that binds a target directly; the same molecule,
secreted, is what a vaccine makes).

A human genome has fewer than 25,000 genes, so the receptors cannot be written down one by one. Instead each
developing lymphocyte cuts and pastes its own receptor gene out of a kit of parts: several **V**, **D** and **J**
segments, joined in a random combination, with a few bases chewed off and a few random bases added at each join.
This is **V(D)J recombination**, done by the enzymes RAG1 and RAG2.

The arithmetic of the kit is the point. Counting segment combinations alone gives something of the order of
$10^{11}$ possible receptors; adding the random trimming and insertion at the joins takes the potential αβ T cell
receptor repertoire above $10^{20}$. (The first figure is a rough count, quoted differently in different places; the
second comes from a review that sets out the calculation.)`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `A human holds $10^{11}$ to $10^{12}$ T cells, among them at least about $2.5 \\times 10^7$ **different**
receptors (a mouse: about $10^8$ T cells, at least $2 \\times 10^6$ different receptors). Against a potential
$10^{20}$, a person carries a sample of about one part in $4 \\times 10^{12}$ of what could be built.`,
    },
    {
      kind: 'text',
      md: `**So why does it work?** Because a receptor does not need to be perfect, only good enough to bind. From
the binding topic, occupancy of a site is $c/(c + K_d)$: a receptor with a weak $K_d$ still binds some of the time, and
a cell that binds at all can be told to divide. Fewer than 0.01% of lymphocytes bind any given target. The job of
the system is to find those few and make more of them.

This is **clonal selection**, Macfarlane Burnet's idea. The **antigen**, which is the name for whatever a receptor
binds (a fragment of a virus protein, a bacterial sugar, a pollen grain's protein), does not instruct a cell what to
make; it selects the cells that already make a receptor for it. The population, not the cell, does the recognising,
and receptors built this way are called **antigen receptors**.`,
    },
    {
      kind: 'check',
      prompt: `Suppose a rare cell already recognises a particular target. After an immune response, many cells recognise
it. Must each have independently discovered a receptor that fits?`,
      explanation: `A single matching cell can leave many descendants carrying the same receptor. This is why the frequency of
a receptor after a response says little about how often it arose independently.`,
    },
    {
      kind: 'text',
      md: `**Clonal expansion, in numbers.** Blattman and colleagues counted the naive T cells in a mouse able to see
one particular viral peptide, from the lymphocytic choriomeningitis virus (LCMV, a mouse virus immunologists use as
their standard infection). They found about 56 such cells per spleen, roughly 100 to 200 in the whole animal: a
frequency of about 1 in $2 \\times 10^5$.

Eight days after infection there were about $10^7$ of them. That is a more than 50,000-fold expansion, which needs
more than 14 doublings in 8 days, so one division roughly every 12 hours, sustained for a week.

A body cannot store a library of every possible receptor. It stores a sparse sample and amplifies on demand.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `The immune response is a search by selection, run in days instead of generations: random variation
(V(D)J), a test (binding), and differential reproduction (clonal expansion). Nothing in it knows what the pathogen
is, in the same sense that nothing in evolution knows what the environment is.`,
    },
    {
      kind: 'text',
      md: `**Not attacking yourself.** A receptor built at random will often fit you. T cells are screened in the
**thymus**, an organ above the heart that exists mostly to kill its own cells. A developing T cell must bind the
body's display molecules weakly (if it binds nothing it is useless and dies by neglect) and must not bind them
strongly with a self fragment (if it does, it is dangerous and is killed).

The yield is brutal. In mice, 75-80% of cells fail the first test, only 20-50% of the survivors get through the
second, and about 5% or fewer of the cells at that stage ever mature: roughly 93-94% are lost. A mouse thymus still
exports one to three million finished T cells a day.

Deletion cannot be the whole story, because some self-reactive cells always escape, and because the body must
tolerate food and gut bacteria it has no gene for. The next topic is about the cells that handle the rest.`,
    },
    {
      kind: 'text',
      md: `**Getting better during the response: affinity maturation.** B cells that have been activated gather in
**germinal centres**, structures inside lymph nodes, and there they do something no other cell in the body does: they
mutate their own receptor gene on purpose. **Somatic hypermutation** runs at $10^5$ to $10^6$ times the ordinary
mutation rate of the genome, aimed at the part of the gene that contacts the target, and leaves roughly half the
daughter cells carrying a new mutation. Cells divide about four times a day; those whose antibody binds better get
survival signals from helper T cells and go round again.

Modelling of this cycle puts the achievable gain in binding free energy at about 0.4 kcal/mol per useful mutation and
about nine mutations over a two-week response, against an observed benchmark of roughly a hundredfold improvement in
affinity. The worked example converts that energy into a $K_d$.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"The immune system recognises the pathogen" is shorthand for something that no cell in it does. One
lymphocyte has one receptor and no information about the infection; it divides when its receptor is occupied.
Recognition is a property of the population's composition after selection, not of any member.`,
    },
    {
      kind: 'text',
      md: `Everything later in the course that touches medicine runs through this topic: antibody drugs are one
selected clone's product made in a factory, vaccines are clonal expansion plus memory on purpose, mRNA medicines put
the target inside your own cells, and CAR-T therapy hands a patient's T cells a receptor chosen by a person instead of
by V(D)J.`,
    },
  ],
  worked: {
    problem: `A germinal-centre response improves an antibody by nine mutations, each worth about 0.4 kcal/mol of
binding free energy. (a) What is the total gain in kJ/mol? (b) Using the convention from the binding topic, that
5.9 kJ/mol buys a tenfold tighter $K_d$ at 37 °C, by what factor does $K_d$ improve? (c) If the starting antibody had
$K_d = 2$ µM, where does it end up?`,
    steps: [
      '(a) $9 \\times 0.4 = 3.6$ kcal/mol, and $3.6 \\times 4.184 = 15.1$ kJ/mol.',
      '(b) Decades of improvement: $15.1 / 5.9 = 2.55$, so the factor is $10^{2.55} \\approx 360$.',
      '(c) $K_d = 2\\,\\text{µM} / 360 \\approx 5.6$ nM.',
    ],
    answer: `About 15 kJ/mol, a few hundredfold tighter, taking a micromolar antibody into the nanomolar range. Nine
chance mutations, each worth less than a hydrogen bond, is the whole difference between a first-response antibody and
a therapeutic-grade one. The published model's own conversion gives up to about 450-fold for an optimal germinal
centre; the measured benchmark is around 100-fold, so treat a few hundredfold as the ceiling, not the typical case.`,
  },
  problems: [
    {
      id: 'expansion-fold',
      make(rng) {
        const start = rng.pick([100, 150, 200, 300])
        const peak = rng.pick([1e6, 5e6, 1e7, 2e7])
        const fold = peak / start
        return {
          kind: 'numeric',
          prompt: `A mouse starts with ${start} naive T cells able to see one viral peptide. Eight days after
infection there are ${num(peak)} of their descendants. What is the fold expansion?`,
          answer: fold,
          unit: '×',
          solution: `${num(peak)} / ${start} = ${num(fold)}.`,
        }
      },
    },
    {
      id: 'divisions-needed',
      make(rng) {
        const fold = rng.pick([1000, 5000, 20000, 50000, 100000])
        const divisions = Math.log2(fold)
        return {
          kind: 'numeric',
          prompt: `A clone of T cells expands ${fold.toLocaleString('en-US')}-fold with no cell death. How many
divisions does that take, at minimum?`,
          answer: divisions,
          unit: 'divisions',
          solution: `$2^n = ${fold}$, so $n = \\log_2 ${fold} \\approx$ ${num(divisions)}.`,
          hint: 'Each division doubles the clone.',
        }
      },
    },
    {
      id: 'division-time',
      make(rng) {
        const fold = rng.pick([20000, 50000, 100000])
        const days = rng.pick([6, 7, 8])
        const hours = (days * 24) / Math.log2(fold)
        return {
          kind: 'numeric',
          prompt: `A T cell clone expands ${fold.toLocaleString('en-US')}-fold in ${days} days, with no cell death.
What is the average time between divisions, in hours?`,
          answer: hours,
          unit: 'h',
          solution: `Divisions $= \\log_2 ${fold} \\approx$ ${num(Math.log2(fold))}. Time per division
$= ${days} \\times 24 / ${fmt2(Math.log2(fold))} \\approx$ ${num(hours)} h.`,
        }
      },
    },
    {
      id: 'affinity-from-energy',
      make(rng) {
        const mutations = rng.pick([4, 6, 8, 9, 12])
        const perMutation = rng.pick([0.3, 0.4, 0.5])
        const kJ = mutations * perMutation * KJ_PER_KCAL
        const fold = 10 ** (kJ / kJ_PER_DECADE)
        return {
          kind: 'numeric',
          prompt: `Affinity maturation fixes ${mutations} mutations, each worth ${perMutation} kcal/mol of binding
free energy. Taking 5.9 kJ/mol per tenfold change in $K_d$ and 1 kcal = 4.184 kJ, by what factor does $K_d$ improve?`,
          answer: fold,
          unit: '×',
          tolerance: 0.1,
          solution: `$\\Delta\\Delta G = ${mutations} \\times ${perMutation} \\times 4.184 = ${fmt2(kJ)}$ kJ/mol.
Decades of improvement: $${fmt2(kJ)}/5.9 = ${fmt2(kJ / kJ_PER_DECADE)}$, so the factor is
$10^{${fmt2(kJ / kJ_PER_DECADE)}} \\approx$ ${num(fold)}.`,
        }
      },
    },
    {
      id: 'thymic-yield',
      make(rng) {
        const positive = rng.pick([20, 22, 25])
        const negative = rng.pick([20, 30, 50])
        const start = rng.pick([1e6, 5e6, 1e7])
        const survivors = start * (positive / 100) * (negative / 100)
        return {
          kind: 'numeric',
          prompt: `Of developing T cells at the selection stage, ${positive}% pass positive selection, and
${negative}% of those also pass negative selection. Starting from ${num(start)} cells, how many mature?`,
          answer: survivors,
          unit: 'cells',
          solution: `${num(start)} × ${positive / 100} × ${negative / 100} = ${num(survivors)}: about
${num((positive / 100) * (negative / 100) * 100)}% of the starting cells.`,
        }
      },
    },
    {
      id: 'repertoire-coverage',
      make(rng) {
        const potential = rng.pick([1e15, 1e18, 1e20])
        const held = rng.pick([2e6, 2.5e7, 1e8])
        const fraction = held / potential
        return {
          kind: 'numeric',
          prompt: `An animal holds ${num(held)} different T cell receptors, out of a potential repertoire of
${num(potential)}. What fraction of the possible receptors does it carry?`,
          answer: fraction,
          solution: `${num(held)} / ${num(potential)} = ${num(fraction)}. The repertoire is a sample, not a catalogue;
cross-reactivity (one receptor binding many similar peptides) is what makes such a sparse sample useful.`,
        }
      },
    },
    {
      id: 'why-somatic',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why are antigen receptors assembled at random in each lymphocyte instead of being encoded as genes, one per receptor?',
          options: [
            'A genome of fewer than 25,000 genes cannot hold $10^{11}$ or more distinct receptors, so the kit of V, D and J parts plus random joining generates the diversity instead.',
            'Random assembly makes the receptors bind more tightly than inherited ones could.',
            'Inherited receptors would be rejected by the thymus.',
            'Each receptor gene is too long to fit in a chromosome.',
          ],
          correct: 0,
          solution:
            'The diversity is combinatorial: a few hundred segments joined in random combinations with random trimming and insertion gives a potential repertoire above $10^{20}$, which no gene-per-receptor scheme could store.',
        }
      },
    },
    {
      id: 'innate-vs-adaptive',
      make(rng) {
        // One shared wording for the innate answer, so that the two innate cases never offer a
        // second option that is also true of them.
        const INNATE = 'Innate: inherited, the same in everyone, and aimed at a feature shared by many microbes.'
        const ADAPTIVE = 'Adaptive: a receptor built by V(D)J recombination, selected and expanded from a rare clone.'
        const cases = [
          {
            what: 'A receptor on a macrophage binds lipopolysaccharide from the wall of a gut bacterium within minutes of a wound.',
            correct: INNATE,
          },
          {
            what: 'Six days after a first vaccination, cells appear that bind one specific protein from the vaccine and no other.',
            correct: ADAPTIVE,
          },
          {
            what: 'Complement proteins punch holes in a bacterium that no one in this patient has encountered before.',
            correct: INNATE,
          },
        ]
        const chosen = rng.pick(cases)
        const wrong = [
          'Adaptive: the cell mutated its receptor gene during the response to fit this target.',
          INNATE,
          ADAPTIVE,
          'Neither: this is a non-immune stress response of the tissue.',
        ].filter((option) => option !== chosen.correct)
        const options = [chosen.correct, ...wrong.slice(0, 3)]
        return {
          kind: 'choice',
          prompt: `${chosen.what} Which description fits?`,
          options,
          correct: 0,
          solution:
            'The test is where the receptor came from: inherited and shared by everyone (innate), or built at random in that cell and selected during the response (adaptive).',
        }
      },
    },
    {
      id: 'response-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the stages of a first adaptive response to a new infection in order.',
          items: [
            'Innate cells detect general microbial patterns within hours and carry fragments of the microbe to a lymph node',
            'Among millions of lymphocytes, the rare ones whose randomly built receptor binds a fragment are activated',
            'Those clones divide every few hours, expanding tens of thousands of fold over about a week',
            'In germinal centres, B cells mutate their receptor genes and the better binders are selected again',
            'Long-lived memory cells remain, so the same microbe meets a large pre-selected population next time',
          ],
          solution:
            'Innate detection buys the days that selection and expansion need; affinity maturation then improves the binders during the response, and memory removes the delay next time.',
        }
      },
    },
    {
      id: 'distributed',
      make() {
        return {
          kind: 'explain',
          prompt:
            'In three or four sentences, explain in what sense the immune system makes a decision that no cell in it makes, and name the three ingredients that make this possible.',
          modelAnswer: `Each lymphocyte carries one receptor built at random and has no information about the
infection; all it does is divide when its receptor is occupied. The decision "this is the thing to attack" is
expressed in the composition of the population after selection, not inside any cell. The ingredients are random
variation (V(D)J recombination), a test that is just physics (binding, with occupancy $c/(c+K_d)$), and differential
reproduction (clonal expansion of whatever bound), which is the same structure as natural selection run over days
inside one body.`,
          rubric: [
            'States that an individual lymphocyte has one random receptor and no knowledge of the pathogen',
            'Locates the recognition in the population composition after selection',
            'Names random generation of receptors, binding as the test, and clonal expansion as the amplifier',
            'Draws the parallel with natural selection or another selection process',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  media: ['neutrophil-phagocytosis-mrsa-niaid'],
  sources: [
    {
      title: 'Sender et al. (2023), "The total mass, number, and distribution of immune cells in the human body", PNAS 120',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10623016/',
      detail:
        'Reference 73 kg man: ≈1.8 × 10^12 immune cells (CI 1.5-2.3 × 10^12), ≈1.2 kg; lymphocytes ≈40% of cells (≈7.6 × 10^11); neutrophils ≈7 × 10^11; bone marrow ≈40% of cells, lymphatic system ≈39%, blood ≈2%.',
    },
    {
      title: 'Wikipedia, "Innate immune system"',
      url: 'https://en.wikipedia.org/wiki/Innate_immune_system',
      detail:
        'Pattern recognition receptors and PAMPs; complement proteins C1-C9; neutrophils 50-60% of circulating leukocytes; bone marrow makes more than 100 billion neutrophils per day.',
    },
    {
      title: 'Wikipedia, "Toll-like receptor"',
      url: 'https://en.wikipedia.org/wiki/Toll-like_receptor',
      detail:
        'TLR1-TLR13 identified in humans and mice together; humans lack TLR11-13 (so ten in humans) and mice lack functional TLR10; TLR4 binds lipopolysaccharide, TLR3 double-stranded RNA.',
    },
    {
      title: 'Wikipedia, "Adaptive immune system"',
      url: 'https://en.wikipedia.org/wiki/Adaptive_immune_system',
      detail:
        '4-7 days to mount a significant primary response; fewer than 25,000 genes in the genome; more than 10^12 different antibody molecules producible; fewer than 0.01% of lymphocytes bind a given antigen; about 2% of lymphocytes in peripheral blood.',
    },
    {
      title: 'Wikipedia, "V(D)J recombination"',
      url: 'https://en.wikipedia.org/wiki/V(D)J_recombination',
      detail:
        'Human heavy chain 44 V, 27 D, 6 J segments; RAG1/RAG2 and the 12/23 rule; roughly 3 × 10^11 segment combinations possible before junctional diversity; P and N nucleotide addition by TdT with exonucleolytic trimming.',
    },
    {
      title: 'Zarnitsyna, Evavold, Schoettle, Blattman & Antia (2013), "Estimating the diversity, completeness, and cross-reactivity of the T cell repertoire", Frontiers in Immunology 4:485',
      url: 'https://www.frontiersin.org/articles/10.3389/fimmu.2013.00485/full',
      detail:
        'Potential αβ TCR repertoire upward of 10^20; realised lower bounds about 2 × 10^6 distinct TCRs in a mouse and about 2.5 × 10^7 in a human (Arstila et al.); mice ~10^8 T cells, humans 10^11-10^12.',
    },
    {
      title: 'Blattman et al. (2002), "Estimating the precursor frequency of naive antigen-specific CD8 T cells", J. Exp. Med. 195:657',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2193761',
      detail:
        'About 56 DbGP33-specific naive CD8 T cells per spleen (46-65), roughly 100-200 per mouse, frequency ≈1 in 2 × 10^5; about 10^7 effector cells by day 8 after LCMV infection, so >50,000-fold expansion and more than 14 divisions.',
    },
    {
      title: '"Theories and Quantification of Thymic Selection", Frontiers in Immunology 5:13 (2014)',
      url: 'https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2014.00013/full',
      detail:
        'In mice ≤5% of double-positive thymocytes mature; 75-80% fail positive selection; 20-50% of positively selected cells survive negative selection; ~93-94% of DP cells lost; 1-3 × 10^6 mature cells exported per day.',
    },
    {
      title: 'Meyer-Hermann, Deutsch & Or-Guil, "Optimality of mutation and selection in germinal centers", PLoS Computational Biology (2010)',
      url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2880589/',
      detail:
        'About 4 divisions per day; roughly one of two daughter cells mutated per division; optimal affinity improvement 450-fold (70-fold for an isolated germinal centre of 3,000 B cells) against an observed benchmark of ~100-fold; ln(450)kT = 3.6 kcal/mol, ≈0.4 kcal/mol per mutation, about 9 mutations; optimum reached in ~16 days.',
    },
    {
      title: 'Wikipedia, "Somatic hypermutation"',
      url: 'https://en.wikipedia.org/wiki/Somatic_hypermutation',
      detail: 'Mutation of the B cell receptor locus at 10^5-10^6 times the genome background rate, concentrated in the complementarity-determining regions.',
    },
    { title: 'Janeway\'s Immunobiology, 9th-10th ed.', detail: 'Chs. 3-5 (innate recognition), 5 (receptor gene rearrangement), 8-10 (T cell development, adaptive responses) as general reference.' },
  ],
}

/** Two significant figures, plain (for use inside a LaTeX exponent where `num` would nest math). */
function fmt2(value: number): string {
  return String(Number(value.toPrecision(3)))
}

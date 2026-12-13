import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Coupé et al. (2019): mean information rate 39.15 bits/s across 17 languages. */
const INFO_RATE = 39.15
/** Information density per syllable, bits (Coupé et al. 2019): Basque 4.8 to Vietnamese 8.0. */
const DENSITIES = [
  { lang: 'Basque', bits: 4.8 },
  { lang: 'Vietnamese', bits: 8.0 },
]

const BREAKTHROUGHS = [
  'Steering: early bilaterians with a front end and a first brain',
  'Reinforcing: early vertebrates learning by trial and error with dopamine and the basal ganglia',
  'Simulating: early mammals imagining options with the neocortex and hippocampus',
  'Mentalizing: early primates modelling their own and others\' minds',
  'Speaking: humans sharing simulations through language',
]

export const speaking: Topic = {
  id: 'l7-speaking',
  level: 7,
  unit: 'history',
  title: 'Breakthrough 5: speaking',
  summary:
    'Language lets one brain change the simulation running in another, at about 39 bits per second in every language measured. Humans have unusual control of the voice, the FOXP2 story is more modest than its headlines, and faithful transmission lets culture accumulate. Bennett argues language models learned the words without the simulation beneath.',
  prereqs: ['l7-mentalizing'],
  minutes: 28,
  confidence: 'mainstream',
  why: `Every earlier breakthrough had to be rediscovered by each animal or passed on slowly through genes. Language lets one
mind hand its simulations to another, so knowledge can pile up across generations. This topic separates what is known
(how fast speech carries information, how humans control their voices, what the FOXP2 gene does and does not show,
why human culture accumulates) from interpretation, including Max Bennett's view of what today's language models have
and lack. It closes the unit's history and leads into *Brains and artificial neural networks*.`,
  body: [
    {
      kind: 'text',
      md: `**A sentence moves a simulation.** "The spare key is under the blue flowerpot by the back door." Hearing that, you can
walk to a door you have never seen and find a key you never watched being hidden. Nothing physical travelled except a
few seconds of sound, yet your model of the world changed and you can act on it.

Bennett's fifth breakthrough, **speaking**, is this: language as a way of sharing simulations between brains. In his
account it sits on top of the previous two. You need a simulator (Breakthrough 3) to have something to share, and you
need a model of the listener's mind (Breakthrough 4) to know what they lack and how to fill it in. His 2021 paper adds
that he makes no specific claim about the neural mechanism of language itself.`,
    },
    {
      kind: 'text',
      md: `**How fast does speech carry information?** A **bit** is the information in one yes-or-no choice between two equally
likely options. Coupé and colleagues (2019) recorded 170 native speakers reading the same texts in 17 languages from
9 families and measured two things per syllable and per second:

| Quantity | Range found |
|---|---|
| Speech rate | about 4.3 to 9.1 syllables per second across speakers (mean 6.6) |
| Information per syllable | 4.8 bits (Basque) to 8.0 bits (Vietnamese) |
| Information rate | mean ${INFO_RATE} bits per second, standard deviation about 5 |

Languages that pack less information into each syllable are spoken faster, so the information rate comes out similar
everywhere: about 39 bits per second. The trade-off suggests the limit is set by the speakers' and listeners' brains,
not by any one language.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `Speech: about **39 bits/s** in all 17 languages measured; **4.3-9.1** syllables/s; **4.8-8.0** bits per syllable.
Oldest *Homo sapiens* fossils: about **315,000 years** (Jebel Irhoud, Morocco).`,
    },
    {
      kind: 'check',
      prompt: `One speaker produces twice as many syllables per second, with half as much information per syllable. Who
transmits more information in the same time?`,
      explanation: `They tie. Multiply syllables per second by bits per syllable and the syllables cancel. A rapid stream of
predictable syllables can carry as much information as a slower stream of surprising ones.`,
    },
    {
      kind: 'text',
      md: `**What is special in humans? First, the voice.** Many animals call, but few control their calls as precisely and
flexibly as humans control speech. The **larynx** (voice box) is driven by motor neurons in the brainstem. In humans,
the motor cortex area for the larynx sends a **direct** projection to those motor neurons; in monkeys the route is
indirect. Damage to that cortical area in monkeys leaves their calls almost unchanged, while in humans damage on both
sides can leave a person unable to speak or sing. Simonyan and Horwitz (2011) present the direct pathway as a key
human specialisation, though how much of speech it explains is still a hypothesis.

**Second, the brain systems of the last two topics**: mentalizing, and faithful imitation of how things are done.
Bennett also points to the **arcuate fasciculus**, a bundle of fibres linking the language areas of the left
hemisphere, working with the basal ganglia.`,
    },
    {
      kind: 'text',
      md: `**FOXP2: the "language gene" that isn't.** A family known as KE came to medical attention because about half its
members over three generations, 15 people, had severe trouble articulating speech and with grammar, inherited as a
single dominant gene, with no general intellectual delay. In 2001 Lai, Fisher and colleagues found the cause: a
one-letter change in **FOXP2**, a gene for a transcription factor (a protein that switches other genes on or off),
altering an amino acid in its DNA-binding region.

Then Enard and colleagues (2002) found that human FOXP2 differs from the chimpanzee version by two amino acids, and
proposed that the human version spread through our ancestors by natural selection within the last 100,000 to 200,000
years. It was widely read as a genetic clue to the origin of language.`,
    },
    {
      kind: 'text',
      md: `The caveats came later and matter more:

- **Neanderthals and Denisovans** (an extinct sister group of Neanderthals known mostly from DNA) have the same two amino-acid changes, so they arose before those lineages split
  from ours, at least about 600,000 years ago.
- **No recent sweep.** Atkinson and colleagues (2018) re-tested with much larger and more diverse genome data and found
  no evidence for recent selection at FOXP2; the original signal came from how the small sample mixed African and
  non-African genomes.
- **Not a language gene.** FOXP2 is also active in the developing lung, gut and heart, and it is normal in common
  developmental language disorders. Its discoverers wrote that it "cannot be called 'the gene for speech' or 'the gene
  for language'"; it is one entry point into the circuits involved.

The lesson is general: a gene that breaks a capacity when mutated is not therefore the gene that created that capacity.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `FOXP2 is well established as a gene needed for normal speech development (KE family, other cases). The claims that
its human version was recently selected, or that it "made" language, are not supported by current data.`,
    },
    {
      kind: 'text',
      md: `**Culture that accumulates.** Chimpanzee groups differ in their traditions, but Tennie, Call and Tomasello (2009) found no solid evidence that chimpanzee traditions accumulate improvements over
generations. Human culture does: each generation inherits the previous one's tools and ideas and adds to them, which
Tomasello calls the **ratchet effect**. A ratchet needs a pawl that stops it slipping back: faithful transmission, by
copying methods (over-imitation), by teaching, which every known human society does, and by language, which can pass
on things no one could invent alone.

A toy model makes the point quantitative. Suppose each generation adds $k$ new skills and passes on a fraction $p$ of
everything it knows. Then the stock $S$ obeys $S_{n+1} = pS_n + k$, which settles at

$$S^* = \\frac{k}{1 - p}.$$

With $p = 0.9$, culture holds $10k$; with $p = 0.99$, $100k$. Small gains in fidelity near 1 give huge gains in what
a population can know. (The numbers are illustrative; the point is the $1/(1-p)$.)`,
    },
    {
      kind: 'text',
      md: `**When?** The oldest fossils assigned to *Homo sapiens*, from Jebel Irhoud in Morocco, are about 315,000 years old
(range about 280,000 to 350,000). When language began is unknown: speech leaves no fossils, and estimates range widely.

**Bennett on language models.** In an excerpt from the book (2023), Bennett tested GPT-3 in 2022 with prompts that need
a mental simulation, such as what you see looking up at the sky from inside a windowless basement. It answered as if
the ceiling were not there. He credits such models with capturing something fundamental about language through
next-word prediction, and suggests human brains probably contain a similar prediction system, but argues it runs on
top of a simulation of the world that the models lack. Elsewhere he writes that AI "skipped the breakthroughs that
evolved halfway through our brain's journey" (simulating and mentalizing), and that language is not what is missing.

That is Bennett's interpretation, from tests of a 2022 model. Later models are more robust on some of these tests
(the previous topic's false-belief tasks, for example), and whether they build internal world models is an open
research question taken up in *Brains and artificial neural networks*.`,
    },
    {
      kind: 'text',
      md: `**The five breakthroughs, in one table.** Each is Bennett's synthesis; the dates are from fossils and molecular
clocks cited in these topics and are approximate.

| Breakthrough | Who | Roughly when | Key machinery |
|---|---|---|---|
| Steering | early bilaterians | about 600 million years ago | valence neurons, a first brain, neuromodulators |
| Reinforcing | early vertebrates | lamprey and human lineages split ~560 million years ago | dopamine prediction error, basal ganglia |
| Simulating | early mammals | early mammal relatives ~205 million years ago | neocortex, hippocampal replay |
| Mentalizing | early primates | primates arose ~74-63 million years ago | granular prefrontal cortex |
| Speaking | humans | *Homo sapiens* by ~315,000 years ago | vocal control, culture, language |`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Language transmits simulations at about 39 bits per second, and because humans copy faithfully, teach and talk,
what one generation learns is kept by the next. That accumulation, more than any single gene or brain area, is what
separates human intelligence from that of other apes. Where machines fit in this story is, for now, a matter of
argument.`,
    },
  ],
  worked: {
    problem: `Speakers of a language average 7 syllables per second at 5.6 bits per syllable. (a) What is their information rate?
(b) A language with 8.0 bits per syllable carries the same rate. How many syllables per second do its speakers need?
(c) How long does it take to transmit 1,000 bits, about the information in a short set of directions?`,
    steps: [
      `(a) Rate $= 7 \\times 5.6 = ${fmt(7 * 5.6)}$ bits/s.`,
      `(b) $${fmt(7 * 5.6)} / 8.0 = ${fmt((7 * 5.6) / 8)}$ syllables/s.`,
      `(c) $1000 / ${fmt(7 * 5.6)} \\approx ${fmt(1000 / (7 * 5.6))}$ s.`,
    ],
    answer: `About 39 bits per second either way: the denser language is spoken more slowly. A thousand bits, enough to describe a
route or a hiding place, takes under half a minute to say, and can save the listener a lifetime of trial and error.`,
  },
  problems: [
    {
      id: 'info-rate',
      make(rng) {
        const sr = rng.pick([5, 5.5, 6, 6.6, 7.5, 8.5])
        const id = rng.pick([4.8, 5.5, 6, 6.8, 8])
        const rate = sr * id
        return {
          kind: 'numeric',
          prompt: `A language is spoken at ${sr} syllables per second and carries ${id} bits per syllable. What is its information rate in bits
per second?`,
          answer: rate,
          unit: 'bits/s',
          solution: `${sr} × ${id} = ${num(rate)} bits/s. Coupé and colleagues found a mean of about ${INFO_RATE} bits/s across 17 languages.`,
        }
      },
    },
    {
      id: 'syllables-needed',
      make(rng) {
        const d = rng.pick(DENSITIES)
        const target = rng.pick([35, 39, 42])
        const sr = target / d.bits
        return {
          kind: 'numeric',
          prompt: `${d.lang} carries about ${d.bits} bits per syllable. How many syllables per second must a speaker produce to reach ${target} bits per second?`,
          answer: sr,
          unit: 'syllables/s',
          solution: `${target} / ${d.bits} ≈ ${num(sr)} syllables/s. ${d.bits < 6 ? 'Low-density languages are spoken fast.' : 'High-density languages can be spoken more slowly.'}`,
        }
      },
    },
    {
      id: 'message-time',
      make(rng) {
        const bits = rng.pick([200, 500, 1000, 5000])
        const rate = rng.pick([35, 39, 44])
        const t = bits / rate
        return {
          kind: 'numeric',
          prompt: `At ${rate} bits per second, how many seconds does it take to speak a message carrying ${bits} bits?`,
          answer: t,
          unit: 's',
          solution: `${bits} / ${rate} ≈ ${num(t)} s.`,
        }
      },
    },
    {
      id: 'ratchet-steady',
      make(rng) {
        const k = rng.pick([1, 2, 5, 10])
        // 0.5 is left out: there k/p and k/(1 - p) agree, so the problem could not tell the two apart.
        const p = rng.pick([0.6, 0.8, 0.9, 0.95, 0.99])
        const s = k / (1 - p)
        return {
          kind: 'numeric',
          prompt: `In a toy model of culture, each generation invents ${k} new skill${k === 1 ? '' : 's'} and passes on a fraction $p = ${p}$ of all it knows,
so $S_{n+1} = pS_n + k$. What stock of skills $S^*$ does the population settle at?`,
          answer: s,
          unit: 'skills',
          tolerance: 0.02,
          hint: `At a steady stock, the number of skills lost each generation must equal the number invented.`,
          solution: `At steady state $S^* = pS^* + k$, so $S^* = k/(1-p) = ${k}/${fmt(1 - p)} =$ ${num(s)}. Fidelity close to 1 is what lets culture pile up.`,
        }
      },
    },
    {
      id: 'ratchet-generations',
      make(rng) {
        const k = rng.pick([1, 2, 5])
        const p = rng.pick([0.8, 0.9, 0.95])
        const n = rng.pick([5, 10, 20, 50])
        const s = (k * (1 - p ** n)) / (1 - p)
        return {
          kind: 'numeric',
          prompt: `In the toy model $S_{n+1} = pS_n + k$ with $S_0 = 0$, $k = ${k}$ and $p = ${p}$, the stock after $n$ generations is
$S_n = k(1 - p^n)/(1 - p)$. What is $S_{${n}}$?`,
          answer: s,
          unit: 'skills',
          tolerance: 0.02,
          solution: `$S_{${n}} = ${k}(1 - ${p}^{${n}})/${fmt(1 - p)} = ${k} \\times ${fmt(1 - p ** n)} / ${fmt(1 - p)} \\approx$ ${num(s)}, compared with the ceiling $k/(1-p) = ${fmt(k / (1 - p))}$.`,
        }
      },
    },
    {
      id: 'foxp2',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement about FOXP2 is best supported by current evidence?',
          options: [
            'Mutations in it disrupt speech and language development, but its human-specific changes are shared with Neanderthals and show no sign of a recent selective sweep.',
            'It is the gene for language: humans have it and chimpanzees do not.',
            'Its human version swept through modern humans in the last 50,000 years, triggering language.',
            'It is active only in the brain, which proves it is a dedicated language gene.',
          ],
          correct: 0,
          solution: `FOXP2 is needed for normal speech development (KE family), but chimpanzees and mice have the gene too, the two human changes are
shared with Neanderthals and Denisovans, a larger 2018 study found no recent selection, and it is also active in lung, gut and heart.`,
        }
      },
    },
    {
      id: 'vocal-control',
      make() {
        return {
          kind: 'choice',
          prompt: 'What difference in vocal control between humans and monkeys do Simonyan and Horwitz highlight?',
          options: [
            'Human laryngeal motor cortex projects directly onto the brainstem motor neurons of the larynx; in monkeys the connection is indirect.',
            'Monkeys have no larynx, so they cannot produce calls.',
            'Humans control the larynx from the cerebellum alone, monkeys from the cortex.',
            'Damage to the laryngeal motor cortex abolishes calls in monkeys but has no effect on human speech.',
          ],
          correct: 0,
          solution: `In humans the cortex reaches the larynx's motor neurons directly. Lesions there barely affect monkey calls but can abolish human
speech: the opposite of what you would expect if both species relied on it equally.`,
        }
      },
    },
    {
      id: 'bennett-llm',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which statement best describes Bennett\'s view of large language models, as given in his 2023 book excerpt and essay?',
          options: [
            'They capture something fundamental about language through next-word prediction but lack the world simulation that human language runs on.',
            'They have every one of the five breakthroughs and are therefore as intelligent as humans.',
            'They lack language entirely and only memorise sentences they have seen.',
            'They have mentalizing but no word prediction.',
          ],
          correct: 0,
          solution: `Bennett credits next-word prediction with capturing a real part of language and argues that what is missing is the simulating
and mentalizing beneath it. This is his interpretation, based partly on tests of GPT-3 in 2022.`,
        }
      },
    },
    {
      id: 'five-breakthroughs',
      make() {
        return {
          kind: 'order',
          prompt: 'Put Bennett\'s five breakthroughs in evolutionary order, earliest first.',
          items: BREAKTHROUGHS,
          solution: `Steering (about 600 million years ago), reinforcing (early vertebrates), simulating (early mammals), mentalizing (early primates),
speaking (humans). Each builds on the ones before.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Coupé, Oh, Dediu & Pellegrino (2019), "Different languages, similar encoding efficiency: comparable information rates across the human communicative niche", Science Advances 5:eaaw2594 (PMC6984970)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6984970',
      detail: '17 languages, 9 families, 170 speakers; information rate mean 39.15 bits/s (SD 5.10); speakers 4.3-9.1 syllables/s (mean 6.63); 4.8 bits/syllable (Basque) to 8.0 (Vietnamese); trade-off between speech rate and density.',
    },
    {
      title: 'Simonyan & Horwitz (2011), "Laryngeal motor cortex and control of speech in humans", The Neuroscientist 17:197 (PMC3077440)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3077440',
      detail: 'Direct LMC to nucleus ambiguus connections in humans, indirect in monkeys; LMC lesions have almost no effect on monkey vocalisations; bilateral lesions leave human patients unable to speak and sing.',
    },
    {
      title: 'Marcus & Fisher (2003), "FOXP2 in focus: what can genes tell us about speech and language?", Trends in Cognitive Sciences 7:257',
      url: 'https://pure.mpg.de/pubman/item/item_529478_2/component/file_529477/Marcus_FOXP2_in_focus_Trends_Cog_Scien_2003.pdf',
      detail: 'KE family: three generations, about half (15 individuals) affected; articulation, language and grammatical impairment, not general intellectual delay; dominant single gene; FOXP2 also expressed in lung, gut and heart; normal in common language disorders; "cannot be called the gene for speech or the gene for language".',
    },
    {
      title: 'Lai, Fisher, Hurst, Vargha-Khadem & Monaco (2001), "A forkhead-domain gene is mutated in a severe speech and language disorder", Nature 413:519',
      url: 'https://ideas.repec.org/a/nat/nature/v413y2001i6855d10.1038_35097076.html',
      detail: 'Three-generation KE pedigree, autosomal-dominant monogenic disorder; point mutation in the forkhead DNA-binding domain of FOXP2, a putative transcription factor.',
    },
    {
      title: 'Commentary on Enard et al. (2002) and Zhang et al. (2002), Heredity (2003)',
      url: 'https://nature.com/articles/6800267.pdf',
      detail: 'Two human-lineage amino-acid changes (Thr303Asn, Asn325Ser) after the split from chimpanzees; proposed selective sweep 100,000-200,000 years ago; KE mutation Arg553His.',
    },
    {
      title: 'Atkinson et al. (2018), "No evidence for recent selection at FOXP2 among diverse human populations", Cell 174:1424 (PMC6128738)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6128738/',
      detail: 'No evidence for recent positive or balancing selection; original signal due to sample composition; archaic genomes carry both derived substitutions; divergence from Neanderthals and Denisovans at least about 600 kya.',
    },
    {
      title: 'Tennie, Call & Tomasello (2009), "Ratcheting up the ratchet: on the evolution of cumulative culture", Phil. Trans. R. Soc. B 364:2405 (PMC2865079)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2865079',
      detail: 'Ratchet effect; no solid evidence of accumulating culture in chimpanzees; humans copy actions, apes outcomes; teaching present in all known human societies; norms ensure faithful transmission.',
    },
    {
      title: 'Callaway (2017), "Oldest Homo sapiens fossil claim rewrites our species\' history", Nature news (on Hublin et al. 2017)',
      url: 'https://www.nature.com/articles/nature.2017.22114',
      detail: 'Jebel Irhoud remains about 315,000 years old (280,000-350,000).',
    },
    {
      title: 'Bennett, "Hitting the Books: A Brief History of Intelligence" (book excerpt, Engadget, 29 Oct 2023)',
      url: 'https://www.engadget.com/hitting-the-books-a-brief-history-of-intelligence-max-bennett-mariner-books-143058118.html',
      detail: 'GPT-3 tested June and December 2022 on prompts needing simulation (basement and sky, etc.); credits next-word prediction with capturing a fundamental aspect of language; argues for a separate simulation system the models lack.',
    },
    {
      title: 'Bennett, "What brains of the past teach us about the AI of the future", Next Big Idea Club (2023)',
      url: 'https://nextbigideaclub.com/magazine/brains-past-teach-us-ai-future-bookbite/46510/',
      detail: 'AI "skipped the breakthroughs that evolved halfway through our brain\'s journey"; language, the most recent breakthrough, is not what is missing.',
    },
    {
      title: 'Bennett (2021), "Five breakthroughs", Frontiers in Neuroanatomy 15:693346',
      url: 'https://frontiersin.org/articles/10.3389/fnana.2021.693346/full',
      detail: 'Speaking in early humans; arcuate fasciculus and basal ganglia network; mentalizing must come first because communication requires modelling what a listener knows; no specific claim about mechanisms of language production.',
    },
    {
      title: 'Wikipedia: Sally-Anne test',
      url: 'https://en.wikipedia.org/wiki/Sally-Anne_test',
      detail: 'Later language models more robust on false-belief tasks than GPT-3.5.',
    },
    {
      title: 'Bennett, A Brief History of Intelligence (Mariner Books, 2023)',
      detail: 'Breakthrough 5: speaking; language as sharing simulations. General framing.',
    },
  ],
}

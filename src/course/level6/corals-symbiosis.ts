import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** NOAA Coral Reef Watch Bleaching Alert Area levels by Degree Heating Weeks (°C-weeks), as updated December 2023. */
const ALERTS = [
  'Bleaching Warning (risk of possible bleaching)',
  'Alert Level 1 (risk of reef-wide bleaching)',
  'Alert Level 2 (reef-wide bleaching with mortality of heat-sensitive corals)',
  'Alert Level 3 (risk of multi-species mortality)',
  'Alert Level 4 (severe, multi-species mortality, over 50% of corals)',
  'Alert Level 5 (near complete mortality, over 80% of corals)',
]
const alertIndex = (dhw: number) => (dhw < 4 ? 0 : dhw < 8 ? 1 : dhw < 12 ? 2 : dhw < 16 ? 3 : dhw < 20 ? 4 : 5)

export const coralsSymbiosis: Topic = {
  id: 'l6-corals-symbiosis',
  level: 6,
  unit: 'together',
  title: 'Corals and symbiosis',
  summary:
    'A reef-building coral is a colony of clonal animals, each housing algae that hand over almost all the sugar they make. A few weeks of water just 1 °C hotter than usual breaks the partnership, and the coral bleaches.',
  prereqs: ['l6-multicellularity', 'l3-photosynthesis'],
  minutes: 22,
  why: `Corals stack three levels of togetherness: cells into a polyp, polyps into a colony, and an animal with an alga
into a partnership that works as one organism. Reefs exist because the partnership turns sunlight in nutrient-poor water
into food. Its breakdown under heat, coral bleaching, is a clear case of a collective failing when one member is
stressed, and it is measured with a simple running sum that you can compute yourself.`,
  body: [
    {
      kind: 'media',
      id: 'staghorn-coral-polyps-noaa',
      caption:
        'A photograph, not a drawing: a close-up of one branch of a staghorn coral with its polyps out. Each small flower-like unit is one animal, a few millimetres across, sitting in a cup of the skeleton the colony has built.',
    },
    {
      kind: 'text',
      md: `**What a coral is.** A coral is an animal, a relative of jellyfish and sea anemones (the group called
**cnidarians**). The unit is the **polyp**: a soft sac a few millimetres across with a ring of stinging tentacles around a
mouth that leads to a gut cavity. Reef-building (stony) corals lay down a skeleton of aragonite, a crystal form of calcium
carbonate, under themselves.

A coral head is a **colony** of polyps, all made by one founder budding off copies of itself, so they are genetically
identical: a clone, like the cells of a body. The polyps are joined by a network of gut canals, so food caught or made by
one polyp is shared with the others. A reef is built from the skeletons of countless colonies.`,
    },
    {
      kind: 'text',
      md: `**The partner inside.** Most of a reef coral's food is not caught. Inside the cells lining the coral's gut live
single-celled algae, **dinoflagellates** (a large group of single-celled algae) of the family
**Symbiodiniaceae**, long called *zooxanthellae*. They can make up as much as 30% of a polyp's tissue and give the coral its
colour. Most young corals are not born with them but take them up from the surrounding seawater.

They were long lumped into one genus, *Symbiodinium*. DNA shows deep differences, and LaJeunesse and colleagues (2018)
split the family into genera, formally describing seven of them. They dated the family's first diversification to about
160 million years ago, in the Jurassic, when the ancestors of modern reef-building corals were radiating: the partnership
and the reefs rose together.`,
    },
    {
      kind: 'text',
      md: `**The trade.** The algae photosynthesise (Level 3) inside the coral's cells. The coral supplies carbon dioxide from
its own respiration and nitrogen and phosphorus from its waste and its prey, both scarce in clear tropical water. The algae
hand over sugars, glycerol and amino acids.

How much? Muscatine and colleagues (1984) studied the coral *Stylophora pistillata* and found that more
than 95% of the carbon the algae fix, beyond their own needs, is passed to the host. A useful accounting number is
**CZAR**, the contribution of the zooxanthellae to animal respiration: translocated carbon divided by the carbon the animal
burns. They found a CZAR of 143% in colonies growing in bright light and 58% in shade colonies. In bright light the algae
feed the animal entirely, with carbon to spare; in shade the coral must still catch prey. In two Hawaiian corals,
an earlier estimate put the algae's share of the animal's daily respiration at about 63% and 69%.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `A coral is a **holobiont**: an animal plus the organisms living in and on it, functioning as one unit. The name
goes back to Meyer-Abich (1943) and Lynn Margulis (1991). How far to take it is debated: the idea that host and microbes
form one unit of evolution, with a "hologenome", has critics who call it unhelpful for most host-microbe relationships.
For reef corals and their algae, the dependence is plainly real.`,
    },
    {
      kind: 'media',
      id: 'coral-reef-healthy-and-bleaching-noaa',
      caption:
        'An underwater photograph of a reef partway through a bleaching event: the brown and olive colonies still hold their algae, the stark white ones have lost them. Nothing has died yet; the white is the skeleton showing through tissue that has gone transparent.',
    },
    {
      kind: 'text',
      md: `**Bleaching: the partnership breaks.** Under stress, above all water that is too warm combined with strong sunlight,
the coral loses its algae and its colour, and the white skeleton shows through the clear tissue. That is **bleaching**. A
bleached coral is not dead, but it is starving, and if the stress lasts it dies.

What happens inside the cells is only partly known. Weis (2008) describes it as pieces of a jigsaw puzzle. Heat damages the
membranes inside the algae's chloroplasts, where light is captured, and in mitochondria, and the damaged machinery produces **reactive oxygen species** (ROS: forms of oxygen that grab
electrons and damage proteins, lipids and DNA). ROS injure both partners and act as a stress signal between them. The
coral then gets rid of the algae much as it would deal with an infection: by expelling them, by shedding the host cells
that hold them, or by those host cells killing themselves.`,
    },
    {
      kind: 'check',
      prompt: `A bleached coral looks white, but some animal tissue is still alive. What has changed immediately, and
what problem might follow later?`,
      explanation: `Loss of algae or their pigments lets the white skeleton show through. With less food coming from
photosynthesis, the animal may run short of energy. The colour change alone cannot tell you whether the
animal will recover.`,
    },
    {
      kind: 'text',
      md: `**Measuring heat stress.** The US National Oceanic and Atmospheric Administration's Coral Reef Watch (NOAA CRW)
tracks it from satellite sea-surface temperatures (SST) on a 5 km grid:

- The **maximum monthly mean** (MMM) of a place is the warmest of its twelve long-term monthly average temperatures: normal
  summer at its hottest.
- The **HotSpot** is today's SST minus the MMM.
- The **bleaching threshold** is MMM + 1 °C: only HotSpots of 1 °C or more count as stress.
- **Degree Heating Weeks** (DHW) add up the stress over the last 12 weeks (84 days): each day with a HotSpot of at least
  1 °C adds HotSpot/7, giving units of °C-weeks.

$$\\text{DHW} = \\frac{1}{7}\\sum_{\\text{last 84 days}} \\text{HotSpot}_i \\quad (\\text{only days with HotSpot} \\geq 1\\ ^\\circ\\text{C})$$

So four weeks at 1 °C above the summer maximum gives 4 °C-weeks, and so does two weeks at 2 °C.`,
    },
    {
      kind: 'text',
      md: `**What the numbers mean.** NOAA links 4 °C-weeks with reef-wide bleaching and 8 °C-weeks with bleaching plus death
of heat-sensitive corals. Since December 2023 it adds higher levels for the extremes seen recently:

| DHW (°C-weeks) | Alert | Expected effect |
|---|---|---|
| above 0, below 4 | Warning | Possible bleaching |
| 4 to 8 | Level 1 | Reef-wide bleaching |
| 8 to 12 | Level 2 | Bleaching with death of heat-sensitive corals |
| 12 to 16 | Level 3 | Many species dying |
| 16 to 20 | Level 4 | Over 50% of corals dying |
| 20 or more | Level 5 | Over 80% of corals dying |

On the Great Barrier Reef in 2016, Hughes and colleagues (2018) found corals began to die where heat exposure exceeded
3-4 °C-weeks, and that 6 °C-weeks or more transformed the mix of coral species: the assemblages on 29% of the reef
system's 3,863 reefs were changed. On the worst-bleached reefs the fast-growing branching and table corals fell by more
than 75%.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**Bleaching is coming faster.** Across 100 reef locations from 1980 to 2016, the median time between severe bleaching
events fell steadily to only **6 years** (Hughes et al. 2018), too short for mature reefs to recover. Global bleaching
events occurred in 1998, 2010 and 2014-2017. The fourth, from early 2023 to mid-2025, exposed **84%** of the world's coral
reef area to bleaching-level heat, with mass bleaching recorded in at least 83 countries and territories (NOAA, June 2026).`,
    },
    {
      kind: 'text',
      md: `**Other partnerships.** A **lichen**, the crusty growth on rocks and bark, is a fungus living with green algae or
cyanobacteria (photosynthetic bacteria), and many lichens include a third partner, a yeast, found only in 2016. There are
about 20,000 known species. Grown alone in the lab, the lichen fungus forms a shapeless mass of threads; the lichen's form
appears only with its photosynthetic partner. The deepest example is inside our own cells: mitochondria descend from
bacteria taken in by an ancestral cell (Level 3). Partnerships that become inseparable are one of the main ways life has
built new kinds of individual.`,
    },
  ],
  worked: {
    problem: `A reef's maximum monthly mean is 29.0 °C. During a heatwave the satellite reads 29.6 °C for 7 days, then
30.5 °C for 21 days, then 31.0 °C for 14 days. What is the Degree Heating Week value at the end, and what alert level is
that?`,
    steps: [
      'HotSpots are SST − MMM: 0.6 °C, 1.5 °C and 2.0 °C.',
      'The first week (0.6 °C) is below the 1 °C threshold and adds nothing.',
      'The 21 days at 1.5 °C add $21 \\times 1.5 / 7 = 4.5$ °C-weeks.',
      'The 14 days at 2.0 °C add $14 \\times 2.0 / 7 = 4.0$ °C-weeks. All 42 days are inside the 84-day window.',
      'Total DHW $= 4.5 + 4.0 = 8.5$ °C-weeks.',
    ],
    answer: `8.5 °C-weeks: Alert Level 2, reef-wide bleaching with death of heat-sensitive corals expected. Water only 1.5 to 2
°C warmer than a normal summer, held for six weeks, is enough.`,
  },
  problems: [
    {
      id: 'dhw',
      make(rng) {
        const blocks = [0, 1, 2].map(() => ({
          days: rng.pick([7, 10, 14, 21]),
          hot: rng.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]),
        }))
        if (blocks.every((b) => b.hot < 1)) blocks[1].hot = 1.5
        const dhw = blocks.reduce((sum, b) => sum + (b.hot >= 1 ? (b.days * b.hot) / 7 : 0), 0)
        return {
          kind: 'numeric',
          prompt: `A reef's HotSpot (SST minus its maximum monthly mean) runs at ${blocks.map((b) => `${b.hot} °C for ${b.days} days`).join(', then ')}.
All of this falls within the last 12 weeks. What is the Degree Heating Week value, in °C-weeks? (Only days with HotSpot ≥ 1 °C count; each
adds HotSpot/7.)`,
          answer: dhw,
          unit: '°C-weeks',
          // Tight: counting the sub-threshold days as well changes the total by only 2.8% in the
          // closest case, so a 5% tolerance would accept the mistake the question is testing.
          tolerance: 0.02,
          hint: `Cross out intervals below the threshold. For each remaining interval, count weeks and multiply by the full HotSpot.`,
          solution: blocks
            .map((b) => (b.hot >= 1 ? `${b.days} × ${b.hot}/7 = ${fmt((b.days * b.hot) / 7)}` : `${b.hot} °C is below 1 °C: 0`))
            .join('; ') + `. Total $\\approx$ ${num(dhw)} °C-weeks.`,
        }
      },
    },
    {
      id: 'days-to-alert',
      make(rng) {
        const hot = rng.pick([1, 1.25, 1.5, 2, 2.5, 3])
        const target = rng.pick([4, 8])
        const days = (7 * target) / hot
        return {
          kind: 'numeric',
          prompt: `Water over a reef sits steadily ${hot} °C above its maximum monthly mean. Starting from zero, after how many days does the
Degree Heating Week value reach ${target} °C-weeks, the level NOAA links with ${target === 4 ? 'reef-wide bleaching' : 'bleaching with death of heat-sensitive corals'}?`,
          answer: days,
          unit: 'days',
          solution: `Each day adds ${hot}/7 °C-weeks, so days $= 7 \\times ${target} / ${hot} \\approx$ ${num(days)}.`,
        }
      },
    },
    {
      id: 'alert-level',
      make(rng) {
        const dhw = rng.pick([2.5, 5, 6.5, 9, 11, 13.5, 17, 22])
        return {
          kind: 'choice',
          prompt: `NOAA Coral Reef Watch reports ${dhw} °C-weeks of accumulated heat stress over a reef. Which alert level applies?`,
          options: ALERTS,
          correct: alertIndex(dhw),
          solution: 'Thresholds at 4, 8, 12, 16 and 20 °C-weeks separate Warning, Alert Levels 1, 2, 3, 4 and 5.',
        }
      },
    },
    {
      id: 'czar',
      make(rng) {
        const fixed = rng.pick([20, 30, 40, 50])
        const frac = rng.pick([0.78, 0.9, 0.95])
        const resp = rng.pick([15, 20, 25, 30, 40])
        const czar = (100 * fixed * frac) / resp
        return {
          kind: 'numeric',
          prompt: `In a coral colony, the algae fix ${fixed} units of carbon per day beyond their own needs and pass ${frac * 100}% of it to the
host. The animal burns ${resp} units of carbon per day in respiration. What is the CZAR (translocated carbon as a percentage of the
animal's respiration)?`,
          answer: czar,
          unit: '%',
          solution: `Translocated $= ${fixed} \\times ${frac} = ${fmt(fixed * frac)}$. CZAR $= ${fmt(fixed * frac)}/${resp} \\times 100\\% \\approx$ ${num(czar)}%. ${czar >= 100 ? 'Above 100%: the algae cover all of the animal\'s respiration.' : 'Below 100%: the coral must also catch food.'}`,
        }
      },
    },
    {
      id: 'hotspot',
      make(rng) {
        const mmm = rng.pick([27.5, 28.2, 29.0, 29.6])
        const sst = Math.round((mmm + rng.pick([0.4, 0.7, 1.1, 1.6, 2.3])) * 10) / 10
        const hot = Math.round((sst - mmm) * 10) / 10
        const counts = hot >= 1
        return {
          kind: 'choice',
          prompt: `A reef's maximum monthly mean is ${mmm} °C and today's satellite SST is ${sst} °C. What does today add to the Degree Heating Week total?`,
          options: [
            `Nothing: the HotSpot is ${fmt(hot)} °C, below the 1 °C bleaching threshold.`,
            `${fmt(hot / 7)} °C-weeks: the HotSpot of ${fmt(hot)} °C divided by 7.`,
            `${fmt(hot)} °C-weeks: the full HotSpot.`,
            `${fmt(sst / 7)} °C-weeks: today's temperature divided by 7.`,
          ],
          correct: counts ? 1 : 0,
          solution: `HotSpot $= ${sst} - ${mmm} = ${fmt(hot)}$ °C. ${counts ? `It is at least 1 °C, so it adds ${fmt(hot)}/7 = ${fmt(hot / 7)} °C-weeks.` : 'Only HotSpots of 1 °C or more count, so it adds nothing (though NOAA would show a Bleaching Watch).'}`,
        }
      },
    },
    {
      id: 'bleaching-cascade',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the events of a heat-driven bleaching episode in order.',
          items: [
            'Water stays more than 1 °C above the summer maximum for weeks under strong sunlight.',
            'Membranes in the algae\'s chloroplasts and in mitochondria are damaged.',
            'Reactive oxygen species build up and injure both partners.',
            'The coral expels or digests the algae, or the host cells holding them die.',
            'The coral turns white and begins to starve.',
            'If the heat persists, the colony dies; if it ends soon, algae can repopulate.',
          ],
          solution: 'Heat and light first damage the photosynthetic machinery; ROS is the main known link to the host\'s response. The details are still being worked out.',
        }
      },
    },
    {
      id: 'trade',
      make() {
        return {
          kind: 'choice',
          prompt: 'Reef corals thrive in clear tropical water that is poor in nutrients. What does each partner give the other?',
          options: [
            'The algae give sugars and other fixed carbon; the coral gives CO₂, nitrogen and phosphorus, plus a sheltered, lit home.',
            'The coral gives sugars from its prey; the algae give oxygen only.',
            'The algae give nitrogen fixed from the air; the coral gives them calcium carbonate to build shells.',
            'Neither: the algae are parasites that the coral tolerates for their colour.',
          ],
          correct: 0,
          solution: 'More than 95% of the algae\'s spare fixed carbon goes to the host; the host recycles the scarce nitrogen and phosphorus from its metabolism and prey.',
        }
      },
    },
    {
      id: 'why-collective',
      make() {
        return {
          kind: 'explain',
          prompt: 'In two or three sentences, explain in what sense a reef-building coral is a collective at more than one level, and how bleaching shows the dependence between levels.',
          modelAnswer: `A coral is a colony of genetically identical polyps that share food through connected gut canals, and each polyp's cells host
photosynthetic algae that supply most of its energy, so it is a clone of animals plus a partnership with another species. When heat and
light damage the algae, the host expels them, which removes its main food supply: a stress to one partner becomes starvation of the whole
colony, and if it lasts the colony dies.`,
          rubric: [
            'Mentions the colony of clonal, connected polyps',
            'Mentions the algal symbionts supplying most of the energy',
            'Explains that bleaching removes the symbionts and starves the coral',
          ],
          solution: 'See the model answer.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Coral',
      url: 'https://en.wikipedia.org/wiki/Coral',
      detail: 'Polyps a few millimetres in diameter; colonies of genetically identical polyps; budding; aragonite skeletons; polyps interconnected by gastrovascular canals; most corals get most of their energy from symbiotic dinoflagellates; symbionts up to 30% of polyp tissue; young corals acquire algae from the environment; bleaching named for loss of colour.',
    },
    {
      title: 'LaJeunesse et al. (2018), "Systematic revision of Symbiodiniaceae highlights the antiquity and diversity of coral endosymbionts", Curr. Biol. 28:2570 (PMID 30100341)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30100341/',
      detail: 'Symbiodinium "clades" raised to genera in the family Symbiodiniaceae, seven formally described; earliest diversification about 160 million years ago, matching the Jurassic radiation of reef-building coral analogues.',
    },
    {
      title: 'Wikipedia: Zooxanthellae',
      url: 'https://en.wikipedia.org/wiki/Zooxanthellae',
      detail: 'Provide up to 90% of the host\'s energy needs; receive CO₂, phosphates and nitrogen compounds in return for sugars, glycerol and amino acids.',
    },
    {
      title: 'Muscatine, Falkowski, Porter & Dubinsky (1984), "Fate of photosynthetic fixed carbon in light- and shade-adapted colonies of the symbiotic coral Stylophora pistillata", Proc. R. Soc. B 222:181',
      url: 'https://scilit.com/publications/20deebc79b0e20a6f11e573faae0c946',
      detail: 'More than 95% of net fixed carbon translocated to the host; CZAR 143% in light corals and 58% in shade corals.',
    },
    {
      title: 'BioNumbers BNID 104193: fraction of carbon fixed by zooxanthellae passed to the coral',
      url: 'https://bionumbers.hms.harvard.edu/bionumber.aspx?id=104193',
      detail: '95% of net fixed carbon.',
    },
    {
      title: 'Muscatine, McCloskey & Marian (1981), "Estimating the daily contribution of carbon from zooxanthellae to coral animal respiration", Limnol. Oceanogr. 26:601',
      url: 'https://www.scilit.com/publications/9eb40034d24a4c699ef7c1b40898d4a5',
      detail: 'Algae could supply about 63% and 69% of daily respiratory carbon of Pocillopora damicornis and Fungia scutaria.',
    },
    {
      title: 'Weis (2008), "Cellular mechanisms of Cnidarian bleaching: stress causes the collapse of symbiosis", J. Exp. Biol. 211:3059 (PMID 18805804)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18805804/',
      detail: 'Elevated temperature with high solar radiation; ROS from damaged photosynthetic and mitochondrial membranes; bleaching as an innate-immune-like response; exit by exocytosis, host cell detachment and apoptosis; mechanism only partly known.',
    },
    {
      title: 'NOAA Coral Reef Watch: Methodology, 5km products',
      url: 'https://coralreefwatch.noaa.gov/product/5km/methodology.php',
      detail: 'MMM = warmest of 12 monthly mean climatology values; HotSpot = SST − MMM; threshold MMM + 1 °C; DHW sums HotSpot/7 for HotSpots ≥ 1 °C over 84 days; 4 °C-weeks reef-wide bleaching, 8 °C-weeks mortality of heat-sensitive corals; Alert Levels 3-5 at 12, 16, 20 °C-weeks (December 2023).',
    },
    {
      title: 'Hughes et al. (2018), "Global warming transforms coral reef assemblages", Nature 556:492 (PMID 29670282)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29670282/',
      detail: 'Great Barrier Reef 2016: corals began to die above 3-4 °C-weeks; 6 °C-weeks or more drove an assemblage shift on 29% of 3,863 reefs (28.6% in the text); 20.7% (800 reefs) exposed to more than 8 °C-weeks; where over 60% of colonies bleached, tabular and staghorn Acropora, Seriatopora hystrix and Stylophora pistillata each declined by more than 75%.',
    },
    {
      title: 'Hughes et al. (2018), "Spatial and temporal patterns of mass bleaching of corals in the Anthropocene", Science 359:80 (PMID 29302011)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29302011/',
      detail: '100 reef locations, 1980-2016; median return time between severe bleaching events now only 6 years.',
    },
    {
      title: 'NOAA NESDIS (2 June 2026), "World\'s fourth mass coral bleaching event likely ended in 2025"',
      url: 'https://www.nesdis.noaa.gov/news/worlds-fourth-mass-coral-bleaching-event-likely-ended-2025',
      detail: 'Early 2023 to mid-2025: bleaching-level heat stress over 84% of the world\'s reef area; mass bleaching in at least 83 countries and territories; earlier global events 1998, 2010, 2014-2017.',
    },
    {
      title: 'Wikipedia: Holobiont',
      url: 'https://en.wikipedia.org/wiki/Holobiont',
      detail: 'Host plus the species living in or around it; concept from Meyer-Abich (1943) and Margulis (1991); Douglas & Werren (2016) call the hologenome concept unhelpful.',
    },
    {
      title: 'Wikipedia: Lichen',
      url: 'https://en.wikipedia.org/wiki/Lichen',
      detail: 'Fungus with alga or cyanobacterium; third partner a basidiomycete yeast (Spribille et al. 2016); about 20,000 known species; lichen fungus alone grows as an undifferentiated mass of filaments.',
    },
  ],
}

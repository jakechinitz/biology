import { AVOGADRO, thermalVoltage_mV } from '../constants'
import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Resting cytosolic free Ca²⁺ (Wikipedia, Calcium signaling): about 100 nM; signals raise it to 500-1000 nM. */
const CA_REST_NM = 100
/** HeLa cell volume rule of thumb (Cell Biology by the Numbers, BNID 100434), µm³. */
const HELA_UM3 = 2000
/** cAMP diffusion coefficients (Saucerman et al. 2014, Table 2), µm²/s. */
const CAMP_D = { water: 444, cho: 487, myocyte: 136 }

export const signalling: Topic = {
  id: 'l4-signalling',
  level: 4,
  unit: 'signals',
  title: 'Receptors and second messengers',
  summary:
    'A hormone outside the cell changes a receptor\'s shape; the receptor sets off G proteins or kinases that make many small messengers inside. About 800 human GPCRs are the targets of about a third of approved drugs.',
  prereqs: ['l1-membrane-proteins', 'l1-binding'],
  minutes: 22,
  why: `Most signals a cell receives, hormones, neurotransmitters, growth factors, light and smells, never enter it. A
receptor in the membrane has to carry the message across and turn one binding event into enough activity inside to change
what the cell does. The two great receptor families, G-protein-coupled receptors and receptor tyrosine kinases, are also
where much of pharmacology acts, so this topic is the entry point for both the signalling circuits that follow and the
drugs of Level 9.`,
  body: [
    {
      kind: 'text',
      md: `A water-soluble hormone such as adrenaline cannot cross the lipid bilayer. Its receptor spans the membrane: a binding
site outside, an active surface inside, joined by the protein chain. Binding shifts the balance between the receptor's
shapes (allostery: binding at one site changes the shape, and so the activity, at another), and the change shows up on the inner face. What happens next depends on the receptor family.

| Family | Human genes | What the inside does |
|---|---|---|
| Ion-channel receptors | (Level 1 and Level 7) | Open a pore; ions carry the signal |
| G-protein-coupled receptors (GPCRs) | about 800 | Activate a G protein, which turns on an enzyme or channel |
| Receptor tyrosine kinases (RTKs) | 58 | Phosphorylate each other, creating docking sites for signalling proteins |

A **kinase** is an enzyme that moves a phosphate group from ATP onto a protein (**phosphorylation**), changing that
protein's shape or what binds it; a *tyrosine* kinase attaches it to the amino acid tyrosine.`,
    },
    {
      kind: 'text',
      md: `**GPCRs.** These receptors thread through the membrane seven times as α-helices. The human genome has at least 831
genes for them, about 4% of all protein-coding genes; in the largest class, more than half are smell receptors. Others
respond to light (rhodopsin), adrenaline, dopamine, serotonin, opioids, histamine and many peptide hormones.

The inner face of an active GPCR grabs a **heterotrimeric G protein**: an α subunit that holds GDP, bound to a β and a γ
subunit. The receptor pries GDP out of Gα; GTP, far more abundant in the cell, takes its place, and Gα-GTP separates from
Gβγ. Both parts then act on target proteins. Gα slowly hydrolyses its GTP back to GDP and rejoins Gβγ, which ends the
signal. **The G protein is a switch with a built-in timer.**`,
    },
    {
      kind: 'text',
      md: `Which target is switched depends on the Gα family:

| Gα family | Main effect |
|---|---|
| Gs | Stimulates adenylyl cyclase: more cAMP |
| Gi/o | Inhibits adenylyl cyclase: less cAMP |
| Gq/11 | Activates phospholipase C-β, which splits the lipid PIP₂ into IP₃ and DAG; IP₃ releases calcium from the endoplasmic reticulum (ER), the cell's internal membrane network |
| G12/13 | Other effectors |

The 2012 Nobel Prize in Chemistry went to Robert Lefkowitz and Brian Kobilka for showing how these receptors work.`,
    },
    {
      kind: 'callout',
      tone: 'number',
      md: `**About 800 human GPCRs** (at least 831 genes). As of a 2017 count, **481 approved drugs, about 34% of all FDA-approved
drugs**, act at 107 GPCRs, with about 320 more agents in clinical trials. A 2018 count using different criteria gave about 700
drugs (about 35%) at 134 GPCRs.`,
    },
    {
      kind: 'text',
      md: `**Second messengers.** The molecules that carry the signal on inside the cell are small and diffuse fast.

**cAMP** is made from ATP by adenylyl cyclase, each enzyme turning over about 12-60 molecules per second, and destroyed by
phosphodiesterases. Free cAMP sits around 0.1-5 µM. It diffuses at about 440 µm²/s in water and roughly 140-490 µm²/s in
cells, so it could cross a 20 µm cell in a fraction of a second; that phosphodiesterases nonetheless keep it in local pools is
an active research topic. Its main target is protein kinase A, which phosphorylates many proteins: the start of the kinase
networks in the next topic.`,
    },
    {
      kind: 'text',
      md: `**Calcium** is the other universal messenger, and its numbers explain why. The cell pumps it out of the cytosol
relentlessly, holding free Ca²⁺ at about **100 nM**, which is 20,000 to 100,000 times lower than outside. Stores in the ER are
also high. A signal opens channels in the plasma membrane or ER (IP₃ opens the IP₃ receptor), and calcium floods down its
gradient to about **500-1000 nM**, a five- to tenfold jump.

The low baseline is the trick. Because resting calcium is so scarce, admitting a small number of ions makes a large
**fold change**, and the steep gradient (with a Nernst potential over 100 mV) means channels need only open to let it in.
Much of what enters is immediately bound by buffering proteins; the free calcium is the part that acts, by binding sensors
such as calmodulin.`,
    },
    {
      kind: 'text',
      md: `**Receptor tyrosine kinases.** Growth factors such as EGF and insulin act through receptors with a kinase domain on
the inside. Of the 90 tyrosine kinase genes in the human genome, 58 encode these receptors, grouped in 20 classes. Ligand
binding brings two receptors together, and each phosphorylates the other on several tyrosines. The phosphotyrosines are not
mainly switches of enzyme activity; they are **docking sites** for proteins carrying SH2 or PTB domains, which assemble
signalling complexes on the receptor's tail. One standard route leads through adaptor proteins and the small GTPase Ras to
the MAP kinase cascade of the next topic. RTKs that are stuck on drive many cancers, and several have approved drugs
against them.`,
    },
    {
      kind: 'text',
      md: `**Amplification.** One receptor can make many messengers. Rod cells, the dim-light sensors in the retina at the back of the eye, show it best: a rod responds to a **single photon**.
The photon activates one rhodopsin (a GPCR); it activates **hundreds** of G proteins (transducin) while it stays active; each
activated phosphodiesterase then destroys **more than a thousand** molecules of cGMP (cyclic GMP, a cousin of cAMP that holds the rod's ion channels open) per second. So one photon removes something
like $10^5$ cGMP molecules each second, enough to close the membrane channels that cGMP holds open and change the cell's
voltage. Each stage multiplies the one before, the same arithmetic as a chain of enzymes.

Amplification is half the story. The other half is **termination**: Gα hydrolysing GTP, phosphodiesterases clearing cAMP and
cGMP, pumps clearing calcium, and receptors being switched off and removed. Without fast off-switches a cell could not follow
a signal that changes.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Signalling is binding plus amplification plus termination. A receptor converts occupancy (Level 1) into enzyme
activity, each stage multiplies the signal, and built-in timers (GTP hydrolysis, phosphodiesterases, pumps) end it.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `"Second messenger" does not mean the signal is simply relayed. Where and when cAMP or calcium rises carries
information: calcium can arrive as spikes, waves or oscillations, and their frequency can encode signal strength. The same
messenger can mean different things in different places in one cell.`,
    },
  ],
  worked: {
    problem: `A human cell of about 2000 µm³ rests at 100 nM free calcium. A signal raises it to 1 µM. How many free calcium
ions does the cytosol hold before and after? (Treat the whole cell volume as cytosol and ignore buffering.)`,
    steps: [
      'Volume: $2000$ µm³ $= 2000 \\times 10^{-15}$ L $= 2 \\times 10^{-12}$ L.',
      'Before: $10^{-7}$ M $\\times 2 \\times 10^{-12}$ L $\\times 6.02 \\times 10^{23}$ /mol $\\approx 1.2 \\times 10^5$ ions.',
      'After: ten times as many, about $1.2 \\times 10^6$ ions; the cell must add about $1.1 \\times 10^6$ free ions.',
    ],
    answer: `About 120,000 free ions at rest and 1.2 million during the signal. Because buffers bind most of the calcium that
enters, the real influx is larger than this; the point is that a cell-wide signal needs only of order a million ions, cheap
compared with the cell's other ion stores.`,
  },
  problems: [
    {
      id: 'calcium-ions',
      make(rng) {
        const peak = rng.pick([300, 500, 800, 1000])
        const volume = rng.pick([500, 1000, HELA_UM3, 4000])
        const added = (peak - CA_REST_NM) * 1e-9 * volume * 1e-15 * AVOGADRO
        return {
          kind: 'numeric',
          prompt: `A cell of ${volume} µm³ rests at ${CA_REST_NM} nM free Ca²⁺. A signal raises free calcium to ${peak} nM throughout the cell.
Ignoring buffering, how many free calcium ions must be added?`,
          answer: added,
          unit: 'ions',
          solution: `Rise: ${peak - CA_REST_NM} nM $= ${fmt((peak - CA_REST_NM) * 1e-9)}$ M. Volume: ${volume} µm³ $= ${fmt(volume * 1e-15)}$ L.
Ions $= ${fmt((peak - CA_REST_NM) * 1e-9)} \\times ${fmt(volume * 1e-15)} \\times 6.022 \\times 10^{23} \\approx$ ${num(added)}.`,
          hint: '1 µm³ = 10⁻¹⁵ L; multiply moles by Avogadro\'s number.',
        }
      },
    },
    {
      id: 'calcium-nernst',
      make(rng) {
        const ratio = rng.pick([10000, 20000, 50000, 100000])
        const e = (thermalVoltage_mV() / 2) * Math.log(ratio)
        return {
          kind: 'numeric',
          prompt: `Free calcium is ${ratio.toLocaleString('en-US')} times more concentrated outside a cell than in its cytosol. What is the Nernst
potential for Ca²⁺ (charge +2) at 37 °C, in mV? Use $kT/e = 26.7$ mV.`,
          answer: e,
          unit: 'mV',
          solution: `$E = \\frac{kT}{2e}\\ln(c_{out}/c_{in}) = 13.4 \\times \\ln ${ratio} = 13.4 \\times ${fmt(Math.log(ratio))} \\approx$ ${num(e)} mV.
With the cell's usual inside-negative resting voltage, calcium is pushed inward by both concentration and voltage.`,
        }
      },
    },
    {
      id: 'camp-diffusion',
      make(rng) {
        const setting = rng.pick([
          { where: 'in water', D: CAMP_D.water },
          { where: 'in a CHO cell', D: CAMP_D.cho },
          { where: 'in a cardiac myocyte', D: CAMP_D.myocyte },
        ])
        const L = rng.pick([5, 10, 20, 50])
        const t = (L * L) / (6 * setting.D)
        return {
          kind: 'numeric',
          prompt: `cAMP diffuses ${setting.where} with $D \\approx ${setting.D}$ µm²/s. Using $t \\approx L^2/6D$, how long does it take to spread
${L} µm, in seconds?`,
          answer: t,
          unit: 's',
          solution: `$t = ${L}^2/(6 \\times ${setting.D}) = ${L * L}/${6 * setting.D} \\approx$ ${num(t)} s. Free diffusion would mix cAMP across a cell almost
at once, which is why local cAMP pools need phosphodiesterases or diffusion barriers to explain them.`,
        }
      },
    },
    {
      id: 'photon-gain',
      make(rng) {
        const transducins = rng.pick([100, 200, 300, 500])
        const perPde = rng.pick([1000, 1500, 2000])
        const fraction = rng.pick([0.5, 1])
        const total = transducins * fraction * perPde
        return {
          kind: 'numeric',
          prompt: `One photoactivated rhodopsin activates ${transducins} transducins. Suppose ${fraction === 1 ? 'each' : 'half of them each'} activates one
phosphodiesterase that hydrolyses ${perPde} cGMP molecules per second. How many cGMP molecules are destroyed per second because of one photon?`,
          answer: total,
          unit: 'per s',
          solution: `Active phosphodiesterases: ${fraction === 1 ? `${transducins}` : `${transducins} × 0.5 = ${transducins * fraction}`}. Rate: $${transducins * fraction} \\times ${perPde} =$ ${num(total)} per second.
Two stages of gain turn one photon into a hundred thousand or more chemical events per second.`,
        }
      },
    },
    {
      id: 'fold-change-calcium',
      make(rng) {
        const added = rng.pick([100, 200, 500, 900])
        const fold = (CA_REST_NM + added) / CA_REST_NM
        return {
          kind: 'numeric',
          prompt: `Cytosolic free calcium rests at ${CA_REST_NM} nM. If a signal adds ${added} nM of free calcium, by what factor does the free calcium
concentration rise?`,
          answer: fold,
          unit: '×',
          solution: `$(${CA_REST_NM} + ${added})/${CA_REST_NM} =$ ${num(fold)}-fold. The same ${added} nM added to an ion held inside at millimolar levels, such as
potassium, would change it by less than a thousandth. A messenger is useful when its resting level is low.`,
        }
      },
    },
    {
      id: 'g-protein-timer',
      make() {
        return {
          kind: 'choice',
          prompt: 'What is the role of GTP hydrolysis by the Gα subunit?',
          options: [
            'It is a timer: hydrolysing GTP to GDP switches Gα off and returns it to Gβγ, ending the signal.',
            'It powers the receptor\'s shape change, so the hormone can bind more tightly.',
            'It supplies the phosphate that Gα transfers onto adenylyl cyclase to activate it.',
            'It releases the hormone from the receptor so another molecule can bind.',
          ],
          correct: 0,
          solution: 'Gα is active while it holds GTP. Its slow GTPase activity converts GTP to GDP, after which Gα rebinds Gβγ and stops acting. Anything that blocks this hydrolysis leaves the switch stuck on.',
        }
      },
    },
    {
      id: 'gs-pathway',
      make() {
        return {
          kind: 'order',
          prompt: 'Put the steps of a Gs-coupled hormone response in order.',
          items: [
            'Adrenaline binds a GPCR on the outside of the cell',
            'The receptor makes Gα release GDP and bind GTP',
            'Gαs-GTP activates adenylyl cyclase',
            'cAMP rises and activates protein kinase A',
            'Gα hydrolyses GTP and phosphodiesterases clear cAMP, ending the signal',
          ],
          solution: 'Binding, nucleotide exchange, effector activation, second messenger, and termination by GTP hydrolysis and phosphodiesterases.',
        }
      },
    },
    {
      id: 'rtk-docking',
      make() {
        return {
          kind: 'choice',
          prompt: 'After a growth factor binds, a receptor tyrosine kinase phosphorylates several tyrosines on its own tail. What do these phosphotyrosines mainly do?',
          options: [
            'They are docking sites: proteins with SH2 or PTB domains bind them and assemble a signalling complex.',
            'They open a channel through the receptor that lets phosphate ions into the cell.',
            'They mark the receptor for immediate destruction so the signal stays brief.',
            'They store energy that the receptor later uses to pump the growth factor inside.',
          ],
          correct: 0,
          solution: 'Phosphotyrosines are binding sites for SH2 and PTB domains. Which tyrosines are phosphorylated decides which adaptors and enzymes are recruited, and so which pathways (such as Ras and the MAP kinase cascade) switch on.',
        }
      },
    },
    {
      id: 'why-calcium',
      make() {
        return {
          kind: 'choice',
          prompt: 'Why does calcium, rather than sodium or potassium, serve as a general intracellular messenger?',
          options: [
            'Its resting cytosolic level is kept very low, so a small influx gives a large fold change against a steep inward gradient.',
            'It is the only ion that can cross the plasma membrane without a channel.',
            'It is present at higher concentration inside the cell than any other ion.',
            'Its double charge lets it carry twice as much information per ion.',
          ],
          correct: 0,
          solution: 'Free calcium rests near 100 nM, tens of thousands of times below the outside level. Opening channels gives a fast, large relative rise; potassium, held inside at high concentration, could not change by a meaningful fraction so quickly.',
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: G protein-coupled receptor',
      url: 'https://en.wikipedia.org/wiki/G_protein-coupled_receptor',
      detail:
        'At least 831 human genes (about 4% of the protein-coding genome); over half of class A predicted to be olfactory; seven transmembrane helices; Gαs, Gαi/o, Gαq/11, Gα12/13; adenylyl cyclase and PLCβ effectors; 2012 Nobel Prize in Chemistry to Kobilka and Lefkowitz.',
    },
    {
      title: 'Hauser, Attwood, Rask-Andersen, Schiöth & Gloriam, "Trends in GPCR drug discovery: new agents, targets and indications", Nat. Rev. Drug Discov. 16:829 (2017)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6882681',
      detail: '481 drugs (~34% of all FDA-approved drugs) act at 107 GPCR targets; ~320 agents in clinical trials, ~36% at 64 potentially novel GPCR targets.',
    },
    {
      title: 'Sriram & Insel, "G protein-coupled receptors as targets for approved drugs: how many targets and how many drugs?", Mol. Pharmacol. 93:251 (2018)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5820538',
      detail: 'As of November 2017, 134 GPCRs are targets of drugs approved in the US or EU; ~700 approved drugs, ~35% of approved drugs.',
    },
    {
      title: 'Saucerman, Greenwald & Polanowska-Grabowska, "Mechanisms of cyclic AMP compartmentation revealed by computational models", J. Gen. Physiol. 143:39 (2014), Table 2',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3874575',
      detail: 'Free cAMP 0.1-5 µM; adenylyl cyclase kcat 12-60 /s; cAMP D = 444 µm²/s in aqueous solution, 487 µm²/s in CHO cells, 136 µm²/s in cardiac myocytes.',
    },
    {
      title: 'Wikipedia: Calcium signaling',
      url: 'https://en.wikipedia.org/wiki/Calcium_signaling',
      detail: 'Resting cytoplasmic Ca²⁺ about 100 nM, 20,000- to 100,000-fold lower than extracellular; signals raise it to 500-1000 nM; IP₃ receptor releases Ca²⁺ from the ER; Ca²⁺ is buffered by organelles and proteins.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How big is a human cell?"',
      url: 'https://book.bionumbers.org/how-big-is-a-human-cell/',
      detail: 'HeLa cell volume rule of thumb 2000 µm³, range 500-4000 µm³ (BNID 100434).',
    },
    {
      title: 'Wikipedia: Receptor tyrosine kinase',
      url: 'https://en.wikipedia.org/wiki/Receptor_tyrosine_kinase',
      detail: '58 of the 90 human tyrosine kinase genes encode RTKs; 20 classes; autophosphorylation on multiple tyrosines creates SH2 and PTB binding sites; link to the MAP kinase cascade; FDA-approved drugs against activated RTKs in cancer.',
    },
    {
      title: 'Wikipedia: Rod cell',
      url: 'https://en.wikipedia.org/wiki/Rod_cell',
      detail: 'Rods respond to a single photon; one rhodopsin can activate hundreds of transducins; each phosphodiesterase can break down over a thousand cGMP molecules per second.',
    },
    { title: 'Alberts et al., Molecular Biology of the Cell, 6th ed.', detail: 'Ch. 15, Cell Signaling' },
  ],
}

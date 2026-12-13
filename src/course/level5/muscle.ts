import { fmt, num } from '../answers'
import type { Topic } from '../types'

/** Hill's curvature constant a/F0 = b/v0, about 0.25 for many muscles (Brown University En123 notes on Hill's equation). */
const K_HILL = 0.25

/** Hill's equation in normalised form: velocity (fraction of v0) at force f (fraction of F0). */
const hillV = (f: number, k = K_HILL) => (k * (1 - f)) / (k + f)

export const muscle: Topic = {
  id: 'l5-muscle',
  level: 5,
  unit: 'motors',
  title: 'Muscle: motors in their billions',
  summary: 'A muscle is myosin teams in sarcomeres about 2 µm long, stacked in series for speed and in parallel for force. Calcium unlocks the actin; filaments slide without changing length; Hill’s hyperbola trades force for speed, with peak power near a third of both maxima. Heart drugs now tune the number of working heads.',
  prereqs: ['l5-myosin'],
  minutes: 25,
  why: `Bend your elbow. A muscle shortens, but what happens to the protein filaments inside it? The stripes in a
microscope image let you distinguish two explanations for the same movement.`,
  body: [
    {
      kind: 'text',
      md: `**From arm to molecule.** Your biceps is a bundle of **muscle fibres**, each a single giant cell about 100 µm wide and
centimetres long, with many nuclei. Each fibre is packed with **myofibrils**, cords 1-2 µm wide, and under a light
microscope every myofibril is striped across with light and dark bands repeating every couple of microns: this is why
skeletal and heart muscle are called *striated*. Each repeat is a **sarcomere**, the contractile unit, and sarcomeres are
joined end to end along the whole length of the fibre.`,
    },
    {
      kind: 'text',
      md: `**Inside a sarcomere.** Read the drawing below from the ends towards the middle.

- At each end is a **Z disc**, a plate that anchors the **thin filaments**: actin filaments about 7 nm wide, decorated with
  the control proteins tropomyosin and troponin, pointing toward the centre from both sides.
- In the middle sit the **thick filaments**: bundles of myosin II about 15 nm wide and about **1.6 µm** long, each holding
  about **294 myosin molecules** with their heads sticking out. The heads on the two halves point in opposite directions.
- Where thick and thin filaments overlap, the myosin heads reach across and grab the actin.

The bands under the microscope are this structure seen side-on: the dark **A band** is the length of the thick filaments, the
light **I band** holds thin filaments only, and the paler **H zone** in the middle of the A band holds thick filaments only. A
sarcomere is about **2 µm** long at normal body length (about 2.3 µm measured in relaxed heart muscle).`,
    },
    {
      kind: 'check',
      prompt: `Shorten the sarcomere in the drawing. If the filaments simply slide, which should keep its width, the A
band or the H zone?`,
      figure: 'sarcomere',
      explanation: `The A band spans the whole thick filament. Its width stays fixed. The H zone is the part left uncovered by
actin, so it narrows as the thin filaments slide in from both ends.`,
    },
    {
      kind: 'text',
      md: `**Sliding filaments.** On 22 May 1954 *Nature* published two papers side by side, by Andrew Huxley and Rolf
Niedergerke, using an interference microscope on frog fibres, and by Hugh Huxley and Jean Hanson, using phase contrast and
electron microscopes on rabbit muscle (the two Huxleys were not related). Both found the same thing: when muscle shortens or
is stretched, the A band keeps its length while the I band and H zone change. The filaments do not shorten; they **slide**
past each other. In 1957 Hugh Huxley saw the cross-bridges linking them in the electron microscope, and Andrew Huxley proposed
a model of heads that attach, pull and detach.`,
    },
    {
      kind: 'callout',
      tone: 'key',
      md: `Because the two halves of a thick filament point opposite ways, each half pulls its thin filaments toward the centre,
and the Z discs on both sides are drawn together. Sarcomeres **in series** add their shortening: a muscle with $10^4$-$10^5$
sarcomeres in a row shortens that many times faster than one sarcomere. Myofibrils **in parallel** add their forces: muscle
produces about 25-33 N per cm² of cross-section.`,
    },
    {
      kind: 'text',
      md: `**The calcium switch.** At rest the myosin heads are ready but cannot bind: **tropomyosin**, a rod-shaped protein about
40 nm long lying in the groove of the actin filament and touching seven actin subunits, covers their binding sites. Every
40 nm sits a **troponin** complex. The sequence on each contraction:

1. A nerve signal makes the muscle cell's membrane fire an electrical impulse.
2. The impulse triggers the **sarcoplasmic reticulum**, a sac of internal membrane wrapped around the myofibrils, to release
   stored calcium ions. Free calcium in the cytoplasm rises from about 100 nM toward about 1 µM.
3. Calcium binds troponin, which shifts tropomyosin off the binding sites.
4. Myosin heads bind and cycle, as long as ATP and calcium last.
5. Pumps return calcium to the sarcoplasmic reticulum, tropomyosin slides back, and the muscle relaxes.`,
    },
    {
      kind: 'text',
      md: `**Force against speed.** In 1938 A. V. Hill measured how fast a fully stimulated frog muscle shortens against
different loads. Load and speed trade off along a hyperbola:

$$(F + a)(v + b) = b\\,(F_0 + a),$$

where $F_0$ is the force with the muscle held still (isometric), $v_0 = bF_0/a$ is the speed with no load, and for a wide
range of muscles $a/F_0 = b/v_0 \\approx 0.25$. Writing $f = F/F_0$ and $V = v/v_0$ with $K = 0.25$:

$$f = \\frac{K(1 - V)}{K + V}.$$

Half the maximum force allows only a sixth of the maximum speed. Neither extreme does any work: power $P = Fv$ is zero at
$F_0$ (no motion) and at $v_0$ (no force).`,
    },
    {
      kind: 'text',
      md: `**Where power peaks.** In normalised units $P/(F_0v_0) = fV = KV(1-V)/(K+V)$. Setting the derivative to zero gives
$V^2 + 2KV - K = 0$, so

$$V^* = \\sqrt{K^2 + K} - K \\approx 0.31,$$

and at that speed $f^* \\approx 0.31$ too. Peak power is about $0.31 \\times 0.31 \\approx 0.095\\,F_0v_0$: muscles deliver
most power at about a third of their maximum force and a third of their maximum speed. That is why bicycles have gears: they
keep your legs near $V^*$ whatever the road does.`,
    },
    {
      kind: 'text',
      md: `**Why a hyperbola? Heads that attach and detach.** Andrew Huxley's 1957 model gives Hill's curve from the motor cycle.
Let a fraction $n$ of heads be attached; they attach at rate $f_a$ per detached head and detach at rate $g$:

$$\\frac{dn}{dt} = f_a(1 - n) - g\\,n \\quad\\Rightarrow\\quad n = \\frac{f_a}{f_a + g}\\ \\text{in steady state.}$$

If sliding carries attached heads out of reach so that detachment grows with speed, $g = kv$, and each attached head's force
falls linearly with speed, then $F \\propto n(1 - v/v_0)$, which gives exactly $f = K(1-V)/(K+V)$ with $K = f_a/(kv_0)$. Fast
shortening means fewer heads attached, each pulling less. The assumptions are only roughly true, and the fit is worst at low
speeds, but the logic is the right one: a muscle is a team of low-duty-ratio motors (previous topic).`,
    },
    {
      kind: 'text',
      md: `**Efficiency.** Each myosin stroke does about 40 pN·nm of work for an ATP worth about 83 (previous topic), about half.
Whole-body measurements during cycling and rowing give 18-26% of the food energy burned ending up as mechanical work. Much of
the gap lies upstream of myosin: making ATP from food loses energy, and pumping calcium and ions back after every
contraction costs ATP that does no work. The rest becomes heat, which is why exercise warms you.`,
    },
    {
      kind: 'text',
      md: `**Heart muscle and myosin drugs.** The heart is made of the same striated sarcomeres. In **hypertrophic
cardiomyopathy**, an inherited condition, the heart wall thickens and can obstruct the flow of blood out of the left side of the
heart. In April 2022 the US Food and Drug Administration (FDA) approved **mavacamten** (Camzyos), the first of a new class: a small molecule that binds cardiac
myosin and shifts heads into an energy-saving "super-relaxed" state, so fewer cross-bridges form and the over-strong contraction
weakens. In December 2025 a second cardiac myosin inhibitor, **aficamten** (Myqorzo), was approved for the same condition. As of
2026 both warn that too much inhibition can make the heart pump too weakly and cause heart failure, and both are given only
through restricted programmes that require regular heart ultrasound scans (echocardiograms) to check how well the heart pumps.

The physics is the team arithmetic of the previous topic. Force is roughly the number of attached heads times the force per head,
so a drug that takes a fraction of heads out of play turns the force down in proportion, without stopping any single motor.`,
    },
    {
      kind: 'callout',
      tone: 'caution',
      md: `Muscle "contraction" does not mean anything gets compressed or that filaments shorten. The filaments keep their lengths;
their overlap increases. A muscle can also pull while being lengthened, as your thigh does when you walk downhill.`,
    },
  ],
  worked: {
    problem: `A muscle follows Hill's equation with $a/F_0 = b/v_0 = 0.25$. Its isometric force is 200 N and its unloaded shortening
speed is 0.5 m/s. At what speed and load does it deliver maximum power, and how much power is that? How fast does it shorten
when lifting 100 N?`,
    steps: [
      'Peak power speed: $V^* = \\sqrt{0.25^2 + 0.25} - 0.25 = \\sqrt{0.3125} - 0.25 \\approx 0.309$, so $v^* \\approx 0.155$ m/s.',
      'Force there: $f^* = 0.25(1 - 0.309)/(0.25 + 0.309) \\approx 0.309$, so $F^* \\approx 62$ N.',
      'Peak power: $62 \\times 0.155 \\approx 9.5$ W, which is $0.095\\,F_0 v_0 = 0.095 \\times 200 \\times 0.5$.',
      'At 100 N, $f = 0.5$: $V = 0.25 \\times 0.5/(0.25 + 0.5) = 0.167$, so $v \\approx 0.083$ m/s.',
    ],
    answer: `Maximum power, about 9.5 W, comes at about 62 N and 0.15 m/s, a third of each maximum. Lifting half the maximum load,
the muscle moves at only a sixth of its top speed.`,
  },
  problems: [
    {
      id: 'hill-speed',
      make(rng) {
        const f = rng.pick([0.1, 0.2, 0.3, 0.5, 0.75])
        const v0 = rng.pick([0.5, 1, 2, 5])
        const V = hillV(f)
        return {
          kind: 'numeric',
          prompt: `A muscle obeys Hill's equation with $a/F_0 = b/v_0 = 0.25$ and shortens at ${v0} µm/s per half-sarcomere with no load. How
fast does it shorten, in the same units, when the load is ${Math.round(f * 100)}% of its isometric force? Use $V = K(1-f)/(K+f)$.`,
          answer: V * v0,
          unit: 'µm/s',
          solution: `$V = 0.25(1 - ${f})/(0.25 + ${f}) = ${fmt(V)}$, so $v = ${fmt(V)} \\times ${v0} \\approx$ ${num(V * v0)} µm/s.`,
        }
      },
    },
    {
      id: 'hill-power',
      make(rng) {
        const f = rng.pick([0.1, 0.2, 0.3, 0.4, 0.6])
        const V = hillV(f)
        const p = f * V
        return {
          kind: 'numeric',
          prompt: `For a muscle with Hill constant $K = 0.25$, what is the power output, as a fraction of $F_0v_0$, when it lifts a load of
${f}$F_0$?`,
          answer: p,
          unit: '× F₀v₀',
          hint: `Find the speed at this particular load from the Hill curve. Power needs both the load fraction and the speed fraction.`,
          solution: `$V = 0.25(1-${f})/(0.25+${f}) = ${fmt(V)}$. Power $= fV = ${f} \\times ${fmt(V)} \\approx$ ${num(p)} $F_0v_0$ (the maximum is 0.095, at $f \\approx 0.31$).`,
        }
      },
    },
    {
      id: 'peak-power-speed',
      make(rng) {
        const K = rng.pick([0.15, 0.2, 0.25, 0.3, 0.4])
        const V = Math.sqrt(K * K + K) - K
        return {
          kind: 'numeric',
          prompt: `A muscle's force-velocity curve has Hill constant $K = a/F_0 = ${K}$. At what fraction of its maximum speed does it deliver
peak power? Use $V^* = \\sqrt{K^2 + K} - K$.`,
          answer: V,
          unit: '× v₀',
          tolerance: 0.02,
          solution: `$\\sqrt{${fmt(K * K)} + ${K}} - ${K} = \\sqrt{${fmt(K * K + K)}} - ${K} \\approx$ ${num(V)}. More curved (smaller $K$) muscles peak at lower speed.`,
        }
      },
    },
    {
      id: 'series-speed',
      make(rng) {
        const n = rng.pick([5000, 10000, 20000, 50000])
        const vs = rng.pick([1, 2, 5])
        const v = (n * vs) / 1e4 // cm/s from µm/s
        return {
          kind: 'numeric',
          prompt: `A muscle fibre has ${fmt(n)} sarcomeres end to end, and each sarcomere shortens at ${vs} µm/s. How fast does the whole fibre
shorten, in cm/s?`,
          answer: v,
          unit: 'cm/s',
          solution: `Speeds add in series: $${fmt(n)} \\times ${vs} = ${fmt(n * vs)}$ µm/s $=$ ${num(v)} cm/s.`,
        }
      },
    },
    {
      id: 'cross-section-force',
      make(rng) {
        const area = rng.pick([2, 5, 10, 20, 40])
        const t = rng.pick([25, 30, 33])
        const F = area * t
        return {
          kind: 'numeric',
          prompt: `A muscle has a cross-section of ${area} cm² and produces ${t} N per cm² when held at its optimal length. What isometric force
does it produce, in newtons?`,
          answer: F,
          unit: 'N',
          solution: `Forces add in parallel: $${area} \\times ${t} =$ ${num(F)} N.`,
        }
      },
    },
    {
      id: 'heads-and-force',
      make(rng) {
        const heads = rng.pick([150, 300, 600])
        const r = rng.pick([0.02, 0.05, 0.1])
        const fh = rng.pick([2, 3, 4])
        const inhibit = rng.pick([0, 0.3, 0.5])
        const F = heads * (1 - inhibit) * r * fh
        return {
          kind: 'numeric',
          prompt: `A team of ${heads} myosin heads pulls on actin, each attached a fraction ${r} of the time and pulling ${fh} pN while
attached.${inhibit > 0 ? ` A myosin inhibitor parks ${Math.round(inhibit * 100)}% of the heads in a state where they cannot bind.` : ''} What is the
average force on the actin, in pN?`,
          answer: F,
          unit: 'pN',
          solution: `Working heads: ${heads}${inhibit > 0 ? ` × ${fmt(1 - inhibit)} = ${fmt(heads * (1 - inhibit))}` : ''}. Attached on average: × ${r} $= ${fmt(heads * (1 - inhibit) * r)}$.
Force $= ${fmt(heads * (1 - inhibit) * r)} \\times ${fh} \\approx$ ${num(F)} pN.`,
        }
      },
    },
    {
      id: 'sliding-evidence',
      make() {
        return {
          kind: 'choice',
          prompt: 'Which observation of 1954 showed that muscle filaments slide rather than shorten?',
          options: [
            'The A band (the length of the thick filaments) stayed constant while the I band and H zone narrowed.',
            'The whole sarcomere, including every band, shortened by the same fraction.',
            'The A band shortened while the I band stayed the same.',
            'Thick filaments were seen to fold in half during contraction.',
          ],
          correct: 0,
          solution: 'If filaments kept their lengths and slid, the A band (thick filaments) would be constant and only the zones of non-overlap (I band and H zone) would change, which is what both Huxley teams saw.',
        }
      },
    },
    {
      id: 'excitation-order',
      make() {
        return {
          kind: 'order',
          prompt: 'Order the events from nerve signal to relaxation in a skeletal muscle cell.',
          items: [
            'An electrical impulse spreads along the muscle cell membrane',
            'The sarcoplasmic reticulum releases calcium into the cytoplasm',
            'Calcium binds troponin and tropomyosin moves off the myosin binding sites',
            'Myosin heads cycle on actin and the filaments slide',
            'Calcium is pumped back and tropomyosin covers the sites again',
          ],
          solution: 'Impulse → calcium release → troponin/tropomyosin shift → cross-bridge cycling → calcium removal and relaxation.',
        }
      },
    },
    {
      id: 'myosin-drug',
      make() {
        return {
          kind: 'choice',
          prompt: 'How does mavacamten reduce the over-strong contraction in hypertrophic cardiomyopathy?',
          options: [
            'It shifts cardiac myosin heads into a super-relaxed state, so fewer cross-bridges form and the team’s force falls.',
            'It blocks calcium release, so the heart muscle never receives the signal to contract.',
            'It breaks down actin filaments in the thickened heart wall.',
            'It makes each myosin head take larger steps, so fewer beats are needed.',
          ],
          correct: 0,
          solution: `Mavacamten is an allosteric cardiac myosin inhibitor (it binds myosin away from the site where ATP reacts): it lowers the number of heads available to bind actin. Force is roughly
heads attached × force per head, so it scales down. Too much inhibition weakens pumping, hence the warning about heart failure.`,
        }
      },
    },
  ],
  sources: [
    {
      title: 'Wikipedia: Sliding filament theory',
      url: 'https://en.wikipedia.org/wiki/Sliding_filament_theory',
      detail: 'Back-to-back Nature papers, 22 May 1954: A. F. Huxley & Niedergerke (frog, interference microscope) and H. E. Huxley & Hanson (rabbit, phase contrast and EM); the two Huxleys unrelated; A bands constant, I band and H zone change; Hugh Huxley’s 1957 EM confirmed cross-bridges.',
    },
    {
      title: 'Irving, "Regulation of contraction by the thick filaments in skeletal muscle", Biophys. J. 113, 2579 (2017)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5770512',
      detail: 'Thick filament ≈ 1.6 µm, 294 myosin molecules (fast vertebrate skeletal muscle); sarcomere length ≈ 2 µm at normal in vivo muscle length.',
    },
    {
      title: 'Tamborrini et al., "Structure of the native myosin filament in the relaxed cardiac sarcomere", Nature 623, 863 (2023)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10665186',
      detail: 'Average sarcomere length 2.326 µm (s.d. 0.11) in relaxed cardiac myofibrils.',
    },
    {
      title: 'Gordon, Huxley & Julian, "The variation in isometric tension with sarcomere length in vertebrate muscle fibres", J. Physiol. 184, 170 (1966)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1357553',
      detail: 'Tension plateau between sarcomere lengths of 2.05 and 2.2 µm (frog).',
    },
    {
      title: 'Wikipedia: Myofilament',
      url: 'https://en.wikipedia.org/wiki/Myofilament',
      detail: 'Thick filament ≈ 15 nm, thin filament 7 nm in diameter.',
    },
    {
      title: 'Wikipedia: Myofibril',
      url: 'https://en.wikipedia.org/wiki/Myofibril',
      detail: 'Myofibril diameter 1-2 µm.',
    },
    {
      title: 'Wikipedia: Skeletal muscle',
      url: 'https://en.wikipedia.org/wiki/Skeletal_muscle',
      detail: 'Fibres ≈ 100 µm in diameter, centimetres long, many nuclei; specific tension ≈ 25-33 N/cm²; efficiency 18-26% in rowing and cycling.',
    },
    {
      title: 'Wikipedia: Sarcomere',
      url: 'https://en.wikipedia.org/wiki/Sarcomere',
      detail: 'Tropomyosin covers myosin binding sites; troponin C binds calcium; calcium released from and pumped back into the sarcoplasmic reticulum.',
    },
    {
      title: 'Britannica: Muscle, "The myofibril"',
      url: 'https://www.britannica.com/science/muscle/The-myofibril',
      detail: 'Tropomyosin ≈ 40 nm long, each contacting seven actin units; one troponin complex every ≈ 40 nm along the thin filament.',
    },
    {
      title: 'Wikipedia: Calcium in biology',
      url: 'https://en.wikipedia.org/wiki/Calcium_in_biology',
      detail: 'Intracellular free calcium ≈ 100 nM; in muscle and neurons depolarisation raises cytosolic Ca²⁺ to ≈ 1 µM.',
    },
    {
      title: 'Milo & Phillips, Cell Biology by the Numbers: "How fast do molecular motors move on cytoskeletal filaments?"',
      url: 'https://book.bionumbers.org/how-fast-do-molecular-motors-move-on-cytoskeletal-filaments/',
      detail: '10⁴-10⁵ sarcomeres per muscle amplify movement to millimetres.',
    },
    {
      title: 'Wikipedia: Hill’s muscle model',
      url: 'https://en.wikipedia.org/wiki/Hill%27s_muscle_model',
      detail: '(v + b)(F + a) = b(F₀ + a), b = a·v₀/F₀; A. V. Hill 1938, tetanised muscle.',
    },
    {
      title: 'Brown University EN123 lecture notes: "Hill’s equation for muscle tension vs velocity of contraction"',
      url: 'https://www.brown.edu/Departments/Engineering/Courses/En123/Lectures/HillEqn.htm',
      detail: 'Normalised a/T₀ = b/V_max = 0.25 for a wide variety of muscles; maximum power at about one third of top speed.',
    },
    {
      title: 'Seow, "Hill’s equation of muscle performance and its hidden insight on molecular mechanisms", J. Gen. Physiol. 142, 561 (2013)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3840917',
      detail: 'Normalised F = K(1 − V)/(K + V); maximum power at ≈ 0.3 Fmax; two-state (A. F. Huxley 1957) derivation with attachment f, detachment proportional to velocity and force per bridge falling linearly with velocity; assumptions imperfect, mainly at low velocity.',
    },
    {
      title: 'Wikipedia: Mavacamten',
      url: 'https://en.wikipedia.org/wiki/Mavacamten',
      detail: 'Camzyos; FDA approval April 2022 (DailyMed 28 April 2022); first-in-class allosteric cardiac myosin inhibitor; shifts myosin to super-relaxed state, reducing cross-bridges; boxed warning for heart failure; symptomatic obstructive HCM.',
    },
    {
      title: 'US FDA: "FDA approves new drug to improve heart function in adults with rare heart condition" (Camzyos)',
      url: 'https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-new-drug-improve-heart-function-adults-rare-heart-condition',
      detail: 'Mavacamten (Camzyos) approved 29 April 2022 for symptomatic obstructive HCM; can cause heart failure; patients must be monitored with echocardiograms; available only through the Camzyos REMS.',
    },
    {
      title: 'US FDA: "FDA approves drug to improve functional capacity and symptoms in adults with rare inherited heart condition" (Myqorzo)',
      url: 'https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-drug-improve-functional-capacity-and-symptoms-adults-rare-inherited-heart-condition',
      detail: 'Aficamten (Myqorzo) for symptomatic obstructive HCM, page dated 23 December 2025; inherited thickened heart muscle reducing outflow; reduces contraction; can cause heart failure; echocardiogram monitoring; available only through the Myqorzo REMS.',
    },
    {
      title: 'AJMC: "FDA approves aficamten for obstructive hypertrophic cardiomyopathy" (22 December 2025)',
      url: 'https://www.ajmc.com/view/fda-approves-aficamten-for-obstructive-hypertrophic-cardiomyopathy',
      detail: 'Approval 19 December 2025; selective, reversible cardiac myosin inhibitor.',
    },
    { title: 'Howard, Mechanics of Motor Proteins and the Cytoskeleton (Sinauer, 2001)', detail: 'Ch. 16, A model for muscle contraction (crossbridge model and the force-velocity curve).' },
  ],
}

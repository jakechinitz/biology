import type { ExplainProblem } from '@/course/types'

function evidence(prompt: string, modelAnswer: string, ...rubric: string[]): ExplainProblem {
  return { kind: 'explain', prompt: '**Practice data · fictional**\n\n' + prompt, modelAnswer, rubric, solution: '' }
}

export const cases = [
  evidence('A particle travels 2 µm from its starting point in 1 second and 4 µm in 4 seconds. These are typical distances across many tracks. A classmate predicts 16 µm at 16 seconds. Check the prediction for diffusion and explain why one track could look different.',
    'Four times the time doubles the typical distance for diffusion. The next prediction is 8 µm. Steps in opposite directions cancel, and an individual track could even end near the start.',
    '8 µm', 'square-root scaling', 'random variation between tracks'),
  evidence('At the same free ligand concentration, sample A has 30 of 60 sites occupied and B has 45 of 180 occupied. Which shows stronger apparent binding? What assumption makes that comparison fair?',
    'A has 50% occupancy and B has 25%. A appears stronger despite binding fewer molecules. This assumes comparable independent sites at equilibrium. A single snapshot before equilibrium might just reflect different speeds.',
    'both fractions', 'A', 'equilibrium or comparable sites'),
  evidence('An image has pixels 50 nm wide and resolves objects 250 nm apart. Two dots 150 nm apart appear as one spot. A colleague doubles the display size and claims the spot proves there is one object. Evaluate both claims.',
    'The separation spans three original pixels but falls below the 250 nm resolution. One object and an unresolved pair could both produce one spot. Enlarging it adds no optical information.',
    'three pixels', 'separation below resolution', 'zoom cannot settle the count'),
  evidence('Two systems consume 10 and 15 units of oxygen per minute while making 50 and 45 units of ATP per minute respectively. Which uses oxygen more efficiently? Give one possible reason and say whether the numbers establish it.',
    'The first yields 5 ATP units per oxygen unit and the second 3. A proton leak could dissipate part of the gradient in the second. These totals alone do not measure leakage.',
    '5 versus 3', 'a mechanism linking gradient to yield', 'alternative explanations remain'),
  evidence('Two cells each have 100 RNA molecules at steady state. A loses 10 per minute and B loses 20. Compare production rates. Which loses a larger fraction in the first minute if production stops and those loss counts hold for that minute?',
    'Steady counts require replacement of 10 and 20 per minute. B loses 20% versus 10% for A. Equal pools can conceal very different turnover.',
    'steady-state balance', 'both production rates', 'B loses twice the fraction'),
  evidence('Two elastic fibres stretch by 2 and 5 µm under the same 10 pN force. A reviewer calls the second stiffer because it moves farther. Correct the claim and explain why this tells you little about breaking strength.',
    'Force divided by extension gives 5 and 2 pN/µm respectively. The first is stiffer. The force at failure is unknown because both measurements are within the elastic range.',
    'two stiffnesses with units', 'first is stiffer', 'failure was never observed'),
  evidence('A 1 mm tissue has bands spaced 0.2 mm apart. A 2 mm tissue has bands spaced 0.4 mm apart. Compare the number of intervals and decide whether these observations uniquely identify a pattern-forming mechanism.',
    'Each length fits five intervals. The spacing scales with tissue size, whereas fixed spacing would have given ten intervals in the second. Several mechanisms could scale a pattern, so geometry alone cannot identify one.',
    'five intervals each', 'fixed-spacing prediction', 'mechanism uncertain'),
  evidence('A neuron fires 20 spikes evenly over a second. Another fires 20 in the first 100 ms and then falls silent. Compare their rates over the full second and the first 100 ms. What information disappears in a one-second average?',
    'Both average 20 Hz. In the first tenth of a second the rates are 20 and 200 Hz. The long window hides the burst, which could matter to a downstream cell that sums inputs briefly.',
    'same full rate', '20 versus 200 Hz', 'timing matters'),
  evidence('Cell type A averages 10 messages and B averages 2 in both samples. A makes up 25% of the first sample and 75% of the second. A report says the average doubled because cells switched on a gene. Check both parts.',
    'The weighted means are 0.25 × 10 + 0.75 × 2 = 4 and 0.75 × 10 + 0.25 × 2 = 8. The doubling follows from composition alone. Neither type changed its mean.',
    'weighted means 4 and 8', 'composition shift', 'no evidence of within-type activation'),
  evidence('A fictional randomised trial reports improvement in 60/100 treated people and 50/100 controls. The difference has a 95% confidence interval of −4 to +24 percentage points. A secondary blood marker improved. Write a short headline and explain what remains uncertain.',
    'Improvement was 10 percentage points higher with treatment, a 20% relative increase over control. The interval includes zero and possible harm as well as benefit. A marker change alone cannot establish how patients feel or function.',
    'absolute difference and relative increase', 'interval includes zero', 'distinguish marker and patient outcome'),
]

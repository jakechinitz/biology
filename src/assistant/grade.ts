import { z } from 'zod'
import type { ExplainProblem } from '@/course/types'
import { generate } from './providers'

const Verdict = z.object({
  verdict: z.enum(['right', 'partly', 'wrong']),
  feedback: z.string().describe('Two or three sentences to the learner: what was right, what was missing or wrong, and why.'),
  missing: z.array(z.string()).describe('Rubric points the answer missed, in plain words. Empty if none.'),
})

export type Verdict = z.infer<typeof Verdict>

const SYSTEM = `You grade short written answers in a first-principles biology course for a sharp adult learner.
Judge only the science against the rubric and the model answer. Wording does not matter; understanding does.
"right": every rubric point is present and nothing is wrong. "partly": the core idea is there but a rubric point
is missing or something is imprecise. "wrong": the core idea is missing or there is a real error.
Be direct and specific. Never invent facts beyond the model answer and established science.`

/** Asks Claude to grade a free-response answer against the problem's rubric. Needs an API key. */
export function gradeExplanation(problem: ExplainProblem, answer: string): Promise<Verdict> {
  return generate({
    system: SYSTEM,
    effort: 'low',
    schema: Verdict,
    messages: [
      {
        role: 'user',
        text: `Question:\n${problem.prompt}\n\nModel answer:\n${problem.modelAnswer}\n\nRubric:\n${problem.rubric
          .map((point) => `- ${point}`)
          .join('\n')}\n\nLearner's answer:\n${answer}`,
      },
    ],
  })
}

import type { Rng } from './rng'

/**
 * The course is a knowledge graph: small topics, each listing exactly which topics it builds on. Everything the app
 * teaches is a `Topic` in a level file under `src/course/level*`, collected by `registry.ts`.
 */

/** What the app needs to draw the course map and schedule work: everything but the topic's content. */
export interface TopicMeta {
  /** Stable id, never renamed once published: progress is stored against it. `l0-diffusion`. */
  id: string
  level: number
  /** Unit id within the level, from `levels.ts`. */
  unit: string
  title: string
  /** One line for the course map. */
  summary: string
  /** Topics that must be mastered first. Only direct prerequisites: the graph supplies the rest. */
  prereqs: string[]
  /** Typical minutes for the lesson, explanation and problems together. */
  minutes: number
  /** How settled the science is. Defaults to settled. */
  confidence?: Confidence
}

/**
 * A topic and its content. The content is the heavy part, so the course map, the daily plan and progress all run on
 * `TopicMeta` alone (`meta.gen.ts`); the topics themselves load a level at a time, when one is opened.
 */
export interface Topic extends TopicMeta {
  /** Two or three sentences: why this matters and what it connects to. Markdown. */
  why: string
  /** The explanation, in order. */
  body: Block[]
  /** One fully worked problem, step by step. */
  worked: WorkedExample
  /** At least four generators; each makes a fresh problem from a random seed. */
  problems: ProblemGenerator[]
  /** Where the content and every number in it comes from. */
  sources: Source[]
  /** Media catalog ids to show with the topic. */
  media?: string[]
}

export type Confidence = 'settled' | 'mainstream' | 'contested'

export type CheckFigure =
  | 'sarcomere' | 'treadmill' | 'gradient' | 'cable' | 'spikes' | 'counts' | 'neighbours' | 'risk'
  | { kind: 'decline'; placebo: number; treated: number }

export type Block =
  /** Markdown with $inline$ and $$display$$ math. */
  | { kind: 'text'; md: string }
  /** An optional, unscored prediction before reading on. Both text fields are Markdown. */
  | { kind: 'check'; prompt: string; explanation: string; figure?: CheckFigure }
  /** A highlighted box. `key`: the idea to keep. `number`: a number worth remembering. `caution`: a common mistake. */
  | { kind: 'callout'; tone: 'key' | 'number' | 'caution'; md: string }
  /** An interactive simulation from `src/sims/registry.ts`. */
  | { kind: 'sim'; sim: string; caption?: string }
  /** A clip from the media catalog. */
  | { kind: 'media'; id: string; /** What to notice, shown above the catalog's own description. */ caption?: string }

export interface WorkedExample {
  /** Markdown. */
  problem: string
  /** Markdown, one step per entry. */
  steps: string[]
  /** Markdown. */
  answer: string
}

export interface Source {
  title: string
  url?: string
  /** Chapter, page, table or entry number. */
  detail?: string
}

export interface ProblemGenerator {
  /** Unique within the topic. */
  id: string
  make(rng: Rng): Problem
}

export type Problem = NumericProblem | ChoiceProblem | OrderProblem | ExplainProblem

interface ProblemBase {
  /** Markdown. */
  prompt: string
  /** Markdown, shown after answering: how to get there. */
  solution: string
  /** Optional nudge the learner can reveal before answering. */
  hint?: string
}

export interface NumericProblem extends ProblemBase {
  kind: 'numeric'
  answer: number
  /** Shown beside the input box, e.g. "µm²/s". */
  unit?: string
  /** Relative tolerance. Default 0.05 (5%). */
  tolerance?: number
}

export interface ChoiceProblem extends ProblemBase {
  kind: 'choice'
  /** Markdown. The app shuffles them. */
  options: string[]
  /** Index into `options` as written. */
  correct: number
}

export interface OrderProblem extends ProblemBase {
  kind: 'order'
  /** In the correct order. The app shuffles them. */
  items: string[]
}

export interface ExplainProblem extends ProblemBase {
  kind: 'explain'
  /** What a good answer says. */
  modelAnswer: string
  /** The points a grader checks for. */
  rubric: string[]
}

export interface Level {
  number: number
  title: string
  summary: string
  units: Unit[]
}

export interface Unit {
  id: string
  title: string
}

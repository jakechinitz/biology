import { topicMetas } from '@/course/meta'
import { navigate } from '@/shared/router'
import { plan } from './scheduler'
import { learner, today } from './store'

/**
 * Goes to the next task in today's plan, or back to the plan when there is none. It lives apart from the study
 * screens so that the home page can offer "Continue" without pulling in the lesson machinery.
 */
export function goToNextTask() {
  const [next] = plan(topicMetas, learner.get().topics, today())
  navigate(next ? `study/${next.kind}/${next.topic.id}` : 'study')
}

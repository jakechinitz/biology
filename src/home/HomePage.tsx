import { levels } from '@/course/levels'
import { topicMetas as topics } from '@/course/meta'
import { dueReviews, frontier, plan } from '@/learning/scheduler'
import { learner, streak, today } from '@/learning/store'
import { navigate } from '@/shared/router'
import { Button, Card, Progress, Row, Stack } from '@/shared/ui'
import { Page } from '@/shared/ui/Page'
import { goToNextTask } from '@/learning/nextTask'
import './home.css'

export default function HomePage() {
  const state = learner.use()
  const day = today()
  const tasks = plan(topics, state.topics, day)
  const due = dueReviews(topics, state.topics, day).length
  const ready = frontier(topics, state.topics).length
  const mastered = topics.filter((topic) => state.topics[topic.id]?.status === 'mastered').length
  const xpToday = state.xp[day] ?? 0
  const started = Object.keys(state.topics).length > 0

  return (
    <Page title="Biology" subtitle="From atoms and energy to cells, tissues, brains, and the tools that read and edit them.">
      <div className="home-grid">
        <Card title="Today">
          <Stack>
            <div className="home-stats">
              <Stat value={due} label="reviews due" />
              <Stat value={ready} label="ready to learn" />
              <Stat value={xpToday} label="XP today" />
              <Stat value={streak(state.xp, day)} label="day streak" />
            </div>
            {tasks.length > 0 ? (
              <Button variant="primary" size="large" onClick={goToNextTask}>
                {started ? 'Continue' : 'Start the first lesson'}
              </Button>
            ) : (
              <p className="muted">All done for today.</p>
            )}
            {!started && (
              <p className="muted">
                Already know some of this? Each unit in the Course has a <strong>Test out</strong> button: one problem per
                topic, and whatever you get right is skipped.
              </p>
            )}
          </Stack>
        </Card>

        <Card title="Watch: one glucose molecule">
          <Stack>
            <p className="muted">
              Follow the six carbon atoms of a sugar through the cell, into the mitochondrion, and out as carbon dioxide,
              while the cell banks the energy as ATP. Then switch off the oxygen.
            </p>
            <div>
              <Button onClick={() => navigate('watch')}>Open</Button>
            </div>
          </Stack>
        </Card>

        <Card title="The path" className="home-path">
          <Stack tight>
            <div className="muted" style={{ fontSize: '0.85rem' }}>
              {mastered} of {topics.length} topics mastered
            </div>
            <Progress fraction={topics.length ? mastered / topics.length : 0} />
            <ol className="home-levels">
              {levels.map((level) => {
                const count = topics.filter((topic) => topic.level === level.number).length
                return (
                  <li key={level.number} className={count ? '' : 'home-levels--coming'}>
                    <Row spread>
                      <span>
                        <span className="muted">L{level.number}</span> {level.title}
                      </span>
                      <span className="muted">{count ? `${count} topic${count === 1 ? '' : 's'}` : 'coming'}</span>
                    </Row>
                  </li>
                )
              })}
            </ol>
          </Stack>
        </Card>
      </div>
    </Page>
  )
}

function Stat(props: { value: number; label: string }) {
  return (
    <div className="stat">
      <div className="stat__value">{props.value}</div>
      <div className="stat__label">{props.label}</div>
    </div>
  )
}

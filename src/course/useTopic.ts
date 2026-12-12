import { useEffect, useState } from 'react'
import { loadTopic, loadTopics } from './content'
import type { Topic } from './types'

/** The loading state of a topic's content: undefined while the level's chunk is on its way. */
export type Loaded<T> = { state: 'loading' } | { state: 'ready'; value: T } | { state: 'missing' }

/** One topic's content, loading its level the first time a topic from it is opened. */
export function useTopic(id: string | undefined): Loaded<Topic> {
  const [result, setResult] = useState<Loaded<Topic>>({ state: 'loading' })
  useEffect(() => {
    if (!id) {
      setResult({ state: 'missing' })
      return
    }
    let current = true
    setResult({ state: 'loading' })
    loadTopic(id).then((topic) => {
      if (current) setResult(topic ? { state: 'ready', value: topic } : { state: 'missing' })
    })
    return () => {
      current = false
    }
  }, [id])
  return result
}

/** Several topics' content, for a unit test-out. */
export function useTopicList(ids: readonly string[]): Loaded<Topic[]> {
  const key = ids.join(',')
  const [result, setResult] = useState<Loaded<Topic[]>>({ state: 'loading' })
  useEffect(() => {
    if (ids.length === 0) {
      setResult({ state: 'missing' })
      return
    }
    let current = true
    setResult({ state: 'loading' })
    loadTopics(key.split(',')).then((topics) => {
      if (current) setResult(topics.length ? { state: 'ready', value: topics } : { state: 'missing' })
    })
    return () => {
      current = false
    }
    // The ids are compared as one string so a new array of the same ids does not reload.
  }, [key])
  return result
}

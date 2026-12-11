import { createStore } from '@/shared/storage/documents'

/**
 * The assistant's settings, kept apart from the provider code so screens can check for a key
 * without loading the Claude SDK (which is only loaded when a request is actually made).
 */
export interface AssistantSettings {
  providerId: string
  apiKey: string
  model: string
}

/** Stored on this device only; `shared/storage/backup.ts` keeps it out of backups. */
export const assistantSettings = createStore<AssistantSettings>('assistant', {
  providerId: 'anthropic',
  apiKey: '',
  model: 'claude-opus-5-5',
})

export function isAssistantReady(settings: AssistantSettings): boolean {
  return settings.apiKey.trim().length > 0
}

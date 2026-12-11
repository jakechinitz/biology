import { assistantSettings, isAssistantReady } from './settings'
import { anthropic } from './anthropic'
import { AssistantError, type LlmProvider, type LlmRequest } from './provider'

export { assistantSettings, isAssistantReady } from './settings'

/** Every model service the app can talk to. Add new ones to this list. */
export const providers: readonly LlmProvider[] = [anthropic]

/** Sends a request to whichever provider and model the user has chosen. */
export function generate<T>(request: LlmRequest<T>): Promise<T> {
  const settings = assistantSettings.get()
  const provider = providers.find((candidate) => candidate.id === settings.providerId) ?? providers[0]
  if (!isAssistantReady(settings)) throw new AssistantError('Add an API key in Settings to use the assistant.')
  return provider.generate(request, { apiKey: settings.apiKey.trim(), model: settings.model })
}

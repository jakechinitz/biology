import { useRef, useState } from 'react'
import { assistantSettings, providers } from '@/assistant/providers'
import { createBackup, downloadBlob, restoreBackup } from '@/shared/storage/backup'
import { Button, Card, Field, Notice, Row, Select, Stack } from '@/shared/ui'
import { Page } from '@/shared/ui/Page'

export default function SettingsPage() {
  const settings = assistantSettings.use()
  const provider = providers.find((candidate) => candidate.id === settings.providerId) ?? providers[0]
  const change = (patch: Partial<typeof settings>) => assistantSettings.update((current) => ({ ...current, ...patch }))
  const fileInput = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<string | null>(null)

  return (
    <Page title="Settings">
      <Stack>
        <Card title="Claude (optional)">
          <Stack>
            <p className="muted">
              With a key, Claude grades your written answers against each question's rubric. Everything else works
              without it: you compare your answer with the model answer and mark it yourself.
            </p>
            <Field label="Model">
              <Select value={settings.model} options={provider.models.map(({ id, label }) => ({ value: id, label }))} onChange={(model) => change({ model })} />
            </Field>
            <Field label="API key">
              <input
                type="password"
                value={settings.apiKey}
                placeholder="Paste your key"
                autoComplete="off"
                onChange={(event) => change({ apiKey: event.target.value })}
              />
            </Field>
            <Notice>
              Get a key at{' '}
              <a href={provider.keyHelpUrl} target="_blank" rel="noreferrer">
                {new URL(provider.keyHelpUrl).host}
              </a>
              . It is stored only in this browser, sent only to Anthropic, and left out of backups. Use a key with a spending
              limit.
            </Notice>
          </Stack>
        </Card>

        <Card title="Your progress">
          <Stack>
            <p className="muted">Progress lives in this browser. Back it up to move it to another device or keep a copy.</p>
            <Row>
              <Button onClick={async () => downloadBlob(await createBackup(), `biology-backup-${new Date().toISOString().slice(0, 10)}.zip`)}>
                Back up
              </Button>
              <Button onClick={() => fileInput.current?.click()}>Restore…</Button>
              <input
                ref={fileInput}
                type="file"
                accept=".zip"
                hidden
                onChange={async (event) => {
                  const file = event.target.files?.[0]
                  if (!file) return
                  try {
                    await restoreBackup(file)
                    setMessage('Restored.')
                  } catch (error) {
                    setMessage((error as Error).message)
                  }
                }}
              />
            </Row>
            {message && <Notice>{message}</Notice>}
          </Stack>
        </Card>

        <Card title="Install as an app">
          <p className="muted">
            In Chrome or Edge, use the install icon in the address bar. On iPhone or iPad, use Share → “Add to Home Screen”.
            The installed app opens in its own window and works offline, except for videos.
          </p>
        </Card>
      </Stack>
    </Page>
  )
}

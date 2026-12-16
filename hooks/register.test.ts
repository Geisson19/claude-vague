import { expect, test } from 'claude-code/testing'
import type { ThemeSetArgs } from 'claude-code'

test('a session with no app attached yet keeps the theme and shows no status', async ($, on) => {
  const themes: ThemeSetArgs[] = []
  const statuses: unknown[] = []
  on('theme.set', (_, e) => {
    themes.push(e)
    return { value: { isDrawn: false, requestId: 'r', reason: 'no attached client draws themes yet' } }
  })
  on('ui.status', (_, e) => {
    statuses.push(e)
    return { value: undefined }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  expect(themes.length).toBe(1)
  expect(statuses).toEqual([])
})

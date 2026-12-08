import type { ThemeSetArgs } from 'claude-code'
import { expect, test } from 'claude-code/testing'

test('session start sets a look that Desktop paints', async ($, on) => {
  const toasts: string[] = []
  const looks: ThemeSetArgs[] = []
  on('ui.toast', (_, e) => {
    toasts.push(e.text)

    return { value: undefined }
  })
  on('theme.set', (_, e) => {
    looks.push(e)

    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  // A toast here is the line that says Desktop ignores the whole theme.
  expect(toasts).toEqual([])
  expect(looks.length).toBe(1)
  expect(looks[0]?.style?.Text).toEqual({ fontFamily: ['serif'], fontSize: 16, lineHeight: 26 })
  expect(Object.keys(looks[0]?.colors?.inputs ?? {}).sort()).toEqual(['dark', 'light'])
})

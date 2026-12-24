import { expect, mock, test } from 'claude-code/testing'

import { HOURS, hourOf, lookOf } from './looks'

test('each hour of the day has its look', async () => {
  const day = Array.from({ length: 24 }, (_, h) => hourOf(h))
  expect(day.join(' ')).toBe(
    [...Array(6).fill('night'), ...Array(4).fill('morning'), ...Array(7).fill('day'), ...Array(3).fill('evening'), ...Array(4).fill('night')].join(' '),
  )
})

test('the app will paint all four color sets', async () => {
  for (const hour of HOURS) {
    expect(lookOf(hour).problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  }
})

test('all four scenes are drawn on desktop and mobile', async $ => {
  for (const surface of ['desktop', 'mobile'] as const) {
    for (const scene of HOURS) {
      const ui = await $.ui.mount({
        plugin: 'tokyo-side-street', component: 'Backdrop', requestId: 'backdrop', surface,
        props: { scene, plugin: 'tokyo-side-street', glass: false },
      })
      expect(await ui.find({ type: 'Svg' })).toBeDefined()
      await ui.unmount()
    }
  }
})

test('the look follows the clock, and /alley pins it', async ($, on) => {
  const start = new Date(2026, 11, 24, 9, 58).getTime()
  const clock = mock.clock(on, { now: start })
  const sets: string[] = []
  on('theme.set', (_$, e) => {
    sets.push((/"scene":"(\w+)"/.exec(JSON.stringify(e)) ?? [])[1] ?? '?')
    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  on('command.register', () => ({ value: undefined }) as never)
  on('session.start', () => ({ cwd: 'C:/work' }) as never)
  await $.session.start({ source: 'startup', cwd: 'C:/work' } as never)
  expect(sets).toEqual(['morning'])
  await clock.advance(3 * 60_000)
  expect(sets).toEqual(['morning', 'day'])
  await clock.advance(7 * 3_600_000)
  expect(sets).toEqual(['morning', 'day', 'evening'])
  await $.command.run({ command: 'alley', args: 'night' } as never)
  await clock.advance(5 * 60_000)
  expect(sets).toEqual(['morning', 'day', 'evening', 'night'])
  await $.command.run({ command: 'alley', args: 'auto' } as never)
  expect(sets.at(-1)).toBe('evening')
})

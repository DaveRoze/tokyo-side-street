import type { EngineInterface, Register } from 'claude-code'

import { HOURS, hourOf, lookOf } from './looks'
import type { Hour } from './looks'
import { DAY } from './scene-day'
import { EVENING } from './scene-evening'
import { MORNING } from './scene-morning'
import { NIGHT } from './scene-night'

const SCENES: Record<string, string> = { morning: MORNING, day: DAY, evening: EVENING, night: NIGHT }
const isHour = (word: string): word is Hour => (HOURS as readonly string[]).includes(word)

// What is showing, and the hour the person asked to stay on, if any.
let showing: Hour | undefined
let pinned: Hour | undefined

const show = async ($: EngineInterface) => {
  const hour = pinned ?? hourOf(new Date(await $.clock.now()).getHours())
  if (hour === showing) return
  showing = hour

  const { look, style, problems } = lookOf(hour)
  for (const line of problems) if (line.startsWith("Desktop won't paint")) $.ui.log(line)

  try {
    await $.theme.set({ ...look, style })
  } catch (error) {
    // An app build that takes no `style` still gets the scene and colors.
    $.ui.log(String(error))
    await $.theme.set(look)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'alley',
      description: 'Tokyo side street: morning, day, evening or night, or auto to follow the clock',
    })
    showing = undefined
    await show($)
    $.clock.every(60_000, () => void show($))
    return next(e)
  })

  on('command.run', { command: 'alley' }, async ($, e) => {
    const word = e.args.trim().toLowerCase()
    if (word !== 'auto' && !isHour(word)) {
      return { text: 'Try /alley morning, day, evening or night. /alley auto follows the clock again.' }
    }
    pinned = word === 'auto' ? undefined : word
    await show($)
    return {
      text: pinned ? `The alley stays on ${pinned}. /alley auto follows the clock again.` : `Following the clock: it is ${showing} now.`,
    }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    const source = e.props.plugin === 'tokyo-side-street' ? SCENES[e.props.scene] : undefined
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || source === undefined) return next(e)
    const { Svg } = $.ui.resolve(e)
    return (
      <Svg
        source={source}
        alt={`A quiet Tokyo side street, ${e.props.scene}: a noodle shop on the left and a bar on the right, ${e.props.scene === 'day' || e.props.scene === 'evening' ? 'open' : 'metal shutters down'}, and a black cat`}
        isInteractive
      />
    )
  })
}

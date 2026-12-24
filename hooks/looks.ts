import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

export const HOURS = ['morning', 'day', 'evening', 'night'] as const
export type Hour = (typeof HOURS)[number]

/** Which look an hour of the day (0 to 23, local) gets. */
export function hourOf(hour: number): Hour {
  if (hour >= 6 && hour < 10) return 'morning'
  if (hour >= 10 && hour < 17) return 'day'
  if (hour >= 17 && hour < 20) return 'evening'
  return 'night'
}

type Hex = `#${string}`

type Palette = {
  mode: 'light' | 'dark'
  page: Hex
  card: Hex
  panel: Hex
  menu: Hex
  text: Hex
  text2: Hex
  muted: Hex
  accent: Hex
  user: Hex
  userText: Hex
  userBorder: Hex
  replyBorder: Hex
  glass: number
}

const PALETTES: Record<Hour, Palette> = {
  morning: {
    mode: 'light', page: '#f3e4da', card: '#f9eee5', panel: '#fdf6ef', menu: '#fdf6ef',
    text: '#33253a', text2: '#57455c', muted: '#6d5a70', accent: '#b8407c',
    user: '#ffd9d2', userText: '#46202f', userBorder: '#d9778f', replyBorder: '#d9b9a8', glass: 0.74,
  },
  day: {
    mode: 'light', page: '#e4edf5', card: '#eff5fa', panel: '#f9fcfe', menu: '#f9fcfe',
    text: '#1c2838', text2: '#3f4e62', muted: '#556478', accent: '#c02f7c',
    user: '#cfe6fa', userText: '#12304c', userBorder: '#6aa6d8', replyBorder: '#b4cbdf', glass: 0.74,
  },
  evening: {
    mode: 'dark', page: '#1d1222', card: '#25182b', panel: '#2c1d33', menu: '#322139',
    text: '#fff0e2', text2: '#e4cdc8', muted: '#bba2ac', accent: '#ff8a5c',
    user: '#5a2440', userText: '#ffe8dc', userBorder: '#ff9a6a', replyBorder: '#7a4a55', glass: 0.64,
  },
  night: {
    mode: 'dark', page: '#0f0c1f', card: '#15122a', panel: '#1a1634', menu: '#1e1939',
    text: '#f1ebff', text2: '#cdc4e6', muted: '#a79fc6', accent: '#ff5fc4',
    user: '#3d1550', userText: '#ffe6f7', userBorder: '#ff5fc4', replyBorder: '#2a5a72', glass: 0.62,
  },
}

/** A whole look: the app's colors, the scene to draw, and how messages sit on it. */
export function lookOf(hour: Hour): { look: ThemeSetArgs; style: ThemeSetArgs['style']; problems: string[] } {
  const p = PALETTES[hour]
  const anchors = {
    'surface-0': p.page, 'surface-1': p.card, 'surface-2': p.panel, 'surface-3': p.menu,
    'text-primary': p.text, 'text-secondary': p.text2, 'text-muted': p.muted,
  }
  const { theme, problems } = makeColors({
    label: `Tokyo side street, ${hour}`,
    only: p.mode,
    roles: { accent: p.accent, danger: '#ff5a6e', success: '#4fd8a8', warning: '#ffb052', pro: '#a98bff' },
    [p.mode]: { gray: { anchors } },
  })
  return {
    problems,
    look: {
      colors: theme,
      overrideColorScheme: p.mode,
      backdrop: { scene: hour, glass: { blur: 14, tint: p.page, opacity: p.glass } },
    },
    style: {
      UserMessage: {
        color: p.userText, backgroundColor: `${p.user}f5`, borderColor: `${p.userBorder}aa`, borderWidth: 1, radius: 14,
      },
      AssistantMessage: {
        color: p.text, backgroundColor: `${p.page}f0`, borderColor: `${p.replyBorder}aa`, borderWidth: 1,
        radius: 14, paddingX: 16, paddingY: 12,
      },
      ToolUse: { color: p.text2, backgroundColor: `${p.page}ea`, radius: 8, paddingX: 10 },
    },
  }
}

import type { Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'

// Warm paper by day and lamp-lit paper by night.
const { theme, problems } = makeColors({
  label: '종이',
  roles: { accent: '#2f5d8c', danger: '#b3392f', success: '#4e7d3a', warning: '#a86f14', pro: '#6d4f94' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#efe6d3',
        'surface-1': '#f4ecdc',
        'surface-2': '#faf5e9',
        'text-primary': '#2a241d',
        'text-secondary': '#544a3d',
        'text-muted': '#6a5f50',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f1a15',
        'surface-1': '#28221b',
        'surface-2': '#312a22',
        'surface-3': '#3a3229',
        'text-primary': '#f0e7d7',
        'text-secondary': '#cfc4b2',
        'text-muted': '#aca08d',
      },
    },
  },
})

// Color names, not raw colors, so the card follows light and dark.
const STYLE: ThemeStyle = {
  Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 26 },
  Heading: { fontFamily: ['serif'], fontWeight: 'semibold' },
  UserMessage: {
    backgroundColor: 'surface-2',
    color: 'text-primary',
    radius: 6,
    paddingX: 14,
    paddingY: 10,
  },
}

const COLORS: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      await $.theme.set({ ...COLORS, style: STYLE })
    } catch (error) {
      // A build that takes no `style` throws; the colors alone still make the look.
      $.ui.log(String(error))
      await $.theme.set(COLORS)
    }

    return next(e)
  })
}

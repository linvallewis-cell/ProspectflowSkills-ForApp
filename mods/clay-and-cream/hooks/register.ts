import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Warm cream paper and ink by day, a dark warm slate by night,
// with a clay-orange accent and muted olive, sky and ochre roles.
const { theme, problems } = makeColors({
  label: 'Clay and cream',
  roles: { accent: '#d97757', danger: '#b53333', success: '#788c5d', warning: '#c08532', pro: '#6a9bcc' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f0eee6',
        'surface-1': '#f5f4ee',
        'surface-2': '#faf9f5',
        'text-primary': '#141413',
        'text-secondary': '#3d3d3a',
        'text-muted': '#5e5d59',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f1e1d',
        'surface-1': '#262624',
        'surface-2': '#30302e',
        'surface-3': '#363532',
        'text-primary': '#faf9f5',
        'text-secondary': '#d6d4cc',
        'text-muted': '#b0aea5',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}

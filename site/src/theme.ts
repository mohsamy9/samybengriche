import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Cobalt, from the Hallmark deal: cool near-white paper, blue-grey ink and
// hairlines, Familjen Grotesk over IBM Plex Sans, one electric cobalt signal.
// Each token is [light, dark].
export const cobaltTheme = defineTheme({
  name: 'cobalt',
  extends: neutralTheme,
  typography: {
    body: {family: 'IBM Plex Sans', fallbacks: 'system-ui, sans-serif'},
    heading: {family: 'Familjen Grotesk', fallbacks: 'system-ui, sans-serif'},
    code: {family: 'JetBrains Mono', fallbacks: 'ui-monospace, monospace'},
  },
  radius: {base: 6, multiplier: 1},
  tokens: {
    '--color-background-body': ['oklch(98.6% 0.005 250)', 'oklch(17% 0.022 262)'],
    '--color-background-surface': ['oklch(98.6% 0.005 250)', 'oklch(17% 0.022 262)'],
    '--color-background-card': ['oklch(99.4% 0.003 250)', 'oklch(21% 0.024 262)'],
    '--color-background-muted': ['oklch(96.2% 0.008 252)', 'oklch(21% 0.024 262)'],
    '--color-background-popover': ['oklch(99.4% 0.003 250)', 'oklch(23% 0.026 262)'],
    '--color-text-primary': ['oklch(21% 0.028 262)', 'oklch(93% 0.010 250)'],
    '--color-text-secondary': ['oklch(45% 0.02 258)', 'oklch(72% 0.02 256)'],
    '--color-icon-primary': ['oklch(21% 0.028 262)', 'oklch(93% 0.010 250)'],
    '--color-icon-secondary': ['oklch(45% 0.02 258)', 'oklch(72% 0.02 256)'],
    '--color-border': ['oklch(90% 0.009 252)', 'oklch(30% 0.024 262)'],
    '--color-border-control': ['oklch(62% 0.016 256)', 'oklch(48% 0.024 260)'],
    '--color-border-emphasized': ['oklch(83% 0.012 252)', 'oklch(38% 0.026 262)'],
    '--color-accent': ['oklch(52% 0.19 258)', 'oklch(70% 0.14 256)'],
    '--color-accent-muted': ['oklch(95% 0.028 256)', 'oklch(27% 0.06 260)'],
    '--color-text-accent': ['oklch(48% 0.19 258)', 'oklch(78% 0.12 254)'],
    '--color-icon-accent': ['oklch(48% 0.19 258)', 'oklch(78% 0.12 254)'],
    '--color-on-accent': ['oklch(98.6% 0.005 250)', 'oklch(17% 0.022 262)'],
  },
});

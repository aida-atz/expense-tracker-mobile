import { colors } from "./tokens/colors";
import type { SemanticColors } from "./types";
export const darkColors = {
  surface: {
    background: colors.navy[900],
    card: colors.neutral[800],
    elevated: colors.neutral[700],
    subtle: colors.neutral[900],
    inverse: colors.white,
  },

  text: {
    primary: colors.white,
    secondary: colors.neutral[300],
    muted: colors.neutral[400],
    disabled: colors.neutral[500],
    inverse: colors.navy[900],
    link: colors.blue[300],
  },

  brand: {
    primary: colors.navy[900],
    accent: colors.lime[400],
    onAccent: colors.navy[900],
    secondary: colors.lilac[300],
  },

  action: {
    primary: colors.lime[400],
    onPrimary: colors.navy[900],
    secondary: colors.neutral[700],
    onSecondary: colors.white,
    selected: colors.lime[400],
    onSelected: colors.navy[900],
    destructive: colors.red[600],
    onDestructive: colors.white,
    disabled: colors.neutral[700],
    onDisabled: colors.neutral[500],
  },

  border: {
    default: colors.neutral[700],
    strong: colors.neutral[600],
    subtle: colors.neutral[800],
    focus: colors.lime[400],
    error: colors.red[400],
  },

  feedback: {
    success: {
      foreground: colors.green[300],
      background: colors.green[900],
      border: colors.green[700],
    },

    error: {
      foreground: colors.red[300],
      background: colors.red[900],
      border: colors.red[700],
    },

    warning: {
      foreground: colors.amber[300],
      background: colors.amber[900],
      border: colors.amber[700],
    },

    info: {
      foreground: colors.blue[300],
      background: colors.blue[900],
      border: colors.blue[700],
    },
  },

  financial: {
    income: colors.green[300],
    expense: colors.red[300],
    neutral: colors.white,

    incomeBackground: colors.green[900],
    expenseBackground: colors.red[900],
  },

  chart: {
    series1: colors.lime[400],
    series2: colors.lilac[300],
    series3: colors.blue[400],
    series4: colors.amber[400],
    series5: colors.red[400],
    series6: colors.green[400],

    grid: colors.neutral[700],
    axis: colors.neutral[400],
  },
  skeleton: {
    background: colors.neutral[700],
  },
  overlay: {
    backdrop: "rgba(0, 0, 0, 0.75)",
  },
  switch: {
    trackOff: colors.neutral[600],
    thumbOff: colors.neutral[200],
    trackOn: colors.lime[400],
    thumbOn: colors.navy[900],
    trackSuccess: colors.green[300],
    thumbSuccess: colors.navy[900],
    trackDisabled: colors.neutral[800],
    thumbDisabled: colors.neutral[500],
  },
  financialCard: {
    background: colors.forest[900],
    foreground: colors.white,
    accent: colors.mint[300],
    highlight: colors.mint[100],
  },

  category: {
    shopping: {
      background: colors.lavender[900],
      foreground: colors.lavender[300],
    },

    food: {
      background: colors.sand[900],
      foreground: colors.sand[300],
    },
  },
} as const satisfies SemanticColors;

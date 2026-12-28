import { colors } from "./tokens/colors";

export const lightColors = {
  surface: {
    background: colors.navy[50],
    card: colors.white,
    elevated: colors.white,
    subtle: colors.neutral[100],
    inverse: colors.navy[900],
  },
  text: {
    primary: colors.navy[900],
    secondary: colors.neutral[600],
    muted: colors.neutral[500],
    disabled: colors.neutral[400],
    inverse: colors.white,
    link: colors.blue[700],
  },
  brand: {
    primary: colors.lime[400],
    accent: colors.lime[400],
    onAccent: colors.navy[900],
    secondary: colors.lilac[300],
  },
  action: {
    primary: colors.navy[900],
    onPrimary: colors.white,
    secondary: colors.lime[400],
    onSecondary: colors.navy[900],
    selected: colors.forest[900],
    onSelected: colors.white,
    destructive: colors.red[600],
    onDestructive: colors.white,
    disabled: colors.neutral[200],
    onDisabled: colors.neutral[500],
  },
  border: {
    default: colors.neutral[200],
    strong: colors.neutral[300],
    subtle: colors.neutral[100],
    focus: colors.navy[900],
    error: colors.red[600],
  },
  feedback: {
    success: {
      foreground: colors.green[800],
      background: colors.green[50],
      border: colors.green[200],
    },

    error: {
      foreground: colors.red[800],
      background: colors.red[50],
      border: colors.red[200],
    },

    warning: {
      foreground: colors.amber[800],
      background: colors.amber[50],
      border: colors.amber[200],
    },

    info: {
      foreground: colors.blue[800],
      background: colors.blue[50],
      border: colors.blue[200],
    },
  },
  financial: {
    income: colors.green[700],
    expense: colors.red[700],
    neutral: colors.navy[900],
    incomeBackground: colors.green[50],
    expenseBackground: colors.red[50],
  },
  chart: {
    series1: colors.lime[400],
    series2: colors.lilac[400],
    series3: colors.blue[400],
    series4: colors.amber[400],
    series5: colors.red[400],
    series6: colors.green[600],
    grid: colors.neutral[200],
    axis: colors.neutral[500],
  },
  financialCard: {
    background: colors.forest[900],
    foreground: colors.white,
    accent: colors.mint[300],
    highlight: colors.mint[100],
  },

  category: {
    shopping: {
      background: colors.lavender[100],
      foreground: colors.lavender[700],
    },
    food: {
      background: colors.sand[100],
      foreground: colors.sand[700],
    },
  },
  skeleton: {
    background: colors.neutral[200],
  },
  overlay: {
    backdrop: "rgba(15, 23, 42, 0.55)",
  },
  switch: {
    trackOff: colors.neutral[300],
    thumbOff: colors.white,

    trackOn: colors.lime[400],
    thumbOn: colors.navy[900],

    trackSuccess: colors.green[700],
    thumbSuccess: colors.white,

    trackDisabled: colors.neutral[200],
    thumbDisabled: colors.neutral[400],
  },
} as const;

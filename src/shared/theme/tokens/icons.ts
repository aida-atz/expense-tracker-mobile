export const iconSize = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  "2xl": 40,
  "3xl": 48,
} as const;

export const iconStrokeWidth = {
  thin: 1.5,
  regular: 2,
  bold: 2.5,
} as const;

export const icons = {
  size: iconSize,
  strokeWidth: iconStrokeWidth,
} as const;

export type IconSize = keyof typeof iconSize;

export type IconStrokeWidth =
  keyof typeof iconStrokeWidth;
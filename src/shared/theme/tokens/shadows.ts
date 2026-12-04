export const shadows = {
  none: {
    offsetX: 0,
    offsetY: 0,
    blurRadius: 0,
    spreadDistance: 0,
    opacity: 0,
  },

  sm: {
    offsetX: 0,
    offsetY: 1,
    blurRadius: 4,
    spreadDistance: 0,
    opacity: 0.06,
  },

  md: {
    offsetX: 0,
    offsetY: 4,
    blurRadius: 12,
    spreadDistance: 0,
    opacity: 0.08,
  },

  lg: {
    offsetX: 0,
    offsetY: 8,
    blurRadius: 24,
    spreadDistance: 0,
    opacity: 0.12,
  },

  xl: {
    offsetX: 0,
    offsetY: 16,
    blurRadius: 40,
    spreadDistance: 0,
    opacity: 0.16,
  },
} as const;

export type ShadowVariant = keyof typeof shadows;

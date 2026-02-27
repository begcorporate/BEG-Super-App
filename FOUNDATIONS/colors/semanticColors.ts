import { palette } from './palette';

export const semanticColors = {
  background: {
    primary: palette.neutral[0],
    secondary: palette.neutral[50],
    inverse: palette.neutral[900],
  },
  text: {
    primary: palette.neutral[900],
    secondary: palette.neutral[600],
    tertiary: palette.neutral[500],
    inverse: palette.neutral[0],
    link: palette.primary[600],
  },
  border: {
    default: palette.neutral[200],
    strong: palette.neutral[400],
    focus: palette.primary[500],
  },
  surface: {
    card: palette.neutral[0],
    muted: palette.neutral[100],
    primary: palette.primary[50],
  },
  action: {
    primary: palette.primary[600],
    primaryPressed: palette.primary[700],
    disabled: palette.neutral[300],
  },
  status: {
    success: palette.success[500],
    warning: palette.warning[500],
    error: palette.error[500],
    info: palette.info[500],
  },
} as const;

export type SemanticColors = typeof semanticColors;

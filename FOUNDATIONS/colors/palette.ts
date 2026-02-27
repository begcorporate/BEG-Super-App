export const palette = {
  primary: {
    50: '#EEF4FF',
    100: '#D9E6FF',
    200: '#B3CCFF',
    300: '#86ADFF',
    400: '#5F93FF',
    500: '#2E6BFF',
    600: '#1F56D9',
    700: '#1741B3',
    800: '#112F8C',
    900: '#0A1E66',
  },
  neutral: {
    0: '#FFFFFF',
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },
  success: {
    50: '#ECFDF3',
    500: '#12B76A',
    700: '#027A48',
  },
  warning: {
    50: '#FFFAEB',
    500: '#F79009',
    700: '#B54708',
  },
  error: {
    50: '#FEF3F2',
    500: '#F04438',
    700: '#B42318',
  },
  info: {
    50: '#EFF8FF',
    500: '#2E90FA',
    700: '#175CD3',
  },
} as const;

export type Palette = typeof palette;

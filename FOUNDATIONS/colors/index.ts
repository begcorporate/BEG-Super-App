export { palette } from './palette';
export { semanticColors } from './semanticColors';

export const withOpacity = (hex: string, opacity: number): string => {
  const normalized = Math.max(0, Math.min(opacity, 1));
  const alpha = Math.round(normalized * 255)
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();

  return `${hex}${alpha}`;
};

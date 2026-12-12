import type { NumberProp } from './types';

export default function extractOpacity(opacity: NumberProp | void) {
  const normalized = typeof opacity === 'string' ? opacity.trim() : opacity;
  const value =
    typeof normalized === 'string' && normalized.endsWith('%')
      ? +normalized.slice(0, -1) / 100
      : +normalized;
  return isNaN(value) || value > 1 ? 1 : Math.max(value, 0);
}

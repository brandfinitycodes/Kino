import { describe, it, expect } from 'vitest';
import { countWords, enforceWordLimit } from '../utils/wordLimit';

describe('wordLimit utilities', () => {
  it('counts words accurately across spaces and newlines', () => {
    expect(countWords('')).toBe(0);
    expect(countWords('   \n\t  ')).toBe(0);
    expect(countWords('Hello   world\nfrom GrowFox')).toBe(4);
  });

  it('preserves trailing space while strictly under the limit', () => {
    const input = 'one two three ';
    expect(enforceWordLimit(input, 5)).toBe(input);
  });

  it('clamps text cleanly when pasted or exceeding maxWords (100 / 250)', () => {
    const words105 = Array.from({ length: 105 }, (_, i) => `w${i + 1}`).join(' ');
    const clamped100 = enforceWordLimit(words105, 100);
    expect(countWords(clamped100)).toBe(100);
    expect(clamped100.endsWith('w100')).toBe(true);

    const words260 = Array.from({ length: 260 }, (_, i) => `w${i + 1}`).join(' ');
    const clamped250 = enforceWordLimit(words260, 250);
    expect(countWords(clamped250)).toBe(250);
    expect(clamped250.endsWith('w250')).toBe(true);
  });
});

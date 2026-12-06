import { expect, test } from 'vitest';
import { createFpsSampler, nextTier } from '../src/data/fps';

test('drops one step under 45', () => {
  expect(nextTier('high', 40)).toBe('mid');
  expect(nextTier('mid', 40)).toBe('low');
});
test('drops to low under 35', () => {
  expect(nextTier('high', 30)).toBe('low');
  expect(nextTier('mid', 30)).toBe('low');
});
test('never climbs', () => {
  expect(nextTier('low', 60)).toBe('low');
  expect(nextTier('mid', 60)).toBe('mid');
});
test('sampler averages after 3s only', () => {
  const s = createFpsSampler();
  for (let i = 0; i < 100; i++) s.add(1 / 50);
  expect(s.avg()).toBeNull();
  for (let i = 0; i < 60; i++) s.add(1 / 50);
  expect(s.avg()).toBeCloseTo(50, 0);
});

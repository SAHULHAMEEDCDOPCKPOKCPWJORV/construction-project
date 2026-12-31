import { expect, test } from 'vitest';
import { typedDate } from '../src/lib/xls-date';
test('dates can be typed in the usual short ways, day first', () => {
  const d = (s: string) => typedDate(s, '2026-12-31');
  for (const s of ['31-12-2026', '31/12/26', '31.12.26', '31 12 2026', '311226', '31122026', '3112', '31-12', '31', '31 dec', '31dec26', '31-Dec-2026', '31 December 2026', 'today', '2026-12-31']) expect(d(s), s).toBe('2026-12-31');
  expect(d('5-1-27')).toBe('2027-01-05'); expect(d('04-01-2027')).toBe('2027-01-04');
  for (const s of ['', '31-02-2026', '32', '12-31-2026', 'abc', '1-2-3-4', '5 foo', '1-1-1899', '123']) expect(d(s), s).toBe(null);
});

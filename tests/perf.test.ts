import { expect, test, vi } from 'vitest';
process.env.PLT_DEMO = '1';
import { throttle } from '../src/server/limits';
test('rate limit allows the set number, then asks to wait, then opens again', () => {
  for (let i = 0; i < 5; i++) expect(throttle('a', 5, 1000, 0)).toBe(0);
  expect(throttle('a', 5, 1000, 100)).toBe(1); expect(throttle('b', 5, 1000, 100)).toBe(0); expect(throttle('a', 5, 1000, 1000)).toBe(0);
});
test('project numbers are read once, and again only after the project changes', async () => {
  const { store } = await import('../src/server/store'), { savedBundle, summary } = await import('../src/server/projects'), s = store(), all = vi.spyOn(s, 'all'), u = { id: 'plan', email: '', name: 'P', role: 'plan' as const };
  const p: any = { id: 'p1', rev: 1, name: 'T', weekly_off: 'Sunday', weight_method: 'duration', sort_order: 0 }, a: any = { id: 'a1', project_id: 'p1', s_no: 1, activity_name: 'Slab', section: 'S', duration_type: 'working', planned_duration: 10, planned_start: '2026-01-01', planned_end: '2026-01-13', actual_start: '2026-01-01', actual_end: null, progress_percent: 40, completed_qty: 0, quantity: null, weightage: 0 };
  await s.apply([{ t: 'plt_projects', put: [p] }, { t: 'plt_activities', put: [a] }, { t: 'plt_project_values', put: [{ id: 'p1', project_id: 'p1', contract_value: 5 }] }]);
  const one = await summary(u, p), n = all.mock.calls.length; expect(n).toBeGreaterThan(3); expect(await summary(u, p)).toEqual(one); await savedBundle(u, p); expect(all.mock.calls.length).toBe(n);
  await s.apply([{ t: 'plt_activities', put: [{ ...a, progress_percent: 80 }] }]); const p2 = { ...p, rev: 2 }, two = await summary(u, p2); expect(one.overall).toBeCloseTo(40); expect(two.overall).toBeCloseTo(80);
  expect((await savedBundle(u, p2)).values).toBeTruthy(); expect((await savedBundle({ ...u, role: 'site' }, p2)).values).toBeUndefined(); expect((await savedBundle(u, p2)).values).toBeTruthy();
});

import { expect, test } from 'vitest';
import { groupMeetings, meetingView } from '../src/data/meeting';
import { ROLES, type AgentState, type RoleId } from '../src/data/types';

const st = (state: AgentState, task = '') => ({ state, task });
const all = (over: Partial<Record<RoleId, ReturnType<typeof st>>>) =>
  Object.fromEntries(ROLES.map((r) => [r, over[r] ?? st('kerja', 'x')])) as Record<RoleId, ReturnType<typeof st>>;

test('topik sama digabung, beda dipisah, 1 orang bukan rapat', () => {
  const m = groupMeetings({
    rukia: st('rapat', 'Kontrak tekstur'),
    ichigo: st('rapat', 'Kontrak tekstur '),
    byakuya: st('rapat', 'Kontrak tekstur'),
    aizen: st('rapat', 'Rilis'),
    inoue: st('kerja', 'Kontrak tekstur'),
  });
  expect(m).toEqual([{ topic: 'Kontrak tekstur', roles: ['rukia', 'ichigo', 'byakuya'] }]);
  expect(groupMeetings({ rukia: st('rapat', 'A') })).toEqual([]);
  expect(groupMeetings({ rukia: st('rapat', 'A'), ichigo: st('rapat', 'a') })).toEqual([]); // persis, case-sensitive
});

test('maks 6 kursi, rapat terbesar yang dapat ruangan', () => {
  const seven = Object.fromEntries(ROLES.map((r) => [r, st('rapat', 'Rencana rilis')]));
  expect(groupMeetings(seven)[0].roles).toHaveLength(6);
  const two = groupMeetings({ aizen: st('rapat', 'B'), rukia: st('rapat', 'B'), ichigo: st('rapat', 'A'), inoue: st('rapat', 'A'), urahara: st('rapat', 'A') });
  expect(two).toEqual([{ topic: 'A', roles: ['ichigo', 'urahara', 'inoue'] }]);
});

test('rapat tanpa grup dirender sebagai kerja, peserta dapat nomor kursi', () => {
  const v = meetingView(all({ aizen: st('rapat', 'Solo'), rukia: st('rapat', 'Sync'), byakuya: st('rapat', 'Sync') }));
  expect(v.agents.aizen.state).toBe('kerja');
  expect(v.agents.rukia).toMatchObject({ state: 'rapat', seat: 0 });
  expect(v.agents.byakuya).toMatchObject({ state: 'rapat', seat: 1 });
  expect(v.agents.ichigo.seat).toBeUndefined();
  expect(v.meeting?.topic).toBe('Sync');
  const seven = meetingView(all(Object.fromEntries(ROLES.map((r) => [r, st('rapat', 'X')]))));
  expect(seven.agents.byakuya.state).toBe('kerja'); // kursi ke-7 nggak ada
});

// Rapat di VO (spec 2026-12-07-rapat-dan-byakuya). Murni, tanpa DOM/Three.
import { ROLES, type AgentState, type AgentStatus, type Meeting, type RoleId } from './types';

export type { Meeting };

export const MEETING_MAX = 6;

/**
 * Gabung agent berstatus `rapat` per topik yang SAMA PERSIS (cuma spasi di pinggir yang dibuang).
 * Grup < 2 orang dibuang (nggak ada yang rapat sendirian), maks 6 orang (kursi meja rapat);
 * kalau ada beberapa rapat, cuma yang paling besar yang dapat ruang rapat (sisanya dianggap kerja).
 */
export function groupMeetings(agents: Partial<Record<RoleId, Pick<AgentStatus, 'state' | 'task'>>>): Meeting[] {
  const by = new Map<string, RoleId[]>();
  for (const r of ROLES) {
    const a = agents[r];
    if (!a || a.state !== 'rapat') continue;
    const topic = a.task.trim();
    if (!topic) continue;
    by.set(topic, [...(by.get(topic) ?? []), r]);
  }
  const out = [...by.entries()]
    .filter(([, roles]) => roles.length >= 2)
    .map(([topic, roles]) => ({ topic, roles: roles.slice(0, MEETING_MAX) }))
    .sort((a, b) => b.roles.length - a.roles.length || a.topic.localeCompare(b.topic));
  return out.slice(0, 1);
}

/** State yang dirender + kursi rapat. `rapat` tanpa grup (atau kelebihan kursi) → `kerja`. */
export function meetingView<T extends Pick<AgentStatus, 'state' | 'task'>>(
  agents: Record<RoleId, T>,
): { agents: Record<RoleId, T & { readonly seat?: number }>; meeting: Meeting | null } {
  const [meeting = null] = groupMeetings(agents);
  const out = {} as Record<RoleId, T & { seat?: number }>;
  for (const r of ROLES) {
    const a = agents[r];
    const seat = meeting ? meeting.roles.indexOf(r) : -1;
    if (a.state === 'rapat' && seat < 0) out[r] = { ...a, state: 'kerja' as AgentState };
    else out[r] = seat >= 0 ? { ...a, seat } : a;
  }
  return { agents: out, meeting };
}

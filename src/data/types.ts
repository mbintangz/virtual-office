export type RoleId = 'aizen' | 'rukia' | 'ichigo' | 'urahara' | 'ulqiorra' | 'inoue' | 'byakuya';
export type AgentState = 'kerja' | 'review' | 'nunggu' | 'idle' | 'rapat';

export const ROLES: readonly RoleId[] = ['aizen', 'rukia', 'ichigo', 'urahara', 'ulqiorra', 'inoue', 'byakuya'];
export const STATES: readonly AgentState[] = ['kerja', 'review', 'nunggu', 'idle', 'rapat'];

export interface AgentStatus {
  readonly state: AgentState;
  readonly task: string;
  /** ISO time */
  readonly since: string;
}

export interface StatusFile {
  readonly updatedAt: string;
  readonly activePlan?: string;
  readonly agents: Partial<Record<RoleId, AgentStatus>>;
}

export interface JournalItem {
  readonly at: string;
  readonly who: string;
  readonly text: string;
  readonly kind: 'push' | 'pr' | 'ci' | 'status';
}

export type CiState = 'success' | 'failure' | 'pending' | 'unknown';

/** Rapat aktif (agent `rapat` dengan topik sama, ≥ 2 orang). */
export interface Meeting {
  readonly topic: string;
  /** indeks = nomor kursi meja rapat */
  readonly roles: readonly RoleId[];
}

export interface OfficeView {
  /** `seat` = kursi rapat (cuma buat peserta rapat aktif); `rapat` tanpa grup udah diganti `kerja`. */
  readonly agents: Record<RoleId, AgentStatus & { readonly stale: boolean; readonly seat?: number }>;
  readonly meeting: Meeting | null;
  readonly activeCount: number;
  readonly sprintProgress: { readonly done: number; readonly total: number } | null;
  readonly openPrs: number | null;
  readonly ci: CiState;
  readonly journal: readonly JournalItem[];
  readonly banner: string | null;
}

export const ROLE_INFO: Record<RoleId, { name: string; title: string; accent: string }> = {
  aizen: { name: 'Aizen', title: 'Scrum Master', accent: '#6b4fa3' },
  rukia: { name: 'Rukia', title: 'Solution Architect', accent: '#7cc0e8' },
  ichigo: { name: 'Ichigo', title: 'Game Developer', accent: '#e8453c' },
  urahara: { name: 'Urahara', title: 'QA', accent: '#7a8f3a' },
  ulqiorra: { name: 'Ulqiorra', title: 'DevOps', accent: '#1f8f86' },
  inoue: { name: 'Inoue', title: 'Tech Writer', accent: '#f2c230' },
  byakuya: { name: 'Byakuya', title: 'Technical Artist', accent: '#d98aa8' },
};

export type Mode = 'topic' | 'audio';
export type Format = '9:16' | '16:9';
export type Stage =
  | 'research' | 'script' | 'transcript' | 'storyboard'
  | 'assets' | 'render' | 'review' | 'publish';

export const PIPELINES: Record<Mode, readonly Stage[]> = {
  topic: ['research', 'script', 'storyboard', 'assets', 'render', 'review', 'publish'],
  audio: ['transcript', 'storyboard', 'assets', 'render', 'review', 'publish'],
};

/** Stages a person must approve before the project can move on. */
export const GATES: ReadonlySet<Stage> = new Set<Stage>(['script', 'transcript', 'storyboard', 'assets', 'review']);

export const RESOLUTION: Record<Format, { width: number; height: number }> = {
  '9:16': { width: 1080, height: 1920 },
  '16:9': { width: 1920, height: 1080 },
};

export interface Project {
  mode: Mode;
  stage: Stage;
  approved: Stage[];
}

export const createProject = (mode: Mode): Project => ({ mode, stage: PIPELINES[mode][0]!, approved: [] });

export function approve(p: Project): Project {
  if (!GATES.has(p.stage)) throw new Error(`${p.stage} needs no approval`);
  return p.approved.includes(p.stage) ? p : { ...p, approved: [...p.approved, p.stage] };
}

export function advance(p: Project): Project {
  if (GATES.has(p.stage) && !p.approved.includes(p.stage)) throw new Error(`${p.stage} is not approved`);
  const next = PIPELINES[p.mode][PIPELINES[p.mode].indexOf(p.stage) + 1];
  if (!next) throw new Error('already at the final stage');
  return { ...p, stage: next };
}

/** Call after an edit: that stage and everything later must be approved again. */
export function reopen(p: Project, stage: Stage): Project {
  const order = PIPELINES[p.mode];
  const at = order.indexOf(stage);
  if (at < 0 || at > order.indexOf(p.stage)) throw new Error(`cannot reopen ${stage}`);
  return { ...p, stage, approved: p.approved.filter((s) => order.indexOf(s) < at) };
}

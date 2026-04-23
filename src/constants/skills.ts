import { resumeData } from '../data/resume';

export const SKILL_GROUPS = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'tools', label: 'Tools' },
  { key: 'languages', label: 'Languages' },
] as const;

export type SkillGroupKey = keyof typeof resumeData.skills;

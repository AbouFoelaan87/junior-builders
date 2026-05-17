import type { XpLevel } from '../types';

export const XP_LEVELS: XpLevel[] = [
  { name: 'Apprentice Builder', minXp: 0, maxXp: 400 },
  { name: 'Junior Builder', minXp: 401, maxXp: 1400 },
  { name: 'AI Explorer', minXp: 1401, maxXp: 2600 },
  { name: 'Pro Builder', minXp: 2601, maxXp: 4000 },
];

export const CHAPTER_XP: Record<string, number> = {
  '0-1': 100,
  '0-2': 150,
  '0-3': 150,
};

const FALLBACK_LEVEL: XpLevel = { name: 'Pro Builder', minXp: 2601, maxXp: 4000 };

export function getCurrentLevel(totalXp: number): XpLevel {
  return XP_LEVELS.find((l) => totalXp >= l.minXp && totalXp <= l.maxXp) ?? FALLBACK_LEVEL;
}

export interface XpProgress {
  xpInLevel: number;
  xpForLevel: number;
  percent: number;
}

export function computeXpProgress(totalXp: number, level: XpLevel): XpProgress {
  const xpInLevel = totalXp - level.minXp;
  const xpForLevel = level.maxXp - level.minXp;
  const percent = xpForLevel > 0 ? Math.round((xpInLevel / xpForLevel) * 100) : 0;
  return { xpInLevel, xpForLevel, percent };
}

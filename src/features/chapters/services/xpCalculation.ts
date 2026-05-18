import type { XpLevel } from '../types';
import { RANK_NAMES } from '../constants/xp.constants';

export const XP_LEVELS: XpLevel[] = [
  { name: 'Apprentice Builder', minXp: 0, maxXp: 399 },
  { name: 'Junior Builder', minXp: 400, maxXp: 1399 },
  { name: 'AI Explorer', minXp: 1400, maxXp: 2599 },
  { name: 'Pro Builder', minXp: 2600, maxXp: 4000 },
];

export const CHAPTER_XP: Record<string, number> = {
  '0-1': 100,
  '0-2': 150,
  '0-3': 150,
};

const FALLBACK_LEVEL: XpLevel = { name: 'Pro Builder', minXp: 2600, maxXp: 4000 };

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
  const xpForLevel = level.maxXp - level.minXp + 1;
  const percent = xpForLevel > 0 ? Math.round((xpInLevel / xpForLevel) * 100) : 0;
  return { xpInLevel, xpForLevel, percent };
}

export function getLevelIndex(totalXp: number): number {
  const level = getCurrentLevel(totalXp);
  const index = RANK_NAMES.indexOf(level.name as typeof RANK_NAMES[number]);
  return Math.max(0, index);
}

export function detectRankUp(previousXP: number, xpEarned: number): string | null {
  const previousLevel = getCurrentLevel(previousXP);
  const newLevel = getCurrentLevel(previousXP + xpEarned);
  if (newLevel.name === previousLevel.name) return null;
  return newLevel.name;
}

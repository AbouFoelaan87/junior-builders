export const APPRENTICE_BUILDER_MAX_XP = 399;
export const JUNIOR_BUILDER_MIN_XP = 400;
export const JUNIOR_BUILDER_MAX_XP = 1399;
export const AI_EXPLORER_MIN_XP = 1400;
export const AI_EXPLORER_MAX_XP = 2599;
export const PRO_BUILDER_MIN_XP = 2600;
export const PRO_BUILDER_MAX_XP = 4000;

export const RANK_NAMES = [
  'Apprentice Builder',
  'Junior Builder',
  'AI Explorer',
  'Pro Builder',
] as const;

export type RankName = (typeof RANK_NAMES)[number];

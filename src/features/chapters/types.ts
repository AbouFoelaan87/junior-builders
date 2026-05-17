export type ChapterStatus = 'CURRENT' | 'AVAILABLE' | 'COMPLETED';

export interface Chapter {
  id: string;
  title: string;
  description: string;
  emoji: string;
  thumbnailGradient: string;
  timeEstimate: string;
  xpValue: number;
  status: ChapterStatus;
}

export interface XpLevel {
  name: string;
  minXp: number;
  maxXp: number;
}

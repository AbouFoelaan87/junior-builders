export type ChapterStatus = 'CURRENT' | 'AVAILABLE' | 'COMPLETED';

export interface Chapter {
  id: string;
  title: string;
  description: string;
  image: string;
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

// ── Chapter Reader ────────────────────────────────────────────

export interface AnalogyBlock {
  emoji: string;
  title: string;
  body: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
}

export type StepType = 'content' | 'assignment';

export interface ParsedStep {
  type: StepType;
  slideNumber: number;
  title: string;
  bodyLines: string[];
  analogy: AnalogyBlock | null;
  image: { src: string; alt: string } | null;
  checklist: ChecklistItem[];
}

export interface ParsedChapter {
  id: string;
  title: string;
  steps: ParsedStep[];
}

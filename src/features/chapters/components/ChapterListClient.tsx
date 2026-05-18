'use client';

import { useMemo } from 'react';
import { useProgressStore } from '@/lib/progress.store';
import { getCurrentLevel, computeXpProgress } from '@/features/chapters/services/xpCalculation';
import { HeaderBar } from '@/shared/components/HeaderBar';
import { ChapterCard } from './ChapterCard';
import type { Chapter } from '../types';

interface MissionBase {
  id: string;
  title: string;
  description: string;
  image: string;
  thumbnailGradient: string;
  timeEstimate: string;
  xpValue: number;
}

interface ChapterListClientProps {
  missions: MissionBase[];
}

export function ChapterListClient({ missions }: ChapterListClientProps) {
  const { currentXP, completedChapterIds } = useProgressStore();

  const level = getCurrentLevel(currentXP);
  const { xpInLevel, xpForLevel, percent } = computeXpProgress(currentXP, level);

  const chapters = useMemo<Chapter[]>(() => {
    const firstAvailableIndex = missions.findIndex(
      (m) => !completedChapterIds.includes(m.id)
    );
    return missions.map((m, index) => {
      if (completedChapterIds.includes(m.id)) return { ...m, status: 'COMPLETED' };
      if (index === firstAvailableIndex) return { ...m, status: 'CURRENT' };
      return { ...m, status: 'AVAILABLE' };
    });
  }, [missions, completedChapterIds]);

  return (
    <>
      <HeaderBar
        currentLevelName={level.name}
        xpInLevel={xpInLevel}
        xpForLevel={xpForLevel}
        xpPercent={percent}
      />
      <main className="py-10 md:py-16">
        <div className="max-w-4xl mx-auto px-8 flex flex-col items-center">
          <div className="mb-10 md:mb-14 text-center">
            <h1
              className="font-headline font-black text-[36px] md:text-[48px] leading-[1.1] uppercase italic tracking-[-0.02em] text-[#ffcc00] drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]"
              style={{ fontWeight: 900, fontStyle: 'italic' }}
            >
              Your Builder&apos;s Kit
            </h1>
            <p className="font-body text-body-md text-on-surface mt-3">
              Master your tools, open the terminal, and have your first conversation with AI.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 w-full items-stretch">
            {chapters.map((chapter, index) => (
              <ChapterCard key={chapter.id} chapter={chapter} missionNumber={index + 1} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

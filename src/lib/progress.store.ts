'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CHAPTER_XP, getCurrentLevel } from '@/features/chapters/services/xpCalculation';

interface ProgressState {
  currentXP: number;
  currentLevel: number;
  completedChapterIds: string[];
  addXP: (amount: number) => void;
  completeChapter: (id: string) => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      currentXP: 0,
      currentLevel: 0,
      completedChapterIds: [],

      addXP: (amount) =>
        set((state) => {
          const newXP = state.currentXP + amount;
          const level = getCurrentLevel(newXP);
          const levelIndex = ['Apprentice Builder', 'Junior Builder', 'AI Explorer', 'Pro Builder'].indexOf(level.name);
          return { currentXP: newXP, currentLevel: Math.max(0, levelIndex) };
        }),

      completeChapter: (id) =>
        set((state) => {
          if (state.completedChapterIds.includes(id)) return state;
          return { completedChapterIds: [...state.completedChapterIds, id] };
        }),
    }),
    { name: 'jb-progress' }
  )
);

export { CHAPTER_XP };

'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CHAPTER_XP, getLevelIndex } from '@/features/chapters/services/xpCalculation';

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
          return { currentXP: newXP, currentLevel: getLevelIndex(newXP) };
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

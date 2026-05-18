'use client';

import { useState } from 'react';
import type { ParsedChapter, ParsedStep, ChecklistItem } from '../types';
import { useProgressStore } from '@/lib/progress.store';
import { CHAPTER_XP, detectRankUp, getCurrentLevel } from '@/features/chapters/services/xpCalculation';

export interface RankUpResult {
  newRank: string;
  previousRank: string;
  previousXP: number;
}

export interface ChapterReaderState {
  currentStepIndex: number;
  currentStep: ParsedStep;
  totalSteps: number;
  progressPercent: number;
  canGoBack: boolean;
  isLastStep: boolean;
  checkedItems: Set<string>;
  allItemsChecked: boolean;
  isComplete: boolean;
  xpEarned: number;
  rankUpResult: RankUpResult | null;
  goNext: () => void;
  goBack: () => void;
  toggleChecklistItem: (id: string) => void;
  completeChapter: () => void;
}

function buildToggledSet(
  checklist: ChecklistItem[],
  prev: Set<string>,
  id: string,
): Set<string> {
  const index = checklist.findIndex(item => item.id === id);
  if (index === -1) return prev;

  const allPreviousChecked = checklist.slice(0, index).every(item => prev.has(item.id));
  if (!allPreviousChecked) return prev;

  const next = new Set(prev);
  if (next.has(id)) {
    checklist.slice(index).forEach(item => next.delete(item.id));
  } else {
    next.add(id);
  }
  return next;
}

export function useChapterReader(chapter: ParsedChapter): ChapterReaderState {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [isComplete, setIsComplete] = useState(false);
  const [rankUpResult, setRankUpResult] = useState<RankUpResult | null>(null);

  const { addXP, completeChapter: markComplete, completedChapterIds } = useProgressStore();
  const xpEarned = CHAPTER_XP[chapter.id] ?? 0;

  const totalSteps = chapter.steps.length;
  const currentStep = chapter.steps[currentStepIndex] ?? chapter.steps[0];
  const progressPercent = totalSteps > 0 ? Math.round(((currentStepIndex + 1) / totalSteps) * 100) : 0;
  const canGoBack = currentStepIndex > 0;
  const isLastStep = currentStepIndex === totalSteps - 1;
  const allItemsChecked =
    currentStep.checklist.length > 0 &&
    currentStep.checklist.every(item => checkedItems.has(item.id));

  function goNext() {
    if (!isLastStep) setCurrentStepIndex(prev => prev + 1);
  }

  function goBack() {
    if (canGoBack) setCurrentStepIndex(prev => prev - 1);
  }

  function toggleChecklistItem(id: string) {
    setCheckedItems(prev => buildToggledSet(currentStep.checklist, prev, id));
  }

  function completeChapter() {
    if (!completedChapterIds.includes(chapter.id)) {
      const previousXP = useProgressStore.getState().currentXP;
      const previousRank = getCurrentLevel(previousXP).name;
      addXP(xpEarned);
      markComplete(chapter.id);
      const newRank = detectRankUp(previousXP, xpEarned);
      if (newRank) setRankUpResult({ newRank, previousRank, previousXP });
    }
    setIsComplete(true);
  }

  return {
    currentStepIndex,
    currentStep,
    totalSteps,
    progressPercent,
    canGoBack,
    isLastStep,
    checkedItems,
    allItemsChecked,
    isComplete,
    xpEarned,
    rankUpResult,
    goNext,
    goBack,
    toggleChecklistItem,
    completeChapter,
  };
}

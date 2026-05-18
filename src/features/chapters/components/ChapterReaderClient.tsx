'use client';

import { useRouter } from 'next/navigation';
import type { ParsedChapter } from '../types';
import { useChapterReader } from '../hooks/useChapterReader';
import { ProgressBar } from './ProgressBar';
import { StepCounter } from './StepCounter';
import { StepContent } from './StepContent';
import { AssignmentSlide } from './AssignmentSlide';
import { CongratsScreen } from './CongratsScreen';
import { RankUpScreen } from './RankUpScreen';

interface ReaderHeaderProps {
  progressPercent: number;
  currentStepIndex: number;
  totalSteps: number;
  onClose: () => void;
}

function ReaderHeader({ progressPercent, currentStepIndex, totalSteps, onClose }: ReaderHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-surface-container-high border-b-4 border-surface-container-highest shadow-[0_4px_0_0_rgba(0,0,0,0.3)]">
      <ProgressBar progressPercent={progressPercent} />
      <div className="h-[72px] flex items-center justify-between gap-4 px-5 md:px-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Exit chapter and return to chapter list"
          className="w-11 h-11 rounded-full bg-surface-variant border-b-4 border-surface-container-low flex items-center justify-center hover:scale-105 active:scale-95 active:border-b-0 active:translate-y-1 transition-all duration-100 flex-shrink-0"
        >
          <span className="material-symbols-outlined text-on-surface" style={{ fontSize: '20px' }}>close</span>
        </button>

        <span className="font-headline font-black text-headline-md uppercase italic tracking-[-0.02em] text-primary-fixed-dim drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
          JUNIOR BUILDERS
        </span>

        <StepCounter currentStep={currentStepIndex + 1} totalSteps={totalSteps} />
      </div>
    </header>
  );
}

interface ReaderFooterProps {
  isAssignment: boolean;
  canGoBack: boolean;
  allItemsChecked: boolean;
  onBack: () => void;
  onNext: () => void;
  onComplete: () => void;
}

function ReaderFooter({ isAssignment, canGoBack, allItemsChecked, onBack, onNext, onComplete }: ReaderFooterProps) {
  return (
    <footer className="sticky bottom-0 z-50 bg-surface-container border-t-4 border-surface-container-highest shadow-[0_-8px_20px_rgba(0,0,0,0.6)]">
      <div className="max-w-3xl mx-auto px-5 md:px-8 py-6 flex gap-4">
        {canGoBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go to previous step"
            className="flex items-center gap-2 rounded-[16px] px-8 py-4 font-headline font-extrabold text-[20px] uppercase text-on-surface bg-surface-variant border-b-8 border-surface-container-low hover:bg-surface-bright active:border-b-0 active:translate-y-2 transition-all duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            ← BACK
          </button>
        )}
        {isAssignment ? (
          <button
            type="button"
            disabled={!allItemsChecked}
            onClick={onComplete}
            aria-label="Complete chapter"
            className="flex-1 flex items-center justify-center gap-2 rounded-[16px] px-8 py-4 font-headline font-extrabold text-[20px] uppercase transition-all duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            style={allItemsChecked
              ? { backgroundColor: '#ffedc3', color: '#3d2f00', borderBottom: '8px solid #584400', boxShadow: '0 4px 20px rgba(255,204,0,0.4)', cursor: 'pointer' }
              : { backgroundColor: '#2f2f62', color: '#d2c5ab', borderBottom: '8px solid #151448', cursor: 'not-allowed', opacity: 0.6 }}
          >
            CHAPTER COMPLETE
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            aria-label="Go to next step"
            className="flex-1 flex items-center justify-center gap-2 rounded-[16px] px-8 py-4 font-headline font-extrabold text-[20px] uppercase text-on-primary bg-primary border-b-8 border-on-primary-fixed-variant shadow-[0_4px_20px_rgba(255,204,0,0.4)] hover:bg-primary-fixed active:border-b-0 active:translate-y-2 transition-all duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            NEXT →
          </button>
        )}
      </div>
    </footer>
  );
}

interface ChapterReaderClientProps {
  chapter: ParsedChapter;
}

export function ChapterReaderClient({ chapter }: ChapterReaderClientProps) {
  const router = useRouter();
  const {
    currentStepIndex, currentStep, totalSteps, progressPercent,
    canGoBack, isLastStep, checkedItems, allItemsChecked,
    isComplete, xpEarned, rankUpResult,
    goNext, goBack, toggleChecklistItem, completeChapter,
  } = useChapterReader(chapter);

  if (isComplete) {
    if (rankUpResult) {
      return (
        <RankUpScreen
          newRank={rankUpResult.newRank}
          previousRank={rankUpResult.previousRank}
          xpEarned={xpEarned}
          previousXP={rankUpResult.previousXP}
          onContinue={() => router.push('/')}
        />
      );
    }
    return <CongratsScreen xpEarned={xpEarned} />;
  }

  const levelNumber = chapter.id.split('-')[0] ?? '0';
  const isAssignmentStep = currentStep.type === 'assignment';
  const assignmentNumber = isAssignmentStep ? currentStep.slideNumber : 1;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <ReaderHeader
        progressPercent={progressPercent}
        currentStepIndex={currentStepIndex}
        totalSteps={totalSteps}
        onClose={() => router.push('/')}
      />

      <main className="flex-1 py-8 px-5 md:px-8">
        <div className="max-w-3xl mx-auto">
          {isAssignmentStep ? (
            <AssignmentSlide
              step={currentStep}
              assignmentNumber={assignmentNumber}
              checkedItems={checkedItems}
              allItemsChecked={allItemsChecked}
              onToggle={toggleChecklistItem}
              onComplete={completeChapter}
            />
          ) : (
            <StepContent step={currentStep} levelNumber={levelNumber} />
          )}
        </div>
      </main>

      <ReaderFooter
        isAssignment={isAssignmentStep}
        canGoBack={canGoBack}
        allItemsChecked={allItemsChecked}
        onBack={goBack}
        onNext={isLastStep ? completeChapter : goNext}
        onComplete={completeChapter}
      />
    </div>
  );
}

'use client';

import { useRouter } from 'next/navigation';
import { useProgressStore } from '@/lib/progress.store';
import { getCurrentLevel, computeXpProgress } from '@/features/chapters/services/xpCalculation';
import { ProgressBar } from './ProgressBar';

interface CongratsScreenProps {
  chapterTitle: string;
  xpEarned: number;
}

export function CongratsScreen({ chapterTitle, xpEarned }: CongratsScreenProps) {
  const router = useRouter();
  const { currentXP, currentLevel: currentLevelIndex } = useProgressStore();

  const level = getCurrentLevel(currentXP);
  const { xpInLevel, xpForLevel, percent } = computeXpProgress(currentXP, level);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-[#242457] border-b-4 border-[#2f2f62] shadow-[0_4px_0_0_rgba(0,0,0,0.3)]">
        <ProgressBar progressPercent={percent} />
        <div className="h-[72px] flex items-center justify-center px-8">
          <span className="font-headline font-black text-headline-md uppercase italic tracking-[-0.02em] text-[#ffcc00] drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
            JUNIOR BUILDERS
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-8 py-16 text-center">
        <div className="max-w-xl w-full flex flex-col items-center gap-8">
          <p className="text-[64px] leading-none select-none">🏆</p>

          <h1 className="font-headline font-black text-[48px] md:text-[64px] uppercase italic leading-[1.05] tracking-[-0.02em] text-[#ffcc00] drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
            MISSION COMPLETE!
          </h1>

          <div className="flex flex-col items-center gap-1">
            <span className="font-headline font-black text-[72px] leading-none text-[#ffcc00] drop-shadow-[0_4px_8px_rgba(255,204,0,0.5)]">
              +{xpEarned}
            </span>
            <span className="font-headline font-extrabold text-[18px] uppercase tracking-[0.08em] text-[#ffedc3]">XP EARNED</span>
          </div>

          <p className="font-body text-[18px] text-on-surface-variant leading-[1.6]">
            You&apos;ve levelled up your builder skills.
          </p>

          <div
            className="w-full flex items-center gap-4 bg-[#19194c] border-2 border-[#2f2f62] rounded-[16px] px-6 py-4"
            style={{ borderBottom: '4px solid #151448' }}
          >
            <div className="text-left flex-1">
              <p className="font-body text-[11px] uppercase tracking-[0.08em] text-on-surface-variant mb-0.5">CURRENT RANK</p>
              <p className="font-headline font-extrabold text-[16px] uppercase text-[#ffcc00]">{level.name}</p>
            </div>
            <div className="flex-1">
              <div className="h-2 bg-[#2f2f62] rounded-full overflow-hidden mb-1">
                <div
                  className="h-full bg-gradient-to-r from-[#bdf4ff] to-[#ffedc3] rounded-full shadow-[0_0_10px_rgba(255,237,195,0.8)] transition-all duration-500"
                  style={{ width: `${percent || 2}%` }}
                />
              </div>
              <p className="font-body text-[11px] text-on-surface-variant text-right">
                {xpInLevel} / {xpForLevel} XP
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => router.push('/')}
            className="w-full flex items-center justify-center rounded-[16px] px-8 py-5 font-headline font-extrabold text-[20px] uppercase text-[#3d2f00] bg-[#ffedc3] hover:bg-[#ffe08b] transition-all duration-100 active:translate-y-2 active:border-b-0"
            style={{ borderBottom: '8px solid #584400', boxShadow: '0 4px 20px rgba(255,204,0,0.4)' }}
          >
            BACK TO MISSIONS →
          </button>
        </div>
      </main>
    </div>
  );
}

'use client';

import { useState, useEffect, useRef } from 'react';
import { getCurrentLevel, computeXpProgress } from '@/features/chapters/services/xpCalculation';

const BEAT_2_DELAY_MS = 600;
const BEAT_3_DELAY_MS = 1600;
const BUTTON_DELAY_MS = 2000;

const RANK_ENCOURAGEMENT: Record<string, string> = {
  'Junior Builder': "You've mastered the basics. Real builders keep going.",
  'AI Explorer': "You're thinking like a developer now. AI is your superpower.",
  'Pro Builder': "You're in elite territory. Most people never make it this far.",
};

interface RankUpProgressBarProps {
  startPercent: number;
  showFilledBar: boolean;
  previousRank: string;
}

function RankUpProgressBar({ startPercent, showFilledBar, previousRank }: RankUpProgressBarProps) {
  const fillPercent = showFilledBar ? 100 : startPercent;

  return (
    <div
      className="w-full bg-[#19194c] border-2 border-[#2f2f62] rounded-[16px] px-6 py-4"
      style={{ borderBottom: '4px solid #151448' }}
    >
      <p className="font-headline font-extrabold text-[12px] uppercase tracking-[0.08em] text-[#ffcc00] mb-2">
        {previousRank}
      </p>
      <div className="h-2 bg-[#2f2f62] rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#bdf4ff] to-[#ffedc3] rounded-full"
          style={{
            width: `${fillPercent || 2}%`,
            transition: showFilledBar ? 'width 800ms ease-in-out' : 'none',
            boxShadow: showFilledBar
              ? '0 0 16px rgba(255,237,195,0.9)'
              : '0 0 10px rgba(255,237,195,0.8)',
          }}
        />
      </div>
    </div>
  );
}

interface RankUpScreenProps {
  newRank: string;
  previousRank: string;
  xpEarned: number;
  previousXP: number;
  onContinue: () => void;
}

export function RankUpScreen({ newRank, previousRank, xpEarned, previousXP, onContinue }: RankUpScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [showFilledBar, setShowFilledBar] = useState(false);
  const [showNewRank, setShowNewRank] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    headingRef.current?.focus();
    const t1 = setTimeout(() => setShowFilledBar(true), BEAT_2_DELAY_MS);
    const t2 = setTimeout(() => setShowNewRank(true), BEAT_3_DELAY_MS);
    const t3 = setTimeout(() => setShowButton(true), BUTTON_DELAY_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const previousLevel = getCurrentLevel(previousXP);
  const { percent: startPercent } = computeXpProgress(previousXP, previousLevel);
  const encouragement = RANK_ENCOURAGEMENT[newRank] ?? '';

  return (
    <div className="flex flex-col min-h-screen bg-background items-center justify-center px-8 py-16 text-center">
      <div className="max-w-lg w-full flex flex-col items-center gap-8">

        <p className="text-[80px] leading-none select-none" role="img" aria-label="rank up">🎖️</p>

        <div className="flex flex-col items-center gap-2">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-headline font-black text-[48px] md:text-[64px] uppercase italic leading-[1.05] tracking-[-0.02em] text-[#ffcc00] drop-shadow-[0_4px_8px_rgba(255,204,0,0.5)] focus:outline-none"
          >
            RANK UP!
          </h1>
          <p className="font-headline font-extrabold text-[18px] uppercase tracking-[0.04em] text-[#ffedc3]">
            +{xpEarned} XP — enough to reach a new rank
          </p>
        </div>

        {!showNewRank && (
          <RankUpProgressBar
            startPercent={startPercent}
            showFilledBar={showFilledBar}
            previousRank={previousRank}
          />
        )}

        <div
          className="flex flex-col items-center gap-2"
          style={{
            opacity: showNewRank ? 1 : 0,
            transform: showNewRank ? 'translateY(0)' : 'translateY(-8px)',
            transition: 'opacity 200ms ease, transform 200ms ease',
          }}
        >
          <span className="font-headline font-bold text-[14px] uppercase tracking-[0.12em] text-[#ffedc3]">
            YOU&apos;RE NOW A
          </span>
          <p
            className="font-headline font-black uppercase italic leading-[1.05] tracking-[-0.02em] drop-shadow-[0_4px_8px_rgba(255,204,0,0.5)]"
            style={{
              fontSize: '48px',
              color: '#ffcc00',
              opacity: showNewRank ? 1 : 0,
              transform: showNewRank ? 'scale(1)' : 'scale(0.85)',
              transition: 'opacity 350ms cubic-bezier(0.34, 1.56, 0.64, 1), transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            {newRank}
          </p>
        </div>

        <p
          className="font-body text-[18px] text-on-surface-variant leading-[1.6] max-w-sm"
          style={{
            opacity: showNewRank ? 1 : 0,
            transition: 'opacity 350ms ease 150ms',
          }}
        >
          {encouragement}
        </p>

        <button
          type="button"
          onClick={onContinue}
          disabled={!showButton}
          className="w-full flex items-center justify-center rounded-[16px] px-8 py-5 font-headline font-extrabold text-[20px] uppercase text-[#3d2f00] bg-[#ffedc3] hover:bg-[#ffe08b] active:translate-y-2 active:border-b-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          style={{
            borderBottom: '8px solid #584400',
            boxShadow: '0 4px 20px rgba(255,204,0,0.4)',
            opacity: showButton ? 1 : 0,
            transition: 'opacity 300ms ease',
            cursor: showButton ? 'pointer' : 'default',
          }}
        >
          BACK TO MISSIONS →
        </button>

      </div>
    </div>
  );
}

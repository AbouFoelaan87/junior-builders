'use client';

import { useState, useRef, useEffect } from 'react';

interface HeaderBarProps {
  currentLevelName: string;
  xpInLevel: number;
  xpForLevel: number;
  xpPercent: number;
}

const LEVELS = [
  { id: 'part-0', number: 0, title: "Your Builder's Kit" },
  { id: 'part-1', number: 1, title: 'How Software Works' },
  { id: 'part-2', number: 2, title: 'How AI Works' },
  { id: 'part-3', number: 3, title: 'Building with AI' },
];

const ACTIVE_PART_ID = 'part-0';

function LevelsNav() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0 hidden md:block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 font-headline font-extrabold text-[14px] uppercase tracking-[0.04em] text-on-surface hover:text-[#ffcc00] transition-colors duration-100"
      >
        <span>🗺️</span>
        <span>LEVELS</span>
        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
          {open ? 'expand_less' : 'expand_more'}
        </span>
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 bg-[#19194c] border-2 border-[#2f2f62] rounded-[16px] overflow-hidden z-50 min-w-[220px] shadow-[0_8px_0_0_#151448]">
          {LEVELS.map((level) => {
            const isActive = level.id === ACTIVE_PART_ID;
            return (
              <div key={level.id} className="px-4 py-3 hover:bg-[#242457] cursor-pointer">
                <p className={`font-headline font-bold text-[10px] uppercase tracking-[0.1em] mb-0.5 ${isActive ? 'text-[#ffcc00]' : 'text-on-surface-variant'}`}>
                  Level {level.number}
                </p>
                <p className={`font-headline font-extrabold text-[13px] uppercase leading-tight ${isActive ? 'text-[#ffcc00]' : 'text-on-surface'}`}>
                  {level.title}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function XpPill({ xpInLevel, xpForLevel, xpPercent }: { xpInLevel: number; xpForLevel: number; xpPercent: number }) {
  return (
    <div
      className="hidden lg:flex flex-1 min-w-[200px] max-w-[600px] items-center gap-3 bg-[#19194c] border-2 border-[#2f2f62] rounded-full px-4 py-2"
      style={{ borderBottom: '4px solid #151448' }}
    >
      <div className="flex-1 h-2 bg-[#2f2f62] rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#bdf4ff] to-[#ffedc3] rounded-full shadow-[0_0_10px_rgba(255,237,195,0.8)] transition-all duration-500"
          style={{ width: `${xpPercent || 2}%` }}
        />
      </div>
      <span className="font-body text-[12px] text-on-surface-variant whitespace-nowrap shrink-0">
        {xpInLevel} / {xpForLevel} XP
      </span>
    </div>
  );
}

function RankPill({ currentLevelName }: { currentLevelName: string }) {
  return (
    <div
      className="hidden lg:flex items-center gap-2 bg-[#19194c] border-2 border-[#2f2f62] rounded-full pl-3 pr-4 py-2 shrink-0"
      style={{ borderBottom: '4px solid #151448' }}
    >
      <span style={{ fontSize: '18px' }}>🏅</span>
      <div>
        <p className="font-body text-[10px] uppercase tracking-[0.08em] text-on-surface-variant leading-none mb-0.5">
          CURRENT RANK
        </p>
        <p className="font-headline font-extrabold text-[12px] uppercase text-[#ffcc00] leading-none">
          {currentLevelName}
        </p>
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <button
      type="button"
      className="w-10 h-10 rounded-full bg-[#06043b] border-2 border-[#ffcc00] flex items-center justify-center hover:scale-105 transition-all duration-100 shrink-0"
    >
      <span className="font-headline font-extrabold text-[13px] text-[#ffcc00] leading-none" style={{ fontWeight: 800 }}>
        JB
      </span>
    </button>
  );
}

export function HeaderBar({ currentLevelName, xpInLevel, xpForLevel, xpPercent }: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#242457] border-b-4 border-[#2f2f62] shadow-[0_4px_0_0_rgba(0,0,0,0.3)]">
      <div className="h-2 w-full bg-[#2f2f62] overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#bdf4ff] to-[#ffedc3] shadow-[0_0_10px_rgba(255,237,195,0.8)] transition-all duration-500"
          style={{ width: `${xpPercent}%` }}
        />
      </div>

      <div className="h-[72px] flex items-center justify-between gap-8 px-5 md:px-8">
        <span className="font-headline font-black text-headline-md uppercase italic tracking-[-0.02em] text-[#ffcc00] drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] shrink-0">
          JUNIOR BUILDERS
        </span>

        <LevelsNav />

        <XpPill xpInLevel={xpInLevel} xpForLevel={xpForLevel} xpPercent={xpPercent} />

        <div className="flex items-center gap-3 shrink-0">
          <RankPill currentLevelName={currentLevelName} />
          <Avatar />
        </div>
      </div>
    </header>
  );
}

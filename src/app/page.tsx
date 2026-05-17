import { HeaderBar } from '@/shared/components/HeaderBar';
import { ChapterCard } from '@/features/chapters/components/ChapterCard';
import { getCurrentLevel, computeXpProgress } from '@/features/chapters/services/xpCalculation';
import type { Chapter } from '@/features/chapters/types';

const CURRENT_XP = 0;

const MISSIONS: Chapter[] = [
  {
    id: '0-1',
    title: 'The Secret Door in Your Computer',
    description: 'Open the terminal and learn the 5 commands every real developer uses.',
    emoji: '💻',
    thumbnailGradient: 'linear-gradient(135deg, #1a1a4d, #2d0050)',
    timeEstimate: '15 mins',
    xpValue: 100,
    status: 'CURRENT',
  },
  {
    id: '0-2',
    title: 'Setting Up Your Workshop',
    description: 'Install your builder tools and set up your coding workspace.',
    emoji: '🔧',
    thumbnailGradient: 'linear-gradient(135deg, #0d2137, #003a5c)',
    timeEstimate: '20 mins',
    xpValue: 150,
    status: 'AVAILABLE',
  },
  {
    id: '0-3',
    title: 'Your First AI Conversation',
    description: 'Have your first conversation with AI and learn how it thinks.',
    emoji: '🤖',
    thumbnailGradient: 'linear-gradient(135deg, #0d3720, #005c3a)',
    timeEstimate: '20 mins',
    xpValue: 150,
    status: 'AVAILABLE',
  },
];

export default function ChapterListPage() {
  const currentLevel = getCurrentLevel(CURRENT_XP);
  const { xpInLevel, xpForLevel, percent } = computeXpProgress(CURRENT_XP, currentLevel);

  return (
    <div className="min-h-screen bg-background">
      <HeaderBar
        currentLevelName={currentLevel.name}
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
              Your Builder's Kit
            </h1>
            <p className="font-body text-body-md text-on-surface mt-3">
              Master your tools, open the terminal, and have your first conversation with AI.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 w-full items-stretch">
            {MISSIONS.map((mission, index) => (
              <ChapterCard
                key={mission.id}
                chapter={mission}
                missionNumber={index + 1}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

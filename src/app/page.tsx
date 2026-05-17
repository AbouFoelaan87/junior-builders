import { ChapterListClient } from '@/features/chapters/components/ChapterListClient';

const MISSIONS = [
  {
    id: '0-1',
    title: 'The Secret Door in Your Computer',
    description: 'Open the terminal and learn the 5 commands every real developer uses.',
    image: '/images/missions/0-1.png',
    thumbnailGradient: 'linear-gradient(135deg, #1a1a4d, #2d0050)',
    timeEstimate: '15 mins',
    xpValue: 100,
  },
  {
    id: '0-2',
    title: 'Setting Up Your Workshop',
    description: 'Install your builder tools and set up your coding workspace.',
    image: '/images/missions/0-2.png',
    thumbnailGradient: 'linear-gradient(135deg, #0d2137, #003a5c)',
    timeEstimate: '20 mins',
    xpValue: 150,
  },
  {
    id: '0-3',
    title: 'Your First AI Conversation',
    description: 'Have your first conversation with AI and learn how it thinks.',
    image: '/images/missions/0-3.png',
    thumbnailGradient: 'linear-gradient(135deg, #0d3720, #005c3a)',
    timeEstimate: '20 mins',
    xpValue: 150,
  },
];

export default function ChapterListPage() {
  return (
    <div className="min-h-screen bg-background">
      <ChapterListClient missions={MISSIONS} />
    </div>
  );
}

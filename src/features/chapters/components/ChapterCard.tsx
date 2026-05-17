import Image from 'next/image';
import Link from 'next/link';
import type { Chapter, ChapterStatus } from '../types';

type ActionButtonType = 'play-gold' | 'play-cyan' | 'review-green';

interface StatusConfig {
  showBadge: boolean;
  badgeLabel: string;
  badgeBg: string;
  badgeText: string;
  badgeBorderColor: string;
  cardBorderColor: string;
  cardBoxShadow: string;
  hasImageOverlay: boolean;
  imageOverlayColor: string;
  actionType: ActionButtonType;
}

function getStatusConfig(status: ChapterStatus): StatusConfig {
  switch (status) {
    case 'CURRENT':
      return {
        showBadge: true,
        badgeLabel: 'CURRENT',
        badgeBg: '#ffcc00',
        badgeText: '#3d2f00',
        badgeBorderColor: '#584400',
        cardBorderColor: '#ffcc00',
        cardBoxShadow: '0 8px 0 0 #151448, 0 0 20px rgba(255,204,0,0.3)',
        hasImageOverlay: false,
        imageOverlayColor: 'transparent',
        actionType: 'play-gold',
      };
    case 'AVAILABLE':
      return {
        showBadge: false,
        badgeLabel: '',
        badgeBg: 'transparent',
        badgeText: 'transparent',
        badgeBorderColor: 'transparent',
        cardBorderColor: '#00e3fd',
        cardBoxShadow: '0 8px 0 0 #151448, 0 0 15px rgba(0,227,253,0.2)',
        hasImageOverlay: false,
        imageOverlayColor: 'transparent',
        actionType: 'play-cyan',
      };
    case 'COMPLETED':
      return {
        showBadge: true,
        badgeLabel: '✓ COMPLETE',
        badgeBg: '#00ff88',
        badgeText: '#003320',
        badgeBorderColor: '#00cc6a',
        cardBorderColor: '#00ff88',
        cardBoxShadow: '0 8px 0 0 #151448, 0 0 15px rgba(0,255,136,0.2)',
        hasImageOverlay: true,
        imageOverlayColor: 'rgba(0,255,136,0.1)',
        actionType: 'review-green',
      };
    default: {
      const _exhaustiveCheck: never = status;
      return _exhaustiveCheck;
    }
  }
}

interface CardThumbnailProps {
  image: string;
  imageAlt: string;
  gradient: string;
  showBadge: boolean;
  badgeLabel: string;
  badgeBg: string;
  badgeText: string;
  badgeBorderColor: string;
  hasImageOverlay: boolean;
  imageOverlayColor: string;
}

function CardThumbnail({ image, imageAlt, gradient, showBadge, badgeLabel, badgeBg, badgeText, badgeBorderColor, hasImageOverlay, imageOverlayColor }: CardThumbnailProps) {
  return (
    <div className="h-[160px] relative flex items-center justify-center" style={{ background: gradient }}>
      {showBadge && (
        <span
          className="absolute top-3 left-3 font-headline font-bold text-[12px] uppercase tracking-[0.05em] rounded-full px-3 py-1.5 border-2 z-10"
          style={{ backgroundColor: badgeBg, color: badgeText, borderColor: badgeBorderColor }}
        >
          {badgeLabel}
        </span>
      )}
      <Image src={image} alt={imageAlt} fill className="object-cover" />
      {hasImageOverlay && (
        <div className="absolute inset-0" style={{ backgroundColor: imageOverlayColor }} />
      )}
    </div>
  );
}

function ActionButton({ actionType }: { actionType: ActionButtonType }) {
  const BASE_CLS = 'font-headline font-extrabold text-[20px] uppercase rounded-[16px] px-8 py-3 transition-all duration-100';
  switch (actionType) {
    case 'play-gold':
      return (
        <div className={`${BASE_CLS} bg-[#ffedc3] hover:bg-[#ffe08b] text-[#3d2f00] border-b-4 border-[#584400] shadow-[0_4px_20px_rgba(255,204,0,0.4)]`}>
          PLAY ▶
        </div>
      );
    case 'play-cyan':
      return (
        <div className={`${BASE_CLS} text-[#00e3fd]`} style={{ border: '2px solid #00e3fd', borderBottom: '4px solid #009ab0' }}>
          PLAY ▶
        </div>
      );
    case 'review-green':
      return (
        <div className={`${BASE_CLS} text-[#00ff88]`} style={{ border: '2px solid #00ff88', borderBottom: '4px solid #00994d' }}>
          REVIEW ↺
        </div>
      );
    default: {
      const _exhaustiveCheck: never = actionType;
      return _exhaustiveCheck;
    }
  }
}

interface ChapterCardProps {
  chapter: Chapter;
  missionNumber: number;
}

export function ChapterCard({ chapter, missionNumber }: ChapterCardProps) {
  const config = getStatusConfig(chapter.status);

  return (
    <div className="min-h-[480px] h-full card-hover">
      <Link
        href={`/chapter/${chapter.id}`}
        className="h-full block bg-[#19194c] border-4 rounded-[24px] overflow-hidden"
        style={{ borderColor: config.cardBorderColor, boxShadow: config.cardBoxShadow }}
      >
        <CardThumbnail
          image={chapter.image}
          imageAlt={chapter.title}
          gradient={chapter.thumbnailGradient}
          showBadge={config.showBadge}
          badgeLabel={config.badgeLabel}
          badgeBg={config.badgeBg}
          badgeText={config.badgeText}
          badgeBorderColor={config.badgeBorderColor}
          hasImageOverlay={config.hasImageOverlay}
          imageOverlayColor={config.imageOverlayColor}
        />
        <div className="p-6 flex flex-col h-[calc(100%-160px)]">
          <div>
            <p className="font-headline font-bold text-[12px] uppercase tracking-[0.08em] text-[#ffcc00] mb-1">
              Mission {missionNumber}
            </p>
            <h2 className="font-headline font-extrabold text-[20px] uppercase text-on-surface leading-tight line-clamp-2">
              {chapter.title}
            </h2>
          </div>
          <p className="font-body text-[14px] text-on-surface-variant leading-snug mt-4 line-clamp-3 overflow-hidden">
            {chapter.description}
          </p>
          <div className="flex-1" />
          <div className="flex items-center justify-between text-on-surface-variant mt-4">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>schedule</span>
              <span className="font-body text-[13px]">{chapter.timeEstimate}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[14px]">⭐</span>
              <span className="font-body text-[13px]">{chapter.xpValue} XP</span>
            </div>
          </div>
          <div className="flex justify-center mt-4">
            <ActionButton actionType={config.actionType} />
          </div>
        </div>
      </Link>
    </div>
  );
}

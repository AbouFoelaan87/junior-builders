interface ProgressBarProps {
  progressPercent: number;
}

export function ProgressBar({ progressPercent }: ProgressBarProps) {
  return (
    <div className="h-2 w-full bg-surface-container-highest overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-secondary to-primary shadow-[0_0_10px_rgba(255,237,195,0.8)] transition-all duration-500"
        style={{ width: `${Math.max(progressPercent, 2)}%` }}
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Chapter progress: ${progressPercent}%`}
      />
    </div>
  );
}

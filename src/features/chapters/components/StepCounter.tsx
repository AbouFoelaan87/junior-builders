interface StepCounterProps {
  currentStep: number;
  totalSteps: number;
}

export function StepCounter({ currentStep, totalSteps }: StepCounterProps) {
  return (
    <div
      className="flex items-center justify-center rounded-full px-6 py-3 border-2 border-outline-variant bg-surface-variant shadow-[0_4px_0_0_#151448] shrink-0"
      aria-label={`Step ${currentStep} of ${totalSteps}`}
    >
      <span className="font-headline font-extrabold text-headline-md text-primary-fixed-dim leading-none">
        {currentStep} / {totalSteps}
      </span>
    </div>
  );
}

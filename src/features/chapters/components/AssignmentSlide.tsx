import type { ParsedStep, ChecklistItem } from '../types';

interface ChecklistItemRowProps {
  item: ChecklistItem;
  index: number;
  isChecked: boolean;
  canCheck: boolean;
  onToggle: () => void;
}

function ChecklistItemRow({ item, index, isChecked, canCheck, onToggle }: ChecklistItemRowProps) {
  const isInteractable = canCheck || isChecked;

  return (
    <div className="flex items-center gap-4 p-4 border-b border-surface-container-highest last:border-b-0">
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all duration-200"
        style={isChecked
          ? { backgroundColor: '#ffcc00', borderColor: '#584400' }
          : { backgroundColor: '#2f2f62', borderColor: '#333467' }}
      >
        {isChecked
          ? <span className="material-symbols-outlined text-on-primary text-[18px]" style={{ fontVariationSettings: "'FILL' 1, 'wght' 700" }}>check</span>
          : <span className="font-headline font-bold text-[14px] text-on-surface-variant">{index + 1}</span>}
      </div>

      <span className={`flex-1 font-body text-[16px] leading-[1.5] transition-all duration-200 ${isChecked ? 'line-through text-on-surface-variant' : 'text-on-surface'}`}>
        {item.text}
      </span>

      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        aria-label={isChecked ? `Unmark step ${index + 1}` : `Mark step ${index + 1} complete`}
        disabled={!isInteractable}
        onClick={onToggle}
        className="flex-shrink-0 w-12 h-6 rounded-full relative transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        style={{
          backgroundColor: isChecked ? '#ffcc00' : '#2f2f62',
          opacity: !isInteractable ? 0.4 : 1,
          cursor: !isInteractable ? 'not-allowed' : 'pointer',
        }}
      >
        <div
          className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200"
          style={{ left: isChecked ? '1.75rem' : '0.25rem' }}
        />
      </button>
    </div>
  );
}

interface AssignmentSlideProps {
  step: ParsedStep;
  assignmentNumber: number;
  checkedItems: Set<string>;
  allItemsChecked: boolean;
  onToggle: (id: string) => void;
  onComplete: () => void;
}

export function AssignmentSlide({ step, assignmentNumber, checkedItems, allItemsChecked, onToggle, onComplete }: AssignmentSlideProps) {
  const descriptionLines = step.bodyLines.filter(l => l.trim().length > 0);
  const description = descriptionLines.slice(0, 3).join(' ');

  return (
    <div className="max-w-3xl mx-auto pb-8">
      <div className="flex justify-center mb-6">
        <span className="inline-flex items-center rounded-full px-5 py-2 border-2 font-headline font-bold text-label-bold uppercase tracking-[0.05em]" style={{ backgroundColor: '#2d0a0a', borderColor: '#8b0000', color: '#ff6b6b' }}>
          BOSS LEVEL: ASSIGNMENT {assignmentNumber}
        </span>
      </div>

      <h1 className="font-headline font-black text-[36px] md:text-[48px] uppercase italic leading-[1.1] tracking-[-0.02em] text-on-surface drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] mb-6 text-center">
        {step.title}
      </h1>

      {description && (
        <p className="font-body text-[18px] text-on-surface-variant leading-[1.6] text-center mb-8 max-w-xl mx-auto">
          {description}
        </p>
      )}

      <div className="rounded-[24px] border-4 border-surface-container-highest shadow-[0_8px_0_0_#151448] overflow-hidden mb-6" style={{ backgroundColor: '#19194c' }}>
        {step.checklist.map((item, i) => {
          const isChecked = checkedItems.has(item.id);
          const prevIsChecked = i === 0 || checkedItems.has(step.checklist[i - 1]?.id ?? '');
          return (
            <ChecklistItemRow
              key={item.id}
              item={item}
              index={i}
              isChecked={isChecked}
              canCheck={prevIsChecked && !isChecked}
              onToggle={() => onToggle(item.id)}
            />
          );
        })}
      </div>

      {!allItemsChecked && (
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 rounded-full px-5 py-2 border-2 font-headline font-bold text-label-bold uppercase tracking-[0.05em]" style={{ backgroundColor: '#1a1500', borderColor: '#584400', color: '#d2c5ab' }}>
            <span className="material-symbols-outlined text-[16px]">lock</span>
            REWARDS PENDING VERIFICATION
          </span>
        </div>
      )}

      <button
        type="button"
        disabled={!allItemsChecked}
        onClick={onComplete}
        aria-label="Complete this chapter and claim your reward"
        className="w-full flex items-center justify-center gap-3 rounded-[16px] px-8 py-5 font-headline font-extrabold text-[20px] uppercase text-on-primary transition-all duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        style={allItemsChecked
          ? { backgroundColor: '#ffedc3', borderBottom: '8px solid #584400', boxShadow: '0 4px 20px rgba(255,204,0,0.4)', cursor: 'pointer' }
          : { backgroundColor: '#2f2f62', borderBottom: '8px solid #151448', cursor: 'not-allowed', color: '#d2c5ab', opacity: 0.6 }}
      >
        <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
        CHAPTER COMPLETE
      </button>
    </div>
  );
}

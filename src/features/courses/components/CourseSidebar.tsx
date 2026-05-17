interface CoursePart {
  id: string;
  number: number;
  title: string;
}

const COURSE_PARTS: CoursePart[] = [
  { id: 'part-0', number: 0, title: "Your Builder's Kit" },
  { id: 'part-1', number: 1, title: 'How Software Works' },
  { id: 'part-2', number: 2, title: 'How AI Works' },
  { id: 'part-3', number: 3, title: 'Building with AI' },
];

interface CourseSidebarProps {
  activePartId: string;
}

export function CourseSidebar({ activePartId }: CourseSidebarProps) {
  return (
    <aside className="fixed left-0 top-[80px] bottom-0 w-[240px] bg-[#151448] border-r-4 border-[#2f2f62] z-40 overflow-y-auto hidden lg:block">
      <nav className="p-3 pt-5">
        {COURSE_PARTS.map((part) => {
          const isActive = part.id === activePartId;
          return (
            <div key={part.id} className="mb-1 py-3 px-2 rounded-[8px]">
              <p
                className={`font-headline font-bold text-[10px] uppercase tracking-[0.1em] mb-0.5 ${isActive ? 'text-[#ffcc00]' : 'text-on-surface-variant'}`}
              >
                Level {part.number}
              </p>
              <p
                className={`font-headline font-extrabold text-[13px] uppercase leading-tight ${isActive ? 'text-[#ffcc00]' : 'text-on-surface'}`}
              >
                {part.title}
              </p>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

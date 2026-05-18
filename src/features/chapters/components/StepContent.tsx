import Image from 'next/image';
import type { ReactNode } from 'react';
import type { ParsedStep, AnalogyBlock } from '../types';

type BodyChunk =
  | { type: 'paragraph'; text: string }
  | { type: 'code'; lang: string; lines: string[] }
  | { type: 'table'; rows: string[][] }
  | { type: 'ordered-list'; items: string[] }
  | { type: 'unordered-list'; items: string[] };

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**'))
      return <strong key={i} className="font-bold text-on-surface">{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*'))
      return <em key={i}>{part.slice(1, -1)}</em>;
    if (part.startsWith('`') && part.endsWith('`'))
      return <code key={i} className="bg-surface-variant rounded px-1.5 py-0.5 font-mono text-[14px] text-secondary">{part.slice(1, -1)}</code>;
    return part;
  });
}

function groupBodyLines(lines: string[]): BodyChunk[] {
  const chunks: BodyChunk[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) { codeLines.push(lines[i]); i++; }
      i++;
      if (codeLines.length > 0) chunks.push({ type: 'code', lang, lines: codeLines });
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push((lines[i] ?? '').replace(/^\d+\.\s/, '').trim());
        i++;
      }
      chunks.push({ type: 'ordered-list', items });
      if (i < lines.length && lines[i]?.trim() === '') i++;
      continue;
    }

    if (/^[-*]\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i] ?? '')) {
        items.push((lines[i] ?? '').replace(/^[-*]\s/, '').trim());
        i++;
      }
      chunks.push({ type: 'unordered-list', items });
      if (i < lines.length && lines[i]?.trim() === '') i++;
      continue;
    }

    if (line.startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('|')) { tableLines.push(lines[i]); i++; }
      const rows = tableLines
        .filter(l => !/^\|[-:| ]+\|$/.test(l))
        .map(l => l.split('|').filter(Boolean).map(c => c.trim()));
      if (rows.length > 0) chunks.push({ type: 'table', rows });
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i]?.trim() !== '' &&
      !lines[i]?.startsWith('```') &&
      !lines[i]?.startsWith('|') &&
      !/^\d+\.\s/.test(lines[i] ?? '') &&
      !/^[-*]\s/.test(lines[i] ?? '')
    ) {
      paraLines.push(lines[i] ?? ''); i++;
    }
    if (paraLines.length > 0) chunks.push({ type: 'paragraph', text: paraLines.join(' ') });
    if (i < lines.length && lines[i].trim() === '') i++;
  }

  return chunks;
}

function renderChunk(chunk: BodyChunk, index: number): ReactNode {
  switch (chunk.type) {
    case 'paragraph':
      return <p key={index} className="font-body text-[18px] text-on-surface-variant leading-[1.6] mb-5">{renderInline(chunk.text)}</p>;
    case 'code':
      return (
        <pre key={index} className="bg-surface-container-lowest rounded-[16px] p-6 mb-6 border-2 border-surface-container-highest">
          <code className="font-mono text-[14px] text-secondary leading-relaxed whitespace-pre-wrap break-words">{chunk.lines.join('\n')}</code>
        </pre>
      );
    case 'table':
      return <TableBlock key={index} rows={chunk.rows} />;
    case 'ordered-list':
      return (
        <ol key={index} className="list-decimal list-outside ml-6 mb-5 space-y-2">
          {chunk.items.map((item, i) => (
            <li key={i} className="font-body text-[18px] text-on-surface-variant leading-[1.6] pl-1">{renderInline(item)}</li>
          ))}
        </ol>
      );
    case 'unordered-list':
      return (
        <ul key={index} className="list-disc list-outside ml-6 mb-5 space-y-2">
          {chunk.items.map((item, i) => (
            <li key={i} className="font-body text-[18px] text-on-surface-variant leading-[1.6] pl-1">{renderInline(item)}</li>
          ))}
        </ul>
      );
    default: {
      const _exhaustive: never = chunk;
      void _exhaustive;
      return null;
    }
  }
}

function TableBlock({ rows }: { rows: string[][] }) {
  const [header, ...body] = rows;
  return (
    <div className="overflow-x-auto mb-6 rounded-[16px] border-2 border-surface-container-highest">
      <table className="w-full text-sm">
        <thead className="bg-surface-container-highest">
          <tr>{header?.map((h, i) => <th key={i} className="font-headline font-bold text-[12px] uppercase tracking-[0.05em] text-on-surface-variant px-4 py-3 text-left">{h}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((row, ri) => (
            <tr key={ri} className="border-t border-surface-container-highest">
              {row.map((cell, ci) => <td key={ci} className="font-body text-[14px] text-on-surface-variant px-4 py-3">{renderInline(cell)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AnalogyBlockComponent({ analogy }: { analogy: AnalogyBlock }) {
  return (
    <div
      className="rounded-[16px] p-6 mb-6 border-4 border-on-tertiary-fixed-variant shadow-[0_6px_0_0_#6e00ab] hover:rotate-0 transition-all duration-300"
      style={{ backgroundColor: '#f3daff', transform: 'rotate(1deg)' }}
    >
      <div className="flex items-start gap-4">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-2xl"
          style={{ backgroundColor: '#0c0a40', border: '4px solid #fae9ff' }}
        >
          {analogy.emoji}
        </div>
        <div>
          <p className="font-headline font-extrabold text-[24px] uppercase text-on-tertiary-fixed mb-2">{analogy.title}</p>
          <p className="font-body text-[16px] leading-[1.5]" style={{ color: 'rgba(47,0,76,0.8)' }}>{analogy.body}</p>
        </div>
      </div>
    </div>
  );
}

interface StepContentProps {
  step: ParsedStep;
  levelNumber: string;
}

export function StepContent({ step }: StepContentProps) {
  const chunks = groupBodyLines(step.bodyLines);

  return (
    <div
      className="rounded-[24px] border-4 border-surface-container-highest shadow-[0_8px_0_0_#151448] p-8 md:p-12"
      style={{ backgroundColor: '#19194c' }}
    >
      <h1 className="font-headline font-black text-[36px] md:text-[48px] uppercase italic leading-[1.1] tracking-[-0.02em] text-on-surface drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] mb-8">
        {step.title}
      </h1>

      <div className="mb-2">{chunks.map(renderChunk)}</div>

      {step.image && (
        <div className="relative h-64 rounded-lg bg-surface-variant border-2 border-outline-variant overflow-hidden mb-6" style={{ boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.5)' }}>
          <Image src={step.image.src} alt={step.image.alt} fill className="object-cover hover:scale-105 transition-all duration-500" />
          <div className="absolute inset-0 border-4 rounded-lg pointer-events-none" style={{ borderColor: 'rgba(0,227,253,0.3)' }} />
        </div>
      )}

      {step.analogy && <AnalogyBlockComponent analogy={step.analogy} />}
    </div>
  );
}

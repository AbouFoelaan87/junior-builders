import type { ParsedChapter, ParsedStep, AnalogyBlock, ChecklistItem, StepType } from '../types';

const SLIDE_SPLIT_RE = /\n## 📍 (?:Slide|Step) /;
const SLIDE_HEADER_RE = /^(\d+) of \d+ — (.+)/;
const ANALOGY_LINE_RE = /\*\*ANALOGY — ([^*]+)\*\*/;
const IMAGE_LINE_RE = /^>\s*📸\s*\*\*\[IMAGE:\s*([^|\]]+)\|\s*([^\]]+)\]\*\*/;
const CHECKLIST_LINE_RE = /^- \[( |x)\] (.+)$/i;
const CHAPTER_TITLE_RE = /^## Chapter [^—]+ — (.+)$/m;

export function parseChapterMarkdown(id: string, markdown: string): ParsedChapter {
  const sections = markdown.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split(SLIDE_SPLIT_RE);
  const title = extractChapterTitle(sections[0] ?? '');
  const stepSections = sections.slice(1);
  const steps = stepSections.map((s, i) => parseStepSection(s, i === stepSections.length - 1, id));
  return { id, title, steps };
}

function extractChapterTitle(meta: string): string {
  const match = CHAPTER_TITLE_RE.exec(meta);
  return match ? match[1].trim() : 'Chapter';
}

function parseStepSection(section: string, isLast: boolean, chapterId: string): ParsedStep {
  const lines = section.split('\n');
  const headerLine = lines[0] ?? '';
  const headerMatch = SLIDE_HEADER_RE.exec(headerLine);
  const slideNumber = headerMatch ? parseInt(headerMatch[1], 10) : 0;
  const title = headerMatch ? headerMatch[2].trim() : '';
  const { analogy, image, checklist, bodyLines } = classifyLines(lines.slice(1), chapterId);
  const type: StepType = isLast && checklist.length > 0 ? 'assignment' : 'content';
  return { type, slideNumber, title, bodyLines, analogy, image, checklist };
}

function classifyLines(lines: string[], chapterId: string): {
  analogy: AnalogyBlock | null;
  image: { src: string; alt: string } | null;
  checklist: ChecklistItem[];
  bodyLines: string[];
} {
  let analogy: AnalogyBlock | null = null;
  let image: { src: string; alt: string } | null = null;
  const checklist: ChecklistItem[] = [];
  const bodyLines: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === '---') { i++; continue; }
    if (line.startsWith('>')) {
      const result = parseBlockquoteGroup(lines, i, chapterId);
      i = result.nextIndex;
      if (result.type === 'analogy' && !analogy) analogy = result.analogy;
      else if (result.type === 'image' && !image) image = result.image;
      continue;
    }
    const checkMatch = CHECKLIST_LINE_RE.exec(line);
    if (checkMatch) {
      checklist.push({ id: `item-${checklist.length}`, text: checkMatch[2].trim() });
      i++; continue;
    }
    bodyLines.push(line);
    i++;
  }

  return { analogy, image, checklist, bodyLines };
}

type BlockquoteResult =
  | { type: 'analogy'; analogy: AnalogyBlock; image: null; nextIndex: number }
  | { type: 'image'; image: { src: string; alt: string }; analogy: null; nextIndex: number }
  | { type: 'other'; analogy: null; image: null; nextIndex: number };

function parseBlockquoteGroup(lines: string[], start: number, chapterId: string): BlockquoteResult {
  const bqLines: string[] = [];
  let i = start;
  while (i < lines.length && lines[i].startsWith('>')) { bqLines.push(lines[i]); i++; }

  const firstLine = bqLines[0] ?? '';

  const imageMatch = IMAGE_LINE_RE.exec(firstLine);
  if (imageMatch) {
    const src = `/images/chapters/${chapterId}/${imageMatch[1].trim()}`;
    const alt = imageMatch[2].trim();
    return { type: 'image', image: { src, alt }, analogy: null, nextIndex: i };
  }

  const analogyMatch = ANALOGY_LINE_RE.exec(firstLine);
  if (analogyMatch) {
    const rawContent = firstLine.replace(/^>\s*/, '');
    const emoji = rawContent.split(' ')[0] ?? '💡';
    const body = bqLines.slice(1).map(l => l.replace(/^>\s?/, '').trim()).filter(Boolean).join(' ');
    return { type: 'analogy', analogy: { emoji, title: analogyMatch[1].trim(), body }, image: null, nextIndex: i };
  }

  return { type: 'other', analogy: null, image: null, nextIndex: i };
}

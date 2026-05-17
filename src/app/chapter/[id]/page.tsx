import { promises as fs } from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { parseChapterMarkdown } from '@/features/chapters/services/chapter.service';
import { ChapterReaderClient } from '@/features/chapters/components/ChapterReaderClient';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ChapterPage({ params }: PageProps) {
  const { id } = await params;
  const filePath = path.join(process.cwd(), 'content', 'chapters', `${id}.md`);

  const fileContent = await fs.readFile(filePath, 'utf-8').catch(() => null);
  if (fileContent === null) notFound();

  const chapter = parseChapterMarkdown(id, fileContent);
  if (chapter.steps.length === 0) notFound();

  return <ChapterReaderClient chapter={chapter} />;
}

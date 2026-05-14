export type MarkdownSectionKey = 'before' | 'during' | 'after';

const SECTION_MAP: Record<string, MarkdownSectionKey> = {
  before: 'before',
  during: 'during',
  after: 'after',
};

export function parseMarkdownSections(body: string): Record<MarkdownSectionKey, string> {
  const result: Record<MarkdownSectionKey, string> = {
    before: '',
    during: '',
    after: '',
  };

  const lines = body.replace(/\r\n/g, '\n').split('\n');
  let current: MarkdownSectionKey | null = null;
  const buffer: string[] = [];

  const flush = () => {
    if (current) {
      result[current] = buffer.join('\n').trim();
    }
    buffer.length = 0;
  };

  for (const line of lines) {
    const heading = line.match(/^##\s+(.+)\s*$/);
    if (heading) {
      const key = heading[1]?.trim().toLowerCase() ?? '';
      const mapped = SECTION_MAP[key];
      if (mapped) {
        flush();
        current = mapped;
        continue;
      }
    }
    if (current) {
      buffer.push(line);
    }
  }
  flush();
  return result;
}

export function splitBodyParagraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

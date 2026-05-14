import { parseMarkdownSections, type MarkdownSectionKey } from '@/lib/markdownSections';
import { parseMarkdownWithFrontmatter } from '@/lib/parseFrontmatter';
import { templateFrontmatterSchema, type TemplateFrontmatter } from '@/schemas/templateFrontmatter';

export type ParsedTemplate = {
  path: string;
  frontmatter: TemplateFrontmatter;
  sections: Record<MarkdownSectionKey, string>;
  rawBody: string;
};

export type TemplateLoadIssue = {
  path: string;
  message: string;
};

const rawModules = import.meta.glob<string>('../../../content/categories/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

/** Arquivos `_*` são rascunhos/exemplos e não entram no app (evita ruído na validação). */
function isSkippedContentPath(path: string): boolean {
  const base = path.split('/').pop() ?? '';
  return base.startsWith('_');
}

export function loadAllTemplates(): { templates: ParsedTemplate[]; issues: TemplateLoadIssue[] } {
  const templates: ParsedTemplate[] = [];
  const issues: TemplateLoadIssue[] = [];

  for (const [path, raw] of Object.entries(rawModules)) {
    if (isSkippedContentPath(path)) {
      continue;
    }
    try {
      const parsed = parseMarkdownWithFrontmatter(raw);
      const fm = templateFrontmatterSchema.safeParse(parsed.data);
      if (!fm.success) {
        issues.push({
          path,
          message: fm.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; '),
        });
        continue;
      }
      const sections = parseMarkdownSections(parsed.content);
      templates.push({
        path,
        frontmatter: fm.data,
        sections,
        rawBody: parsed.content,
      });
    } catch (e) {
      issues.push({
        path,
        message: e instanceof Error ? e.message : 'Erro desconhecido ao analisar Markdown',
      });
    }
  }

  templates.sort((a, b) => {
    const c = a.frontmatter.category.localeCompare(b.frontmatter.category);
    return c !== 0 ? c : a.frontmatter.title.localeCompare(b.frontmatter.title);
  });

  return { templates, issues };
}

export function findTemplateById(templates: ParsedTemplate[], id: string): ParsedTemplate | undefined {
  return templates.find((t) => t.frontmatter.id === id);
}

export function groupTemplatesByCategory(
  templates: ParsedTemplate[],
): Map<string, ParsedTemplate[]> {
  const map = new Map<string, ParsedTemplate[]>();
  for (const t of templates) {
    const key = t.frontmatter.category;
    const list = map.get(key) ?? [];
    list.push(t);
    map.set(key, list);
  }
  return map;
}

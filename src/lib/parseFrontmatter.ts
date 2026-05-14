import { parse as parseYaml } from 'yaml';

/**
 * Extrai frontmatter YAML (entre ---) do Markdown, sem usar APIs de Node (ex.: Buffer).
 */
export function parseMarkdownWithFrontmatter(raw: string): { data: unknown; content: string } {
  const text = raw.replace(/^\uFEFF/, '');
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match?.[1]) {
    return { data: {}, content: text };
  }
  const yamlBlock = match[1];
  const content = match[2] ?? '';
  const data = parseYaml(yamlBlock);
  return { data: data ?? {}, content };
}

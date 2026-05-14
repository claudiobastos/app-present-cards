import type { ParsedTemplate } from '@/features/templates/loadTemplates';
import { splitBodyParagraphs } from '@/lib/markdownSections';

export function buildSheetCard(template: ParsedTemplate, categoryLabel: string): HTMLElement {
  const root = document.createElement('article');
  root.className = 'pf-sheet-card';
  root.setAttribute('aria-label', 'Cartão A6');

  const title = document.createElement('h1');
  title.className = 'pf-sheet-card__title';
  title.textContent = template.frontmatter.title;

  const meta = document.createElement('div');
  meta.className = 'pf-sheet-card__meta';
  const cat = document.createElement('span');
  cat.textContent = categoryLabel;
  const tags = document.createElement('span');
  tags.textContent = (template.frontmatter.emotion_tags ?? []).join(' · ') || 'Presença';

  meta.append(cat, tags);

  root.append(title, meta);

  root.append(
    buildBlock('Situação', 3, 'tall'),
    buildTriggers(),
    buildSection('Antes', template.sections.before),
    buildSection('Durante', template.sections.during),
    buildSection('Depois', template.sections.after),
  );

  return root;
}

function buildBlock(label: string, lines: number, tall?: 'tall'): HTMLElement {
  const wrap = document.createElement('section');
  const l = document.createElement('div');
  l.className = 'pf-sheet-card__label';
  l.textContent = label;
  wrap.appendChild(l);
  for (let i = 0; i < lines; i += 1) {
    const line = document.createElement('div');
    line.className = tall ? 'pf-sheet-lines pf-sheet-lines--tall' : 'pf-sheet-lines';
    wrap.appendChild(line);
  }
  return wrap;
}

function buildTriggers(): HTMLElement {
  const wrap = document.createElement('section');
  const l = document.createElement('div');
  l.className = 'pf-sheet-card__label';
  l.textContent = 'Gatilhos';
  const grid = document.createElement('div');
  grid.className = 'pf-trigger-grid';
  for (let i = 0; i < 4; i += 1) {
    const cell = document.createElement('div');
    cell.className = 'pf-trigger-cell';
    grid.appendChild(cell);
  }
  wrap.append(l, grid);
  return wrap;
}

function buildSection(title: string, body: string): HTMLElement {
  const wrap = document.createElement('section');
  wrap.className = 'pf-sheet-section';
  const l = document.createElement('div');
  l.className = 'pf-sheet-card__label';
  l.textContent = title;

  const bullets = document.createElement('ul');
  bullets.className = 'pf-sheet-bullets';
  const parts = splitBodyParagraphs(body);
  if (parts.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'Respire. Escreva o que notar.';
    bullets.appendChild(li);
  } else {
    for (const p of parts) {
      const li = document.createElement('li');
      li.textContent = p.replace(/\n/g, ' ');
      bullets.appendChild(li);
    }
  }

  const space = document.createElement('div');
  space.className = 'pf-sheet-lines pf-sheet-lines--tall';

  wrap.append(l, bullets, space, buildLine(), buildLine());
  return wrap;
}

function buildLine(): HTMLElement {
  const line = document.createElement('div');
  line.className = 'pf-sheet-lines';
  return line;
}

export function mountPrintGrid(
  mount: HTMLElement,
  card: HTMLElement,
): void {
  mount.replaceChildren();
  const a4 = document.createElement('div');
  a4.className = 'pf-a4';

  const inner = document.createElement('div');
  inner.className = 'pf-a4-inner';

  for (let i = 0; i < 4; i += 1) {
    const cell = document.createElement('div');
    cell.className = 'pf-a4-cell';
    cell.appendChild(card.cloneNode(true) as HTMLElement);
    inner.appendChild(cell);
  }

  a4.appendChild(inner);

  for (const cls of [
    'pf-crop pf-crop--tl',
    'pf-crop pf-crop--tr',
    'pf-crop pf-crop--bl',
    'pf-crop pf-crop--br',
  ]) {
    const c = document.createElement('span');
    c.className = cls;
    a4.appendChild(c);
  }

  mount.appendChild(a4);
}

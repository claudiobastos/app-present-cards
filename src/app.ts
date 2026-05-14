import { buildSheetCard, mountPrintGrid } from '@/components/sheetCard';
import { generateAiReflection, screenForUnsafeSituation } from '@/features/ai/client';
import { applyPrintDensity, type PrintDensity } from '@/features/print/printDensity';
import type { ParsedTemplate } from '@/features/templates/loadTemplates';
import {
  findTemplateById,
  groupTemplatesByCategory,
  loadAllTemplates,
} from '@/features/templates/loadTemplates';
import { applyTheme, isThemeId, themeFromTemplate, type ThemeId } from '@/features/themes/themeIds';
import { categoryLabel, categorySortOrder } from '@/lib/categoryLabels';
import { buildTemplateHash, navigateHash, parseRoute } from '@/router';

let cache: ReturnType<typeof loadAllTemplates> | null = null;

function templatesBundle() {
  if (!cache) {
    cache = loadAllTemplates();
  }
  return cache;
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== undefined) {
    node.textContent = text;
  }
  return node;
}

function clear(node: HTMLElement): void {
  node.replaceChildren();
}

export function initApp(): void {
  const app = document.querySelector<HTMLElement>('#app');
  const printRoot = document.querySelector<HTMLElement>('#print-root');
  if (!app || !printRoot) {
    throw new Error('Elementos raiz ausentes');
  }

  const render = (): void => {
    const route = parseRoute();
    const { templates, issues } = templatesBundle();
    clear(app);

    document.documentElement.dataset.printDensity = 'standard';

    if (route.type === 'home') {
      renderHome(app, templates, issues);
      printRoot.replaceChildren();
      return;
    }

    if (route.type === 'category') {
      renderCategory(app, templates, issues, route.category);
      printRoot.replaceChildren();
      return;
    }

    renderTemplate(app, printRoot, templates, issues, route);
  };

  window.addEventListener('hashchange', render);
  render();
}

function renderHome(
  app: HTMLElement,
  templates: ReturnType<typeof loadAllTemplates>['templates'],
  issues: ReturnType<typeof loadAllTemplates>['issues'],
): void {
  applyTheme('serenity-water');

  const shell = el('div', 'pf-shell');
  shell.append(header(), mainHome(templates, issues), footer());
  app.appendChild(shell);
}

function header(): HTMLElement {
  const wrap = el('header', 'pf-header');
  const inner = el('div', 'pf-header__inner');
  const brand = el('a', 'pf-brand', 'PresentForm');
  brand.href = '#/';
  const sub = el('div');
  const p = el('p', 'pf-tagline');
  p.textContent =
    'Instrumento de regulação emocional: cartões A6 para preparar, atravessar e integrar momentos difíceis.';
  sub.append(brand, p);
  inner.append(sub);
  wrap.appendChild(inner);
  return wrap;
}

function footer(): HTMLElement {
  const f = el('footer', 'pf-footer');
  f.textContent = 'Sem armazenamento de reflexões. Imprima, desligue a tela, permaneça presente.';
  return f;
}

function mainHome(
  templates: ReturnType<typeof loadAllTemplates>['templates'],
  issues: ReturnType<typeof loadAllTemplates>['issues'],
): HTMLElement {
  const main = el('main', 'pf-main');
  main.id = 'main';
  const inner = el('div', 'pf-main__inner');

  if (issues.length > 0) {
    inner.appendChild(issuesBox(issues));
  }

  const hero = el('section', 'pf-hero');
  const h1 = el('h1');
  h1.textContent = 'Escolha um contexto';
  const intro = el('p');
  intro.textContent =
    'Cada cartão combina identificação da situação, gatilhos e orientações Antes / Durante / Depois, com espaço generoso para escrita à mão.';
  hero.append(h1, intro);

  const grid = el('div', 'pf-grid');
  const map = groupTemplatesByCategory(templates);
  const keys = Array.from(map.keys()).sort((a, b) => {
    const ia = categorySortOrder.indexOf(a);
    const ib = categorySortOrder.indexOf(b);
    if (ia === -1 && ib === -1) {
      return a.localeCompare(b);
    }
    if (ia === -1) {
      return 1;
    }
    if (ib === -1) {
      return -1;
    }
    return ia - ib;
  });

  for (const key of keys) {
    const list = map.get(key) ?? [];
    const link = el('a', 'pf-card-link');
    link.href = `#/c/${encodeURIComponent(key)}`;
    const h2 = el('h2');
    h2.textContent = categoryLabel(key);
    const p = el('p');
    p.textContent = `${String(list.length)} modelo(s) disponível(is)`;
    link.append(h2, p);
    grid.appendChild(link);
  }

  inner.append(hero, grid);
  main.appendChild(inner);
  return main;
}

function issuesBox(issues: ReturnType<typeof loadAllTemplates>['issues']): HTMLElement {
  const box = el('div', 'pf-issues');
  const strong = el('strong');
  strong.textContent = 'Conteúdo com inconsistências (o app continua funcionando):';
  const ul = el('ul');
  for (const issue of issues) {
    const li = el('li');
    li.textContent = `${issue.path}: ${issue.message}`;
    ul.appendChild(li);
  }
  box.append(strong, ul);
  return box;
}

function renderCategory(
  app: HTMLElement,
  templates: ReturnType<typeof loadAllTemplates>['templates'],
  issues: ReturnType<typeof loadAllTemplates>['issues'],
  category: string,
): void {
  applyTheme('serenity-water');
  const shell = el('div', 'pf-shell');
  shell.append(header(), mainCategory(templates, issues, category), footer());
  app.appendChild(shell);
}

function mainCategory(
  templates: ReturnType<typeof loadAllTemplates>['templates'],
  issues: ReturnType<typeof loadAllTemplates>['issues'],
  category: string,
): HTMLElement {
  const main = el('main', 'pf-main');
  main.id = 'main';
  const inner = el('div', 'pf-main__inner');

  if (issues.length > 0) {
    inner.appendChild(issuesBox(issues));
  }

  const back = el('a', 'pf-back', '← Início');
  back.href = '#/';

  const title = el('h1');
  title.textContent = categoryLabel(category);

  const list = el('ul', 'pf-list');
  const items = templates.filter((t) => t.frontmatter.category === category);
  if (items.length === 0) {
    const empty = el('p', 'pf-muted');
    empty.textContent = 'Nenhum modelo nesta categoria ainda.';
    inner.append(back, title, empty);
  } else {
    for (const t of items) {
      const li = el('li');
      const a = el('a');
      a.href = buildTemplateHash(t.frontmatter.id);
      const span = el('span');
      span.textContent = t.frontmatter.title;
      const chev = el('span');
      chev.textContent = '→';
      chev.setAttribute('aria-hidden', 'true');
      a.append(span, chev);
      li.appendChild(a);
      list.appendChild(li);
    }
    inner.append(back, title, list);
  }

  main.appendChild(inner);
  return main;
}

function renderTemplate(
  app: HTMLElement,
  printRoot: HTMLElement,
  templates: ReturnType<typeof loadAllTemplates>['templates'],
  issues: ReturnType<typeof loadAllTemplates>['issues'],
  route: { type: 'template'; id: string; theme?: string; density?: string },
): void {
  const template = findTemplateById(templates, route.id);
  if (!template) {
    applyTheme('serenity-water');
    const shell = el('div', 'pf-shell');
    const main = el('main', 'pf-main');
    main.id = 'main';
    const inner = el('div', 'pf-main__inner');
    const back = el('a', 'pf-back', '← Início');
    back.href = '#/';
    const p = el('p');
    p.textContent = 'Modelo não encontrado ou indisponível.';
    inner.append(back, p);
    main.appendChild(inner);
    shell.append(header(), main, footer());
    app.appendChild(shell);
    printRoot.replaceChildren();
    return;
  }

  const theme: ThemeId =
    route.theme && isThemeId(route.theme) ? route.theme : themeFromTemplate(template.frontmatter.recommended_theme);

  const density: PrintDensity =
    route.density === 'low' || route.density === 'standard' || route.density === 'emotional'
      ? route.density
      : densityFromFrontmatter(template.frontmatter.print_density);

  applyTheme(theme);
  applyPrintDensity(density);

  const shell = el('div', 'pf-shell');
  shell.append(header(), mainTemplate(template, issues, theme, density), footer());
  app.appendChild(shell);

  const card = buildSheetCard(template, categoryLabel(template.frontmatter.category));
  mountPrintGrid(printRoot, card);

  const previewFrame = shell.querySelector('.pf-preview-frame');
  if (previewFrame) {
    clear(previewFrame as HTMLElement);
    (previewFrame as HTMLElement).appendChild(card.cloneNode(true) as HTMLElement);
  }
}

function densityFromFrontmatter(
  value: 'low' | 'comfortable' | 'standard' | undefined,
): PrintDensity {
  if (value === 'low') {
    return 'low';
  }
  if (value === 'comfortable') {
    return 'standard';
  }
  return 'emotional';
}

function mainTemplate(
  template: ParsedTemplate,
  issues: ReturnType<typeof loadAllTemplates>['issues'],
  theme: ThemeId,
  density: PrintDensity,
): HTMLElement {
  const main = el('main', 'pf-main');
  main.id = 'main';
  const inner = el('div', 'pf-main__inner');

  if (issues.length > 0) {
    inner.appendChild(issuesBox(issues));
  }

  const back = el('a', 'pf-back', `← ${categoryLabel(template.frontmatter.category)}`);
  back.href = `#/c/${encodeURIComponent(template.frontmatter.category)}`;

  const h1 = el('h1');
  h1.textContent = template.frontmatter.title;

  const pills = el('div', 'pf-pill-row');
  for (const tag of template.frontmatter.emotion_tags ?? []) {
    const pill = el('span', 'pf-pill', tag);
    pills.appendChild(pill);
  }

  const toolbar = el('div', 'pf-toolbar');

  const themeSelect = el('select', 'pf-select');
  themeSelect.setAttribute('aria-label', 'Tema emocional');
  for (const id of ['serenity-water', 'grounded-earth', 'morning-clarity', 'urban-neutral', 'compassion-light']) {
    const opt = el('option');
    opt.value = id;
    opt.textContent = labelTheme(id);
    if (id === theme) {
      opt.selected = true;
    }
    themeSelect.appendChild(opt);
  }
  themeSelect.addEventListener('change', () => {
    navigateHash(
      buildTemplateHash(template.frontmatter.id, {
        theme: themeSelect.value,
        density: densitySelect.value as PrintDensity,
      }).replace(/^#/, ''),
    );
  });

  const densitySelect = el('select', 'pf-select');
  densitySelect.setAttribute('aria-label', 'Densidade de impressão');
  for (const opt of [
    { v: 'low', t: 'Baixa tinta' },
    { v: 'standard', t: 'Padrão' },
    { v: 'emotional', t: 'Tonal (mais contraste)' },
  ]) {
    const o = el('option');
    o.value = opt.v;
    o.textContent = opt.t;
    if (opt.v === density) {
      o.selected = true;
    }
    densitySelect.appendChild(o);
  }
  densitySelect.addEventListener('change', () => {
    navigateHash(
      buildTemplateHash(template.frontmatter.id, {
        theme: themeSelect.value,
        density: densitySelect.value as PrintDensity,
      }).replace(/^#/, ''),
    );
  });

  const printBtn = el('button', 'pf-btn pf-btn--primary', 'Imprimir A4 (4× A6)');
  printBtn.type = 'button';
  printBtn.addEventListener('click', () => {
    window.print();
  });

  toolbar.append(themeSelect, densitySelect, printBtn);

  const rail = el('div', 'pf-print-rail');
  const paper = el('div', 'pf-print-rail__paper');
  const railText = el('div', 'pf-print-rail__text');
  const strong = el('strong');
  strong.textContent = 'Trilho de impressão';
  const railP = el('p', 'pf-muted');
  railP.textContent =
    'Folha A4 com quatro cópias idênticas do cartão, marcas de corte discretas e margens seguras para caneta.';
  railText.append(strong, railP);
  rail.append(paper, railText);

  const previewWrap = el('div', 'pf-preview-wrap');
  const previewFrame = el('div', 'pf-preview-frame');
  previewWrap.appendChild(previewFrame);

  inner.append(back, h1, pills, toolbar, rail, previewWrap);
  inner.appendChild(buildAiPanel());

  main.appendChild(inner);
  return main;
}

function labelTheme(id: string): string {
  switch (id) {
    case 'serenity-water':
      return 'Água serena';
    case 'grounded-earth':
      return 'Terra firme';
    case 'morning-clarity':
      return 'Clareza matinal';
    case 'urban-neutral':
      return 'Neutro urbano';
    case 'compassion-light':
      return 'Luz compassiva';
    default:
      return id;
  }
}

function buildAiPanel(): HTMLElement {
  const panel = el('section', 'pf-ai-panel');
  const h2 = el('h2');
  h2.textContent = 'IA opcional (experimental)';
  const note = el('p', 'pf-muted');
  note.textContent =
    'A chave não é armazenada. A IA não substitui acompanhamento profissional. Conteúdo gerado é claramente separado dos modelos validados em Markdown.';

  const situation = el('input', 'pf-input pf-input--quiet');
  situation.type = 'text';
  situation.placeholder = 'Descreva a situação em poucas palavras';
  situation.setAttribute('aria-label', 'Situação para sugestões de IA');

  const key = el('input', 'pf-input pf-input--quiet');
  key.type = 'password';
  key.placeholder = 'Chave OpenAI (apenas nesta sessão)';
  key.setAttribute('autocomplete', 'off');
  key.setAttribute('aria-label', 'Chave de API temporária');

  const btn = el('button', 'pf-btn pf-btn--ghost', 'Gerar sugestões');
  btn.type = 'button';

  const out = el('div');
  out.className = 'pf-muted';
  out.style.marginTop = '12px';

  btn.addEventListener('click', async () => {
    out.replaceChildren();
    const text = situation.value.trim();
    const unsafe = screenForUnsafeSituation(text);
    if (unsafe.length > 0) {
      for (const u of unsafe) {
        const pWarn = el('p');
        pWarn.textContent = u;
        out.appendChild(pWarn);
      }
      return;
    }
    btn.toggleAttribute('disabled', true);
    const payload = await generateAiReflection({
      situation: text,
      apiKey: key.value,
    });
    btn.toggleAttribute('disabled', false);
    if (payload.warnings.length > 0) {
      for (const w of payload.warnings) {
        const pWarn = el('p');
        pWarn.textContent = w;
        out.appendChild(pWarn);
      }
    }
    const lists: [string, string[]][] = [
      ['Antes', payload.before],
      ['Durante', payload.during],
      ['Depois', payload.after],
      ['Ancoragem', payload.grounding],
    ];
    for (const [label, rows] of lists) {
      if (rows.length === 0) {
        continue;
      }
      const sub = el('h3');
      sub.textContent = label;
      sub.style.fontFamily = 'var(--pf-font-display)';
      const ul = el('ul');
      for (const row of rows) {
        const li = el('li');
        li.textContent = row;
        ul.appendChild(li);
      }
      out.append(sub, ul);
    }
  });

  panel.append(h2, note, situation, key, btn, out);
  return panel;
}

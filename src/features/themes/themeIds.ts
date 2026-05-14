export const THEME_IDS = [
  'serenity-water',
  'grounded-earth',
  'morning-clarity',
  'urban-neutral',
  'compassion-light',
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export function isThemeId(value: string): value is ThemeId {
  return (THEME_IDS as readonly string[]).includes(value);
}

export function applyTheme(themeId: ThemeId | string): void {
  document.documentElement.dataset.theme = themeId;
}

export function themeFromTemplate(recommended?: string): ThemeId {
  if (recommended && isThemeId(recommended)) {
    return recommended;
  }
  return 'serenity-water';
}

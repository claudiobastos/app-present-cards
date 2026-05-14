const LABELS: Record<string, string> = {
  family: 'Família',
  work: 'Trabalho',
  study: 'Estudos',
  traffic: 'Trânsito',
  marketplace: 'Mercado / compras',
  'social-events': 'Eventos sociais',
  relationships: 'Relacionamentos',
  volunteering: 'Voluntariado',
  'addiction-recovery': 'Recuperação de dependências',
  'mental-health': 'Saúde mental',
  grief: 'Luto',
  parenting: 'Parentalidade',
  loneliness: 'Solidão',
  'conflict-resolution': 'Resolução de conflitos',
  'emotional-exhaustion': 'Exaustão emocional',
};

export function categoryLabel(slug: string): string {
  return LABELS[slug] ?? slug;
}

export const categorySortOrder = [
  'family',
  'work',
  'study',
  'traffic',
  'marketplace',
  'social-events',
  'relationships',
  'volunteering',
  'addiction-recovery',
  'mental-health',
  'grief',
  'parenting',
  'loneliness',
  'conflict-resolution',
  'emotional-exhaustion',
];

import { z } from 'zod';

export const templateFrontmatterSchema = z.object({
  id: z.string().min(1),
  category: z.string().min(1),
  title: z.string().min(1),
  emotion_tags: z.array(z.string()).optional(),
  recommended_theme: z.string().optional(),
  print_density: z.enum(['low', 'comfortable', 'standard']).optional(),
});

export type TemplateFrontmatter = z.infer<typeof templateFrontmatterSchema>;

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Chaque œuvre est un fichier Markdown dans src/content/oeuvres/.
// Le haut du fichier (entre les ---) contient la fiche et le quiz.
// Le reste du fichier contient les sections de la page (## Titre).
const oeuvres = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/oeuvres' }),
  schema: z.object({
    titre: z.string(),
    auteur: z.string(),
    annee: z.number(),
    genre: z.string(),
    courant: z.string(),
    recueil: z.string().optional(),
    cours: z.array(z.string()),
    niveau: z.enum(['cegep', 'secondaire']),
    description: z.string(),
    lecture: z.string(),
    brouillon: z.boolean().default(true),
    quiz: z
      .array(
        z.object({
          question: z.string(),
          choix: z.array(z.string()).min(2),
          reponse: z.number().int().min(0),
          explication: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = { oeuvres };

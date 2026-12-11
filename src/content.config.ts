import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { slugsEsportes } from './data/esportes';

// Modelo de produto (GROMA D3/D6). Se um produto tiver campo faltando ou errado,
// o build falha e o site não é publicado com erro.
const produtos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/produtos' }),
  schema: ({ image }) =>
    z.object({
      nome: z.string().min(3),
      marca: z.string().optional(),
      esporte: z.enum(slugsEsportes),
      categoria: z.string(),
      preco: z.number().positive(), // em reais
      resumo: z.string().max(160), // vira a descrição da página no Google
      destaque: z.boolean().default(false),
      disponivel: z.boolean().default(true),
      fotos: z.array(image()).default([]), // fotos em src/assets/produtos/
      caracteristicas: z.array(z.string()).default([]),
    }),
});

export const collections = { produtos };

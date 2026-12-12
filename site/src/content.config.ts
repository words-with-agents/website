import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import copy from './copy/home.json'

const { phases } = copy.guides

const guides = defineCollection({
  loader: glob({ pattern: '*.md', base: '../content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    scene: z.object({
      drawing: z.enum(['Cafe', 'Check', 'Handoff', 'Review']),
      steps: z.array(z.object({ id: z.string(), label: z.string() })).length(3),
    }).optional(),
    phase: z.enum(Object.keys(phases) as (keyof typeof phases)[]),
  }),
})

export const collections = { guides }

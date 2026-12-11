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
    phase: z.enum(Object.keys(phases) as (keyof typeof phases)[]),
  }),
})

export const collections = { guides }

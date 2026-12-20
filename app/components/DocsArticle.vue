<script setup lang="ts">
import type { DocsPageResponse } from '@vite-hub/docs'
import { scenes } from '~/scenes'
import copy from '~/home.json'
import '~/assets/styles/prose.css'

const { response } = defineProps<{ response: DocsPageResponse }>()
const { page } = response
const phase = Object.entries(copy.guides.phases).find(([id]) => id === page.group)
</script>

<template>
  <main id="start" class="lesson">
    <header>
      <NuxtLink v-if="phase" class="phase" :to="`/guides#titles-${page.group}`">
        <span>{{ page.group }}</span> {{ phase[1] }}
      </NuxtLink>
      <h1>{{ page.sourceTitle }}</h1>
      <p>{{ page.description }}</p>
    </header>
    <GuideScene v-if="scenes[page.id]" :scene="scenes[page.id]" />
    <article class="guide-text">
      <DocsMarkdown :document="response.document" />
      <NuxtLink class="back" to="/guides">All guides →</NuxtLink>
    </article>
  </main>
</template>

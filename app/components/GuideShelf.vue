<script setup lang="ts">
import copy from '~/home.json'
import '~/assets/styles/shelf.css'

defineProps<{ library?: boolean }>()
const guides = useDocsManifest().sections.find(section => section.id === 'guides')!.pages
const volumes = Object.entries(copy.guides.phases).map(([phase, name]) => {
  const entries = guides.filter(guide => guide.group === phase)
    .sort((a, b) => a.title.localeCompare(b.title, 'en'))
  const href = entries.length > 1 ? `#titles-${phase}` : entries[0]?.path
  return { phase, name, entries, href }
})
</script>

<template>
  <section id="guides" aria-labelledby="guides-title">
    <component :is="library ? 'h1' : 'h2'" id="guides-title">{{ copy.guides.h2 }}</component>
    <p>{{ copy.guides.intro }}</p>
    <ol class="shelf">
      <li v-for="{ phase, name, entries, href } in volumes" :id="`phase-${phase}`" :key="phase">
        <component :is="href ? 'a' : 'span'" class="volume" :href="href">
          <span class="roman">{{ phase }}</span>
          <span class="title">{{ name }}</span>
          <span class="count">{{ entries.length ? `${entries.length} guide${entries.length === 1 ? '' : 's'}` : 'No guides yet' }}</span>
        </component>
      </li>
    </ol>
    <div class="entries">
      <section v-for="{ phase, name, entries } in volumes.filter(v => v.entries.length)" :id="`titles-${phase}`" :key="phase" tabindex="-1">
        <component :is="library ? 'h2' : 'h3'"><span>{{ phase }}</span> {{ name }}</component>
        <ul>
          <li v-for="guide in entries" :key="guide.path">
            <NuxtLink :to="guide.path">{{ guide.title }}</NuxtLink>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<script setup lang="ts">
import copy from '~/home.json'

useDocsSeo({ title: copy.guides.h2, description: 'Browse the seven phases of working with AI agents, from the first handoff to sharing a process across a team.' })

const route = useRoute()
onMounted(() => {
  // Client-side navigation scrolls to the section but leaves Tab at the start of the list.
  if (route.hash === '#tools' || route.hash.startsWith('#titles-'))
    document.getElementById(route.hash.slice(1))?.focus({ preventScroll: true })
})

const tools = [
  { name: 'glosslint', stamp: 'stamp' },
  { name: 'loadsheet', stamp: 'ruler' },
  { name: 'readerly', stamp: 'book' },
  { name: 'vite-doctor', stamp: 'envelope' },
]
</script>

<template>
  <main class="library">
    <GuideShelf library />
    <section id="tools" aria-labelledby="tools-title" tabindex="-1">
      <h2 id="tools-title">{{ copy.nav.tools }}</h2>
      <ToolsNote />
      <ul class="shelf">
        <li v-for="{ name, stamp } in tools" :key="name">
          <a class="volume tool" :href="`https://github.com/words-with-agents/${name}`">
            <span class="title">{{ name }}</span>
            <img :src="`/${stamp}.webp`" alt="" />
          </a>
        </li>
      </ul>
    </section>
  </main>
</template>

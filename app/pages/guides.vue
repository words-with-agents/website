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
  { name: 'glosslint', stamp: 'stamp', task: 'Check terms against a glossary' },
  { name: 'loadsheet', stamp: 'ruler', task: 'Find unused agent skills' },
  { name: 'readerly', stamp: 'book', task: 'Format CLI output for people and agents' },
  { name: 'vite-doctor', stamp: 'envelope', task: 'Find bugs in Nuxt, Vue and Vite' },
]
</script>

<template>
  <main class="library">
    <GuideShelf library />
    <section id="tools" aria-labelledby="tools-title" tabindex="-1">
      <h2 id="tools-title">Open-source tools</h2>
      <p class="source"><a :href="copy.links.tools">Browse all tools on GitHub</a></p>
      <ul class="shelf">
        <li v-for="{ name, stamp, task } in tools" :key="name">
          <a class="volume tool" :href="`${copy.links.tools}/${name}`">
            <span class="title">
              {{ name }}
              <span class="task">{{ task }}</span>
            </span>
            <img :src="`/${stamp}.webp`" alt="" />
          </a>
        </li>
      </ul>
    </section>
  </main>
</template>

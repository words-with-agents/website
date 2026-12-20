<script setup lang="ts">
import copy from '~/home.json'

const { open } = useContentSearch()
const colorMode = useColorMode()
</script>

<template>
  <nav aria-label="Main">
    <SiteBrand />
    <NuxtLink to="/guides">{{ copy.nav.guides }}</NuxtLink>
    <a :href="copy.links.chat">{{ copy.nav.chat }}</a>
    <NuxtLink :to="$route.name === 'guides' ? '#tools' : '/guides#tools'">{{ copy.nav.tools }}</NuxtLink>
    <button class="search" aria-label="Search guides" @click="open = true">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <circle cx="8" cy="8" r="6" />
        <path d="m13 13 5 5" />
      </svg>
    </button>
    <label class="theme" title="Color theme">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="1.5" />
        <path d="M10 2a8 8 0 0 1 0 16Z" fill="currentColor" />
      </svg>
      <select v-model="colorMode.preference" aria-label="Color theme">
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  </nav>
</template>

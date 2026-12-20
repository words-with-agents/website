<script setup lang="ts">
import copy from './home.json'
</script>

<template>
  <UApp>
    <DocsAppShell>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
      <footer>
        <SiteBrand />
        <p>{{ copy.footer.line }}</p>
        <NuxtLink to="/guides">{{ copy.nav.guides }}</NuxtLink>
        <NuxtLink :to="$route.name === 'guides' ? '#tools' : '/guides#tools'">{{ copy.nav.tools }}</NuxtLink>
      </footer>
    </DocsAppShell>
  </UApp>
</template>

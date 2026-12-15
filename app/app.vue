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
        <a href="/guides#tools">{{ copy.nav.tools }}</a>
      </footer>
    </DocsAppShell>
  </UApp>
</template>

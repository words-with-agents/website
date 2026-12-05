<script setup lang="ts">
const posts = await $fetch<{ id: number; title: string }[]>('/api/posts')
</script>

<template>
  <ul>
    <li v-for="post in posts" :key="post.id">{{ post.title }}</li>
  </ul>
</template>

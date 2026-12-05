<script setup lang="ts">
const { data: posts } = await useFetch<{ id: number; title: string }[]>('/api/posts')
</script>

<template>
  <ul>
    <li v-for="post in posts" :key="post.id">{{ post.title }}</li>
  </ul>
</template>

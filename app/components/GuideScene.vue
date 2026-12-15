<script setup lang="ts">
import type { Scene } from '~/scenes'

const { scene } = defineProps<{ scene: Scene }>()
const figure = useTemplateRef('figure')
const step = ref(0)

onMounted(() => {
  const panel = figure.value!
  const lesson = panel.closest('main')!
  const sections = scene.steps.map(({ id }) => document.getElementById(id)!)
  let covered = 0

  function followReading() {
    const line = covered + Math.min((innerHeight - covered) * .35, 360)
    const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1
    step.value = atEnd ? sections.length - 1 : Math.max(0,
      sections.findLastIndex(section => section.getBoundingClientRect().top <= line))
  }

  const observer = new ResizeObserver(() => {
    covered = getComputedStyle(lesson).display === 'flex' ? panel.offsetHeight : 0
    lesson.style.setProperty('--covered', covered + 'px')
    followReading()
  })
  observer.observe(lesson)
  observer.observe(panel)
  window.addEventListener('scroll', followReading, { passive: true })
  onBeforeUnmount(() => {
    observer.disconnect()
    window.removeEventListener('scroll', followReading)
  })
})
</script>

<template>
  <figure ref="figure" class="scene" :data-step="step">
    <div class="stage blueprint">
      <component :is="scene.drawing" />
    </div>
    <figcaption>
      <ol>
        <li v-for="({ id, label }, index) in scene.steps" :key="id">
          <a :href="`#${id}`" :aria-current="index === step ? 'step' : undefined">{{ label }}</a>
        </li>
      </ol>
    </figcaption>
  </figure>
</template>

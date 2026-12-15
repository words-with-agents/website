<template>
  <svg viewBox="0 0 480 340" aria-hidden="true">
    <text x="240" y="41">Orders this quarter</text>
    <g class="ink">
      <path d="M55 265H425" />
      <path v-for="(height, i) in [118, 165, 144, 99]" :key="i"
        :d="`M${84 + i * 90} 265v-${height}h42v${height}`" :class="{ target: i === 2 }" />
    </g>
    <text v-for="(label, i) in ['North', 'South', 'East', 'West']" :key="label" :x="105 + i * 90" y="298">{{ label }}</text>
    <text class="old" x="285" y="107">48</text>
    <text class="new" x="285" y="125">42</text>
    <g class="pointer">
      <circle class="dot" r="7" />
      <path d="M0 0L45 -45H100" class="ink" />
      <text x="76" y="-57">42</text>
    </g>
    <g class="hint"><text x="103" y="77">Q3 sheet</text><text x="103" y="103">East · 42</text></g>
  </svg>
</template>

<style scoped>
  .pointer { transform: translate(336px, 137px); transition: transform .3s ease-in-out, opacity .2s ease; }
  [data-step="1"] .pointer { transform: translate(285px, 121px); }
  .target { transform-origin: 285px 265px; transition: transform .3s ease-in-out; }
  [data-step="1"] .target, [data-step="2"] .target { stroke: var(--leaf); }
  [data-step="2"] .target { transform: scaleY(.875); }
  .new, [data-step="2"] .pointer, [data-step="2"] .old { opacity: 0; }
  [data-step="2"] .new { opacity: 1; }
</style>

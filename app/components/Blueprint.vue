<script setup lang="ts">
import { figure } from '~/home.json'

function arc(r: number) {
  return `M-${r} 0a${r} ${r} 0 0 1 ${2 * r} 0`
}
</script>

<template>
  <figure class="blueprint">
    <svg viewBox="0 0 430 344" role="img" :aria-label="`${figure.center}, ringed by ${figure.labels.join(', ')}`" fill="none" stroke="currentColor" stroke-width=".92" text-anchor="middle">
      <defs>
        <pattern id="blueprint-grid" width="17" height="17" patternUnits="userSpaceOnUse" x="11" y="2"><path d="M17 0H0V17" stroke="currentColor" stroke-width=".55"/></pattern>
        <pattern id="blueprint-lines" width="4" height="4" patternTransform="rotate(42)" patternUnits="userSpaceOnUse"><path d="M0 0V4" stroke="currentColor" stroke-width="1"/></pattern>
      </defs>
      <rect width="430" height="344" fill="url(#blueprint-grid)" stroke="none" opacity=".21"/>
      <g transform="translate(215 172)">
        <g opacity=".54" stroke-width=".7">
          <path d="M-199 0H199 M0 -163V163 M-160 -150V150 H160V-150Z" stroke-dasharray="9 3 2 3"/>
          <path d="M-184 -150H184M-184 150H184M-150 -161V161M150 -161V161M-179 104L179 -104M-179 -104L179 104"/>
          <path d="M-196 -146v-8m-4 4h8m-4 296v8m-4 -4h8M196 -146v-8m-4 4h8m-4 296v8m-4 -4h8"/>
        </g>
        <circle r="150"/><circle r="146"/><circle r="140" stroke-width="6" stroke-dasharray=".7 4.187" opacity=".83"/>
        <circle r="107"/><circle r="74"/><circle r="43"/>
        <path d="M-107 0a107 107 0 0 0 214 0H74A74 74 0 0 1-74 0Z" fill="url(#blueprint-lines)" opacity=".37"/>
        <path d="M-150 0H-137M150 0H137M0 150V137M0 -150V-137" stroke-width="2"/>
        <circle r="7"/><circle r="3" fill="currentColor"/>
        <g stroke="var(--cyanotype)" stroke-width="3" paint-order="stroke" fill="currentColor" font-size="17.5">
          <g v-for="(label, i) in figure.labels" :key="label">
            <path :id="`arc-${i}`" stroke="none" fill="none" :d="arc(54 + 32 * i)" />
            <text><textPath :href="`#arc-${i}`" startOffset="50%">{{ label }}</textPath></text>
          </g>
          <text y="23" font-size="16">{{ figure.center }}</text>
        </g>
      </g>
    </svg>
    <figcaption>{{ figure.caption }}</figcaption>
  </figure>
</template>

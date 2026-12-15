<template>
  <svg viewBox="0 0 480 340" aria-hidden="true">
    <g class="ink">
      <path d="M66 91H414M66 240H414" opacity=".55" />
      <g v-for="(label, row) in ['Chat', 'Agent']" :key="label" :transform="`translate(0 ${row * 149})`">
        <text x="240" y="46" stroke="none">{{ label }}</text>
        <g v-for="(x, i) in [66, 182, 298, 414]" :key="x" :transform="`translate(${x} 91)`">
          <circle v-if="i === 0 || !row || i === 3" r="16" fill="var(--cyanotype)" />
          <rect v-else x="-14" y="-14" width="28" height="28" rx="4" fill="var(--cyanotype)" />
        </g>
      </g>
      <path class="accent" d="M375 58V124M375 207V273" />
    </g>
    <text v-for="(label, i) in ['Brief', 'Read', 'Draft', 'Send']" :key="label" :x="66 + 116 * i" y="147">{{ label }}</text>
    <circle class="dot chat" cx="66" cy="91" r="8" />
    <circle class="dot agent" cx="66" cy="240" r="8" />
    <text x="375" y="306">Your call</text>
    <g class="hint"><text x="175" y="306">Agent’s steps</text></g>
  </svg>
</template>

<style scoped>
  .chat, .agent { transition: transform .3s ease-in-out; }
  [data-step="1"] .chat { transform: translateX(116px); }
  [data-step="1"] .agent { transform: translateX(232px); }
  [data-step="2"] .chat { transform: translateX(232px); }
  [data-step="2"] .agent { transform: translateX(293px); }
</style>

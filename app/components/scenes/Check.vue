<template>
  <svg viewBox="0 0 480 340" aria-hidden="true">
    <g class="ink">
      <path d="M56 172H424" stroke-dasharray="4 7" opacity=".55" />
      <rect x="177" y="55" width="126" height="79" rx="8" />
      <path d="M240 134V224M215 224H265" />
      <rect x="342" y="132" width="96" height="80" rx="8" />
    </g>
    <text x="240" y="35">Price list</text>
    <text x="240" y="102">135</text>
    <g class="hint"><text x="90" y="240">Draft</text><text x="390" y="240">Quote</text></g>
    <g class="price">
      <rect x="44" y="143" width="92" height="58" fill="var(--cyanotype)" rx="8" stroke="var(--leaf)" stroke-width="2" />
      <text class="old" x="90" y="179">120</text>
      <text class="new" x="90" y="179">135</text>
    </g>
    <g class="mismatch"><path d="M229 161L251 183M229 183L251 161" class="accent" /></g>
    <path class="match accent" d="M226 172L237 183L255 158" fill="none" />
    <text class="old" x="240" y="298">120 ≠ 135</text>
    <text class="new" x="240" y="298">135 = 135</text>
  </svg>
</template>

<style scoped>
  .price { transition: transform .3s ease-in-out; }
  .mismatch, .match, .new, [data-step="2"] .old { opacity: 0; }
  [data-step="1"] .price { transform: translateX(83px); }
  [data-step="1"] .mismatch, [data-step="2"] .match,
  [data-step="2"] .new { opacity: 1; }
  [data-step="2"] .price { transform: translateX(300px); }
</style>

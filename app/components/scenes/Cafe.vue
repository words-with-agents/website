<template>
  <svg viewBox="0 0 480 340" aria-hidden="true">
    <g class="ink">
      <path d="M54 282H426M84 282V117H396V282M71 117L98 62H382L409 117Z" />
      <path v-for="n in 9" :key="`arc-${n}`" :d="`M${71 + (n - 1) * 338 / 9} 117a18.78 18 0 0 0 37.56 0`" />
      <path v-for="n in 8" :key="n" :d="`M${98 + n * 284 / 9} 62L${71 + n * 338 / 9} 117`" />
      <path d="M104 282V156H192V282M112 244H124M218 156H376V255H218Z" />
      <circle cx="148" cy="199" r="31" />
      <path d="M148 174V178M173 199H169M148 224V220M123 199H127" />
      <path d="M148 199V178" />
      <path class="accent" d="M148 199L156 185" />
      <circle cx="148" cy="199" r="3" class="dot"/>
    </g>
    <path class="accent break" d="M240 205H354" />
    <g class="single"><text x="297" y="214">08:00–18:00</text></g>
    <g class="split"><text x="297" y="194">08:00–12:00</text><text x="297" y="234">14:00–18:00</text></g>
    <text class="today" x="240" y="37">This Tuesday</text>
    <text class="later" x="240" y="37">Next Tuesday</text>
    <g class="hint"><text x="132" y="316">13:00</text>
      <text class="today" x="297" y="316">Closed for lunch</text>
      <text class="later" x="297" y="316">Open all day</text>
    </g>
  </svg>
</template>

<style scoped>
  .today, .later { transition: opacity .2s ease; }
  .break { transform-origin: 240px 205px; transform: scaleX(0); transition: transform .3s ease-in-out; }
  [data-step="1"] .break { transform: scaleX(1); }
  .split, .later, [data-step="1"] .single, [data-step="2"] .today { opacity: 0; }
  [data-step="1"] .split, [data-step="2"] .later { opacity: 1; }
  .split, .single { transition: transform .3s ease-in-out, opacity .18s ease; }
  .split { transform: translateY(10px); }
  [data-step="1"] .split { transform: translateY(0); }
  [data-step="1"] .single { transform: translateY(-10px); }
</style>

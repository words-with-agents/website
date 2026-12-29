<script setup lang="ts">
import copy from '~/home.json'
import '~/assets/styles/home.css'

useDocsSeo(copy.meta)
</script>

<template>
  <main class="home">
    <section class="hero">
      <img class="seal" src="/wwa-seal.svg" width="204" height="204" alt="The Words With Agents seal, a Llull wheel in a laurel" />
      <h1>{{ copy.hero.h1 }}</h1>
      <p class="hero-subhead">{{ copy.hero.subhead }}</p>
      <div class="hero-actions">
        <a class="button" href="#guides">{{ copy.hero.cta }}</a>
        <a :href="copy.links.chat">{{ copy.hero.chat }}</a>
      </div>
      <p class="hero-note">{{ copy.hero.note }}</p>
    </section>
    <section class="spread problem" aria-labelledby="problem-title">
      <div>
        <h2 id="problem-title">{{ copy.problem.h2 }}</h2>
        <p>{{ copy.problem.subhead }}</p>
        <p>{{ copy.problem.line }}</p>
      </div>
      <Blueprint />
    </section>
    <GuideShelf />
    <section class="spread colophon" aria-labelledby="colophon-title">
      <img
        src="/workshop.webp"
        srcset="/workshop-small.webp 1x, /workshop.webp 2x"
        loading="lazy"
        width="1100"
        height="733"
        alt="A writer at a desk with two automata. Below them, a notebook, a ruler, a stamp and a letter."
      />
      <div>
        <h2 id="colophon-title">{{ copy.colophon.heading }}</h2>
        <p>{{ copy.colophon.note }}</p>
        <p class="signature"><a href="https://github.com/onmax">{{ copy.colophon.signature }}</a></p>
        <p class="source">The tools mentioned in the guides are open source on <a :href="copy.links.tools">GitHub</a>.</p>
      </div>
    </section>
  </main>
</template>

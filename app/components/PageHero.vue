<script setup lang="ts">
defineProps<{ code: string; title: string; lead: string; light?: boolean }>()
</script>
<template>
  <section class="page-hero" :class="{ 'page-hero-light': light }"><div class="shell page-hero-inner"><div class="page-hero-top"><span>{{ code }} / HEARTH & FLOW</span><span>THE ESSENTIALS / THOUGHTFULLY DONE</span></div><div class="page-hero-body"><h1>{{ title }}</h1><p>{{ lead }}</p></div><div class="page-hero-bottom"><span>↓ SCROLL TO EXPLORE</span><span class="accent-orbit">✳</span></div></div></section>
</template>

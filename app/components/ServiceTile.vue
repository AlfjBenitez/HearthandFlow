<script setup lang="ts">
defineProps<{ service: { n: string; name: string; short: string; id: string; tag: string } }>()
</script>
<template>
  <NuxtLink :to="`/services#${service.id}`" class="service-tile"><div class="service-tile-top"><span>{{ service.n }} / 06</span><span class="tile-arrow">↗</span></div><div class="service-glyph"><span class="glyph-line glyph-line-a"/><span class="glyph-line glyph-line-b"/><span class="glyph-ring"/></div><div><p class="eyebrow">{{ service.tag }}</p><h3>{{ service.name }}</h3><p class="muted">{{ service.short }}</p></div></NuxtLink>
</template>

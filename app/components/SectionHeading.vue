<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; description?: string; light?: boolean }>()
</script>
<template>
  <div class="section-heading" :class="{ 'is-light': light }"><div><p class="eyebrow">{{ eyebrow }}</p><h2>{{ title }}</h2></div><p v-if="description" class="section-description">{{ description }}</p></div>
</template>

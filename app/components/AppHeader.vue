<script setup lang="ts">
import { site } from '~/data/site'
const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { menuOpen.value = false })
</script>
<template>
    <div class="notice-bar"><span class="shell notice-content"><span><span class="notice-dot" /> WATER. HEAT. PEACE OF MIND.</span><span>Gas emergency? Call the UK National Gas Emergency Service: <a href="tel:0800111999">0800 111 999 ↗</a></span></span></div>
    <header class="site-header">
      <div class="shell header-grid">
        <BrandMark />
        <nav class="desktop-nav" aria-label="Main navigation">
          <NuxtLink v-for="item in site.navigation" :key="item.to" :to="item.to" :class="{ current: route.path === item.to }">{{ item.label }}</NuxtLink>
        </nav>
        <NuxtLink to="/contact" class="header-cta">GET A QUOTE <span aria-hidden="true">↗</span></NuxtLink>
        <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-controls="mobile-menu" :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'" @click="menuOpen = !menuOpen"><span /><span /></button>
      </div>
      <nav v-if="menuOpen" id="mobile-menu" class="mobile-nav" aria-label="Mobile navigation">
        <NuxtLink v-for="item in site.navigation" :key="item.to" :to="item.to">{{ item.label }} <span>↗</span></NuxtLink>
        <NuxtLink to="/contact" class="mobile-feature">START AN ENQUIRY ↗</NuxtLink>
      </nav>
    </header>
</template>

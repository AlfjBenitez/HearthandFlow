<script setup lang="ts">
import { site } from '~/data/site'
const year = new Date().getFullYear()
</script>
<template>
  <footer class="footer">
    <div class="shell">
      <div class="footer-top"><div><p class="eyebrow orange">READY WHEN YOU ARE</p><h2>Let's get it<br /><em>working properly.</em></h2></div><NuxtLink class="button button-orange" to="/contact">TELL US WHAT YOU NEED <span>↗</span></NuxtLink></div>
      <div class="footer-main">
        <div class="footer-about"><BrandMark/><p>Thoughtful plumbing, heating and property care. A clear process, considered workmanship, and attention to the things that matter.</p><span class="foot-location">UNITED KINGDOM · COVERAGE CONFIRMED ON ENQUIRY</span></div>
        <div class="footer-links"><h3>EXPLORE</h3><NuxtLink v-for="item in site.navigation" :key="item.to" :to="item.to">{{ item.label }}</NuxtLink></div>
        <div class="footer-links"><h3>GET IN TOUCH</h3><NuxtLink to="/contact">Request a quote ↗</NuxtLink><a v-if="site.phone" :href="`tel:${site.phone}`">{{ site.phone }}</a><a v-if="site.email" :href="`mailto:${site.email}`">{{ site.email }}</a><span v-if="!site.phone && !site.email">Use our enquiry form to begin.</span><span>{{ site.workingHours }}</span></div>
        <div class="footer-links"><h3>IMPORTANT</h3><a href="https://www.gassaferegister.co.uk/find-an-engineer-or-check-the-register/" target="_blank" rel="noopener noreferrer">Verify Gas Safe registration ↗</a><NuxtLink to="/policies">Privacy & terms</NuxtLink><span>Gas emergency: <a class="inline-link" href="tel:0800111999">0800 111 999</a></span></div>
      </div>
      <div class="footer-bottom"><span>© {{ year }} HEARTH & FLOW. ALL RIGHTS RESERVED.</span><span>BUILT FOR THE ESSENTIALS.</span><NuxtLink to="/policies">POLICIES ↗</NuxtLink></div>
    </div>
  </footer>
</template>

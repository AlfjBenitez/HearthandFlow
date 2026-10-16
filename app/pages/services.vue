<script setup lang="ts">
import { services, questions } from '~/data/site'
usePageMeta('Services', 'Plumbing repairs, drainage, heating, gas-service enquiries, bathroom plumbing and planned property maintenance.')
const active = ref('all')
const filters = [{id:'all',name:'ALL SERVICES'},{id:'water',name:'WATER & DRAINAGE'},{id:'heat',name:'HEAT & GAS'},{id:'property',name:'PROPERTY'}]
const filtered = computed(()=>services.filter(s=>active.value==='all'||s.category===active.value))
</script>
<template>
  <main>
    <PageHero code="01" title="Everything behind a home that works." lead="A plumbing and heating service built around clear scopes, considered workmanship, and getting the essentials right." />
    <section class="service-list-section section-pad"><div class="shell"><div class="filter-bar"><span class="eyebrow">BROWSE BY NEED</span><div class="filter-controls"><button v-for="filter in filters" :key="filter.id" type="button" :class="{active:active===filter.id}" @click="active=filter.id">{{filter.name}}</button></div></div><div class="detailed-services"><article v-for="service in filtered" :key="service.id" :id="service.id" class="detailed-service"><div class="detailed-n"><span>{{service.n}}</span><span class="tiny-ring">↗</span></div><div class="detailed-body"><span class="eyebrow orange">{{service.tag}}</span><h2>{{service.name}}</h2><p>{{service.description}}</p><NuxtLink :to="`/contact?service=${encodeURIComponent(service.name)}`" class="button button-dark">ENQUIRE ABOUT THIS <span>↗</span></NuxtLink></div><ul class="detailed-list"><li v-for="item in service.scope" :key="item"><span>↗</span>{{item}}</li></ul></article></div></div></section>
    <section class="service-split-section"><div class="shell split-panel"><div><p class="eyebrow orange">IMPORTANT / UK GAS WORK</p><h2>Safety doesn't<br />have a <em>shortcut.</em></h2><p>Gas work in the UK must be carried out by engineers who are Gas Safe registered and qualified for the relevant appliance and work type. Always verify credentials. We do not publish a registration number until the business confirms one.</p><a class="text-link light" href="https://www.gassaferegister.co.uk/find-an-engineer-or-check-the-register/" target="_blank" rel="noopener noreferrer">CHECK THE OFFICIAL GAS SAFE REGISTER ↗</a></div><TechnicalDiagram/></div></section>
    <section class="faq-section section-pad"><div class="shell faq-grid"><div><p class="eyebrow orange">QUESTIONS / ANSWERED</p><h2>Before you<br /><em>get started.</em></h2><p class="muted">A few useful things about scope, pricing and safety.</p></div><div class="faq-list"><details v-for="(item,i) in questions" :key="i" class="faq-item"><summary><span><small>{{String(i+1).padStart(2,'0')}}</small>{{item.q}}</span><span class="faq-symbol">+</span></summary><p>{{item.a}}</p></details></div></div></section>
    <CallToAction/>
  </main>
</template>

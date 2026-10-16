<script setup lang="ts">
import { site, services } from '~/data/site'
usePageMeta('Contact & Quote', 'Request a plumbing, heating or gas-service quote. Describe your issue and postcode for a considered response.')
const route = useRoute()
const form = reactive({ name:'',email:'',phone:'',postcode:'',service:'',urgency:'standard',details:'',privacy:false,website:'' })
const pending = ref(false), success = ref(false), error = ref('')
onMounted(()=>{const selected=route.query.service; if(typeof selected==='string' && services.some(s=>s.name===selected)) form.service=selected})
async function submit() {
  if(pending.value)return
  error.value='';success.value=false;pending.value=true
  try {
    await $fetch('/api/enquiry',{method:'POST',body:{...form}})
    success.value=true
    Object.assign(form,{name:'',email:'',phone:'',postcode:'',service:'',urgency:'standard',details:'',privacy:false,website:''})
  } catch(e:any) {error.value=e?.data?.statusMessage || 'Your enquiry could not be sent. Please try again later.'}
  finally {pending.value=false}
}
</script>
<template>
  <main>
    <PageHero code="03" title="Tell us what's going on." lead="No jargon necessary. Just describe the job, share your location and tell us how best to reach you." />
    <section class="contact-section section-pad"><div class="shell contact-grid"><div class="contact-side"><p class="eyebrow orange">CONTACT / START HERE</p><h2>Every job starts<br />with a <em>good question.</em></h2><p>Use the form to tell us what you need. We'll review your enquiry against service coverage, capability and availability.</p><div class="contact-infos"><div><span class="contact-count">01</span><div><strong>Describe the issue</strong><span>Symptoms, approximate location and what you want to achieve.</span></div></div><div><span class="contact-count">02</span><div><strong>Include your postcode</strong><span>We confirm coverage before promising an appointment.</span></div></div><div><span class="contact-count">03</span><div><strong>We'll discuss next steps</strong><span>Any assessment, estimate or date will be confirmed directly.</span></div></div></div><div class="contact-alert"><p class="eyebrow orange">GAS LEAK? DO NOT USE THIS FORM</p><p>If you smell gas, call the UK National Gas Emergency Service immediately.</p><a href="tel:0800111999">0800 111 999 ↗</a></div><p class="contact-region">{{site.area}}</p></div>
    <div class="contact-form-card"><div class="form-card-head"><div><span class="eyebrow orange">REQUEST FORM / 001</span><h3>Let's talk about your project.</h3></div><span class="form-stamp">HF<br/>↗</span></div>
      <div v-if="success" class="form-message success" role="status"><strong>Enquiry delivered.</strong><p>Thank you. Your request was sent to the configured team inbox. Submission does not confirm an appointment.</p><button type="button" @click="success=false">SEND ANOTHER ENQUIRY ↗</button></div>
      <form v-else @submit.prevent="submit" class="enquiry-form"><div class="form-row"><label>Your name <span>*</span><input v-model.trim="form.name" name="name" required minlength="2" maxlength="100" autocomplete="name" placeholder="Full name"/></label><label>Email address <span>*</span><input v-model.trim="form.email" name="email" type="email" required maxlength="160" autocomplete="email" placeholder="you@example.com"/></label></div><div class="form-row"><label>Phone number <input v-model.trim="form.phone" name="phone" maxlength="40" autocomplete="tel" placeholder="Optional"/></label><label>Property postcode <span>*</span><input v-model.trim="form.postcode" name="postcode" required maxlength="20" autocomplete="postal-code" placeholder="e.g. SW1A 1AA"/></label></div><label>What do you need help with? <span>*</span><select v-model="form.service" required><option value="" disabled>Select a service</option><option v-for="item in services" :key="item.id" :value="item.name">{{item.name}}</option><option>Something else</option></select></label><fieldset class="urgency-options"><legend>How urgent is the request?</legend><label><input v-model="form.urgency" type="radio" value="standard"/>Standard enquiry</label><label><input v-model="form.urgency" type="radio" value="soon"/>Time sensitive</label></fieldset><label>Tell us about it <span>*</span><textarea v-model.trim="form.details" name="details" required minlength="10" maxlength="3000" rows="5" placeholder="What's happening, and anything you've already noticed..."></textarea></label><label class="checkbox-row"><input v-model="form.privacy" type="checkbox" required/><span>I agree to the use of my details to respond to this enquiry, as described in the <NuxtLink to="/policies">privacy notice</NuxtLink>.</span></label><label class="visually-hidden" aria-hidden="true">Website <input v-model="form.website" tabindex="-1" autocomplete="off"/></label><p v-if="error" class="form-error" role="alert">{{error}}</p><button class="button button-orange submit-button" type="submit" :disabled="pending">{{ pending?'SENDING...':'SEND ENQUIRY'}} <span>↗</span></button><p class="form-fineprint">Please don't send payment card data or sensitive personal information. This form is not an emergency service or a confirmed booking.</p></form>
    </div></div></section>
    <CallToAction/>
  </main>
</template>

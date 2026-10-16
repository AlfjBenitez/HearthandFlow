<script setup lang="ts">
usePageMeta('Make a Payment', 'Securely pay an agreed Hearth & Flow invoice by card or Bacs Direct Debit using Stripe Checkout.')
const form = reactive({ amount: '', reference: '', email: '' })
const pending = ref(false), error = ref('')
const route = useRoute()
const cancelled = computed(() => route.query.status === 'cancelled')
async function startCheckout() {
  if (pending.value) return
  pending.value = true
  error.value = ''
  try {
    const result = await $fetch<{ url: string }>('/api/stripe', { method: 'POST', body: { ...form } })
    if (!result.url.startsWith('https://checkout.stripe.com/')) throw new Error('Invalid checkout URL')
    await navigateTo(result.url, { external: true })
  } catch (e: any) {
    error.value = e?.data?.statusMessage || 'Unable to create checkout. Please confirm your details or contact the team.'
  } finally {
    pending.value = false
  }
}
</script>
<template>
  <main>
    <PageHero code="04" title="A straightforward way to settle up." lead="Secure payment for an agreed invoice, deposit or service. Have your reference and confirmed amount ready before proceeding." />
    <section class="payment-section section-pad"><div class="shell pay-grid"><div class="payment-card"><div class="form-card-head"><div><p class="eyebrow orange">PAYMENT PORTAL / 001</p><h2>Make a payment.</h2></div><div class="payment-lock">↗<small>STRIPE<br/>HOSTED</small></div></div><div v-if="cancelled" class="form-message">Checkout was cancelled. No payment is confirmed. You can start again below.</div><form @submit.prevent="startCheckout" class="enquiry-form"><div class="form-row"><label>Amount in GBP <span>*</span><div class="input-prefix"><span>£</span><input v-model="form.amount" required inputmode="decimal" placeholder="0.00"/></div></label><label>Payment reference <span>*</span><input v-model.trim="form.reference" required minlength="2" maxlength="120" placeholder="Invoice / job reference"/></label></div><label>Email for payment correspondence <span>*</span><input v-model.trim="form.email" type="email" required maxlength="200" placeholder="you@example.com"/></label><p class="form-fineprint">Payments are for amounts agreed with the business, not a quote-generation tool. Stripe Checkout offers card and Bacs Direct Debit automatically. Bacs is available up to £10,000 and can remain pending after Checkout. Larger amounts continue by card.</p><p v-if="error" class="form-error" role="alert">{{error}}</p><button class="button button-orange submit-button" :disabled="pending" type="submit">{{pending?'CONNECTING...':'CONTINUE TO SECURE CHECKOUT'}} <span>↗</span></button></form></div><aside class="payment-aside"><div class="payment-aside-upper"><p class="eyebrow orange">BEFORE YOU PAY</p><h2>A few things<br /><em>worth knowing.</em></h2><div class="aside-steps"><div><span>01</span><p>Only pay using a reference and amount supplied or confirmed directly by the business.</p></div><div><span>02</span><p>Card information and bank details are collected by Stripe—not stored on this website.</p></div><div><span>03</span><p>Bacs Direct Debit can take a few business days to clear. Keep your receipt and reference.</p></div></div></div><div class="aside-help"><h3>Need a hand?</h3><p>Not sure what to pay, or missing a reference?</p><NuxtLink to="/contact" class="text-link">CONTACT THE TEAM ↗</NuxtLink></div></aside></div></section>
    <CallToAction/>
  </main>
</template>

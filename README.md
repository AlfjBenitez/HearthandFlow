# Hearth & Flow — Plumbing, Heating & Gas

**Complete six-page Nuxt 4 source website** · Brand direction: functional luxury / considered craftsmanship.

**Design preview:** Open `preview.html` as a static homepage excerpt (not a functioning replacement for Nuxt).

## What is in the project?

- `app/pages/index.vue` — craftsmanship-led homepage, restrained hero photography, services, process, gas-emergency panel, FAQs, CTA.
- `app/pages/services.vue` — six detailed services with client-side category filtering.
- `app/pages/about.vue` — brand story, values and who the business supports.
- `app/pages/contact.vue` — validated, responsive job-enquiry form.
- `app/pages/pay.vue` — customer-entered agreed invoice payment. Stripe Checkout offers card and Bacs Direct Debit.
- `app/pages/policies.vue` — draft privacy, terms, payments, cancellations and gas-safety policies.
- `app/pages/pay/success.vue` — additional payment-status return route (NOT one of the six main navigation pages).
- `app/data/site.ts` — main editable brand details, service descriptions and navigation.
- `public/images/hero-craft.webp` — bundled original cinematic craftsmanship photo (no external image dependency).

## Run locally

```sh
cd ~/Stripes/HearthAndFlow
pnpm install
cp .env.example .env
pnpm dev
```

Open `http://localhost:3000`, then test with `pnpm build` before deploying.

## Connect the enquiry form

The contact form uses the Resend HTTP API server-side. Supply:

```env
NUXT_RESEND_API_KEY=re_...
NUXT_CONTACT_TO_EMAIL=bookings@your-verified-domain.example
NUXT_CONTACT_FROM_EMAIL="Hearth & Flow <enquiries@your-verified-domain.example>"
```

Verify the *sending* domain with Resend. When not configured, the form returns HTTP 503 and **does not pretend to send enquiries**. Never expose these credentials in client-side variables. There is a honeypot field, but production should also enable durable per-IP rate limiting, spam protection and monitoring in the hosting platform.

## Stripe payment setup

```env
NUXT_STRIPE_SECRET_KEY=sk_test_...
```

That secret key is the only Stripe setting. Checkout and the return-status lookup both live in `server/api/stripe.ts`. The pay form collects the amount, reference and email, then Stripe Checkout offers **card** and **Bacs Direct Debit**. Bacs is included automatically for amounts up to £10,000; above that, Checkout continues with card only. Enable both methods on the Stripe account. Return and cancel URLs use the same site origin as the payment page, so local testing needs HTTPS or `localhost`.

**IMPORTANT — this payment module is an integration starter, not live invoice accounting.** It does not store a webhook or an invoice ledger. Before live payments: reconcile Checkout sessions against server-owned invoices, prevent customers from underpaying user-chosen amounts, and handle disputes, refunds and Bacs payments that stay pending. Do **not** regard a redirect as paid. Keep Stripe in test mode until this is complete.

## Legal and business launch checklist

- **Name:** Hearth & Flow is a creative proposal; complete UK company name / trade mark / domain clearance before adopting it commercially. No name availability is guaranteed.
- Confirm exact phone, email, office, service postcodes, trading name, legal company name, registration number and working hours in `app/data/site.ts`.
- **Gas Safe:** In the UK it is illegal for an unregistered person to carry out regulated gas work. Independently verify the business and **each engineer** for the actual classes of work. Do not publish a Gas Safe logo, gas-registration number or claims until verified. Official register: https://www.gassaferegister.co.uk/ .
- **Gas emergencies:** The prominent `0800 111 999` number is the public **National Gas Emergency Service in Great Britain**, NOT a Hearth & Flow number. Ensure copy suits your actual territory.
- These policies are **draft templates**. Obtain legal approval, particularly cancellation rights, consumer terms and data protection; insert a legal entity and controller contact before use.
- The site does not claim 24/7 availability, awards, customer counts, reviews, success rates or qualifications without confirmation.
- Test on mobile, keyboard and screen readers; check form deliverability and Stripe test cards and bank methods before go-live.

## Deployment

Nuxt 4 server routes work on hosts that support Nuxt/Nitro serverless APIs (e.g. Vercel). Do not statically export this project if you need the contact and Stripe server APIs.

## Visual approach

The single original photographic asset is used only for a hero and one editorial moment, with most other visual richness produced using type, spacing, a custom inline SVG plumbing diagram, ruled grids and architectural cards. The result avoids dense stock-photo grids.

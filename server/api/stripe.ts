import Stripe from 'stripe'
import type { H3Event } from 'h3'

const BACS_LIMIT_PENCE = 1_000_000

function stripeClient(event: H3Event) {
  const key = useRuntimeConfig(event).stripeSecretKey
  if (!key || !key.startsWith('sk_')) {
    throw createError({ statusCode: 503, statusMessage: 'Secure payments are not configured on this deployment.' })
  }
  return new Stripe(key)
}

function returnOrigin(event: H3Event) {
  const url = getRequestURL(event)
  const local = url.protocol === 'http:' && (url.hostname === 'localhost' || url.hostname === '127.0.0.1')
  if (url.protocol !== 'https:' && !local) {
    throw createError({ statusCode: 503, statusMessage: 'Checkout must be started over HTTPS.' })
  }
  return url.origin
}

function bacsUnavailable(error: unknown) {
  const stripeError = error as { code?: string, message?: string }
  const message = `${stripeError.code ?? ''} ${stripeError.message ?? ''}`.toLowerCase()
  return message.includes('bacs')
}

async function openCheckout(event: H3Event) {
  const body = await readBody<{ amount?: string | number, reference?: string, email?: string } | null>(event)
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid payment request.' })
  }
  const rawAmount = String(body.amount ?? '').trim()
  if (!/^\d{1,6}(?:\.\d{1,2})?$/.test(rawAmount)) {
    throw createError({ statusCode: 400, statusMessage: 'Enter a GBP amount with at most two decimal places.' })
  }
  const [whole, decimal = ''] = rawAmount.split('.')
  const pence = Number(whole) * 100 + Number(decimal.padEnd(2, '0'))
  if (!Number.isSafeInteger(pence) || pence < 100 || pence > 10_000_000) {
    throw createError({ statusCode: 400, statusMessage: 'Amount must be between £1 and £100,000.' })
  }
  const reference = typeof body.reference === 'string' ? body.reference.trim() : ''
  if (reference.length < 2 || reference.length > 120 || /[\r\n<>]/.test(reference)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a valid reference from an agreed invoice.' })
  }
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Provide a valid email address.' })
  }

  const includeBacs = pence <= BACS_LIMIT_PENCE
  const origin = returnOrigin(event)
  const metadata = { reference }
  const params: Stripe.Checkout.SessionCreateParams = {
    mode: 'payment',
    client_reference_id: reference,
    customer_email: email,
    line_items: [{
      quantity: 1,
      price_data: {
        currency: 'gbp',
        unit_amount: pence,
        product_data: {
          name: 'Hearth & Flow — agreed service payment',
          description: `Invoice / job reference: ${reference}`
        }
      }
    }],
    metadata,
    payment_intent_data: { metadata },
    success_url: `${origin}/pay/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/pay?status=cancelled`,
    payment_method_types: includeBacs ? ['card', 'bacs_debit'] : ['card'],
    ...(includeBacs ? { customer_creation: 'always' as const } : {})
  }

  const stripe = stripeClient(event)
  try {
    const session = await stripe.checkout.sessions.create(params)
    if (!session.url) throw createError({ statusCode: 502, statusMessage: 'Checkout URL unavailable.' })
    return { url: session.url }
  } catch (error: any) {
    if (error?.statusCode) throw error
    if (includeBacs && bacsUnavailable(error)) {
      try {
        const cardParams: Stripe.Checkout.SessionCreateParams = { ...params, payment_method_types: ['card'] }
        delete cardParams.customer_creation
        const session = await stripe.checkout.sessions.create(cardParams)
        if (!session.url) throw createError({ statusCode: 502, statusMessage: 'Checkout URL unavailable.' })
        return { url: session.url }
      } catch (cardError: any) {
        if (cardError?.statusCode) throw cardError
        console.error('Stripe session creation failed:', cardError?.type ?? 'UnknownStripeError')
        throw createError({ statusCode: 502, statusMessage: 'Could not start Stripe Checkout. Please contact the business.' })
      }
    }
    console.error('Stripe session creation failed:', error?.type ?? 'UnknownStripeError')
    throw createError({ statusCode: 502, statusMessage: 'Could not start Stripe Checkout. Please contact the business.' })
  }
}

async function readSession(event: H3Event) {
  const query = getQuery(event)
  const id = typeof query.session_id === 'string' ? query.session_id : ''
  if (!/^cs_(test|live)_[a-zA-Z0-9]+$/.test(id) || id.length > 250) {
    throw createError({ statusCode: 400, statusMessage: 'A valid Checkout session identifier is required.' })
  }
  try {
    const session = await stripeClient(event).checkout.sessions.retrieve(id)
    return {
      checkoutStatus: session.status ?? 'unknown',
      paymentStatus: session.payment_status,
      amount: session.amount_total ?? 0,
      currency: session.currency,
      reference: session.client_reference_id ?? session.metadata?.reference ?? ''
    }
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'Checkout session not found.' })
  }
}

export default defineEventHandler(async (event) => {
  if (event.method === 'POST') return openCheckout(event)
  if (event.method === 'GET') return readSession(event)
  throw createError({ statusCode: 405, statusMessage: 'Method not allowed.' })
})

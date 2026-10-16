export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Hearth & Flow | Plumbing, Heating & Gas',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#121a1b' },
        { property: 'og:image', content: '/images/og-cover.jpg' },
        { name: 'description', content: 'Thoughtful plumbing, heating and gas services for homes and properties. Tell Hearth & Flow what needs attention and request a tailored quote.' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap' }
      ]
    }
  },
  runtimeConfig: {
    stripeSecretKey: '',
    resendApiKey: '',
    contactToEmail: '',
    contactFromEmail: ''
  }
})


export default defineNuxtConfig({
  compatibilityDate: '2026-12-18',

  devtools: {
    enabled: true,
  },

  modules: [
    '@nuxt/ui',
    '@nuxtjs/color-mode',
  ],

  css: ['~/assets/css/main.css'],

  colorMode: {
    classSuffix: '',
    preference: 'light',
    fallback: 'light',
  },

  app: {
    head: {
      title: 'Stackora — Build Better. Launch Faster.',
      meta: [
        {
          name: 'description',
          content:
            'Discover quality templates, UI kits, and developer resources for your next project.',
        },
      ],
    },
  },
})

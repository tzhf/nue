// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ['~/assets/css/tailwind.css'],
  modules: ['@nuxtjs/color-mode', '@nuxt/icon'],

  vite: {
    plugins: [tailwindcss()]
  },

  icon: {
    mode: 'css',
    cssLayer: 'base',
    size: '1.25rem',
    customCollections: [
      {
        prefix: 'local',
        dir: './assets/icons'
      }
    ]
  }
})

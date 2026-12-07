// Hasan Amin — profil pribadi (Nuxt 3 + Tailwind).
// Hosting statis di GitHub Pages project site:
// https://hasan000amin.github.io/hasan-profile/  (baseURL '/hasan-profile/').
const SITE_URL = 'https://hasan000amin.github.io/hasan-profile'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: true,
  app: {
    baseURL: '/hasan-profile/',
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Hasan Amin, S.T., M.Sc. — Fullstack Developer & Lecturer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'color-scheme', content: 'dark' },
        {
          name: 'description',
          content:
            'Hasan Amin, S.T., M.Sc. — Fullstack Developer with 10+ years of experience in web development, IoT, and system security. Lecturer at Universitas Pamulang, Remote Developer at PT. Sinergi Sarana Teknologi.'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Hasan Amin — Fullstack Developer' },
        { property: 'og:title', content: 'Hasan Amin, S.T., M.Sc. — Fullstack Developer & Lecturer' },
        {
          property: 'og:description',
          content:
            'Fullstack Developer with 10+ years of experience in web development, IoT, and system security. Lecturer at Universitas Pamulang, Remote Developer at PT. Sinergi Sarana Teknologi.'
        },
        { property: 'og:image', content: `${SITE_URL}/profile.jpg` },
        { property: 'og:url', content: `${SITE_URL}/` },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:image', content: `${SITE_URL}/profile.jpg` }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/hasan-profile/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap'
        }
      ]
    }
  },
  css: ['~/assets/css/main.css'],
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n'],
  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    // Deteksi bahasa browser DIMATIKAN: kunjungan pertama selalu Inggris.
    detectBrowserLanguage: false,
    // baseUrl HANYA origin: useLocaleHead sudah menambahkan baseURL
    // '/hasan-profile/' ke path saat membangun URL hreflang.
    baseUrl: 'https://hasan000amin.github.io',
    langDir: 'locales',
    lazy: true,
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'id', language: 'id-ID', name: 'Bahasa Indonesia', file: 'id.json' }
    ]
  },
  tailwindcss: {
    configPath: 'tailwind.config.js',
    // File CSS utama sudah dimuat lewat `css` di atas; jangan injeksi
    // file default modul supaya direktif Tailwind tidak ganda.
    cssPath: false,
    exposeConfig: false,
    viewer: false
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
 '/profil', '/karya', '/pengajaran', '/kontak',
        '/id', '/id/profil', '/id/karya', '/id/pengajaran', '/id/kontak'
      ]
    }
  }
})

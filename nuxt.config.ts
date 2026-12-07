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
      htmlAttrs: { lang: 'id' },
      title: 'Hasan Amin, S.T., M.Sc. — Fullstack Developer & Dosen',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'color-scheme', content: 'dark' },
        {
          name: 'description',
          content:
            'Hasan Amin, S.T., M.Sc. — Fullstack Developer 10+ tahun di web development, IoT, dan keamanan sistem. Dosen di Universitas Pamulang, Remote Developer di PT. Sinergi Sarana Teknologi.'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Hasan Amin — Fullstack Developer' },
        { property: 'og:title', content: 'Hasan Amin, S.T., M.Sc. — Fullstack Developer & Dosen' },
        {
          property: 'og:description',
          content:
            'Fullstack Developer 10+ tahun di web development, IoT, dan keamanan sistem. Dosen Universitas Pamulang, Remote Developer PT. Sinergi Sarana Teknologi.'
        },
        { property: 'og:image', content: `${SITE_URL}/profile.jpg` },
        { property: 'og:url', content: `${SITE_URL}/` },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:image', content: `${SITE_URL}/profile.jpg` }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Hasan Amin',
            honorificSuffix: 'S.T., M.Sc.',
            jobTitle: 'Fullstack Developer, Senior Software Developer, Dosen, Network Specialist',
            url: `${SITE_URL}/`,
            image: `${SITE_URL}/profile.jpg`,
            email: 'hasan0amin@gmail.com',
            address: { '@type': 'PostalAddress', addressLocality: 'Bandung', addressRegion: 'Jawa Barat', addressCountry: 'ID' },
            worksFor: [
              { '@type': 'Organization', name: 'Universitas Pamulang' },
              { '@type': 'Organization', name: 'PT. Sinergi Sarana Teknologi' }
            ],
            sameAs: [
              'https://blog.hasanamin.my.id/',
              'https://github.com/hasan000amin',
              'https://www.linkedin.com/in/hasan0amin/',
              'https://www.instagram.com/hasan8amin/',
              'https://www.tiktok.com/@hasan000amin',
              'https://scholar.google.co.id/citations?user=3y2ASAEAAAAJ&hl=id'
            ]
          })
        }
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
  modules: ['@nuxtjs/tailwindcss'],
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
      routes: ['/', '/profil', '/karya', '/pengajaran', '/kontak']
    }
  }
})

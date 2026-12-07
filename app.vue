<template>
  <div class="min-h-screen bg-slate-950 font-sans text-slate-100">
    <NuxtLoadingIndicator color="#22d3ee" :height="3" :throttle="0" />
    <SiteHeader />
    <main class="pt-16">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
const SITE = 'https://hasan000amin.github.io/hasan-profile'
const { t, locale } = useI18n()

useHead({
  meta: [
    { name: 'theme-color', content: '#020617' }
  ]
})

// hreflang + <html lang> mengikuti locale aktif.
const i18nHead = useLocaleHead()
useHead(() => ({
  htmlAttrs: {
    lang: i18nHead.value.htmlAttrs?.lang || locale.value
  },
  link: [...(i18nHead.value.link || [])],
  meta: [...(i18nHead.value.meta || [])]
}))

// JSON-LD Person mengikuti locale (jobTitle diterjemahkan).
useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Hasan Amin',
        honorificSuffix: 'S.T., M.Sc.',
        jobTitle: t('tagline'),
        url: locale.value === 'id' ? `${SITE}/id/` : `${SITE}/`,
        image: `${SITE}/profile.jpg`,
        email: 'hasan0amin@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bandung',
          addressRegion: locale.value === 'id' ? 'Jawa Barat' : 'West Java',
          addressCountry: 'ID'
        },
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
  ]
}))
</script>

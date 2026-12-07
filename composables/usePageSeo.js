// SEO per-halaman yang sadar locale (EN default, ID di /id/*).
// Dipakai semua halaman: title/description/OG/canonical mengikuti bahasa
// aktif, dan selalu memakai $t agar teks ikut locale saat prerender.
const SITE = 'https://hasan000amin.github.io/hasan-profile'

export function usePageSeo({ path, titleKey, descKey }) {
  const { t, locale } = useI18n()

  const url = computed(() => {
    if (path === '/') return locale.value === 'id' ? `${SITE}/id/` : `${SITE}/`
    return locale.value === 'id' ? `${SITE}/id${path}/` : `${SITE}${path}/`
  })

  useSeoMeta({
    title: () => t(titleKey),
    description: () => t(descKey),
    ogTitle: () => t(titleKey),
    ogDescription: () => t(descKey),
    ogUrl: () => url.value,
    ogType: 'website'
  })
  useHead(() => ({
    link: [{ rel: 'canonical', href: url.value }]
  }))
}

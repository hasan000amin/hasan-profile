<template>
  <div class="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
    <SectionHead
      code="kontak"
      title="Kontak"
      subtitle="Silakan hubungi untuk kolaborasi, penelitian, pengajaran, atau sekadar berdiskusi soal teknologi."
    />

    <div class="grid gap-6 lg:grid-cols-2">
      <!-- Email -->
      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
        <p class="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">// email</p>
        <p class="mt-4 break-all font-mono text-xl font-bold text-slate-100 sm:text-2xl">{{ profile.email }}</p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a
            :href="`mailto:${profile.email}`"
            class="rounded-lg bg-cyan-400 px-5 py-3 font-mono text-sm font-bold text-slate-950 transition hover:bg-cyan-300 hover:shadow-glow"
          >
            Kirim Email →
          </a>
          <button
            class="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-5 py-3 font-mono text-sm font-bold text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-300"
            @click="copyEmail"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4">
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path stroke-linecap="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            {{ copied ? 'Tersalin ✓' : 'Salin Alamat' }}
          </button>
        </div>
        <p v-if="copied" class="mt-3 font-mono text-xs text-green-400">Alamat email disalin ke clipboard.</p>
      </div>

      <!-- Lokasi -->
      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
        <p class="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">// lokasi</p>
        <p class="mt-4 flex items-start gap-3 text-xl font-bold text-slate-100">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mt-1 h-6 w-6 shrink-0 text-cyan-400">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 21s-7-5.1-7-11a7 7 0 1 1 14 0c0 5.9-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {{ profile.location }}
        </p>
        <p class="mt-3 leading-relaxed text-slate-400">
          Berbasis di Bandung, Jawa Barat. Bekerja remote untuk PT. Sinergi Sarana Teknologi dan mengajar di Universitas Pamulang.
        </p>
      </div>
    </div>

    <!-- Sosial -->
    <section class="mt-12">
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">// find_me — sosial</h3>
      <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <a
          v-for="s in profile.socials"
          :key="s.label"
          :href="s.href"
          target="_blank"
          rel="noopener"
          class="card-lift flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5"
        >
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-950 text-cyan-300">
            <BrandIcon :name="s.icon" class="h-5 w-5 fill-current" />
          </span>
          <span class="min-w-0">
            <span class="block font-bold text-slate-100">{{ s.label }}</span>
            <span class="block truncate font-mono text-xs text-slate-500">{{ s.handle }}</span>
          </span>
          <span class="ml-auto shrink-0 font-mono text-sm text-slate-500">↗</span>
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { profile } from '~/utils/profile'

const SITE = 'https://hasan000amin.github.io/hasan-profile'

useSeoMeta({
  title: 'Kontak — Hasan Amin, S.T., M.Sc.',
  description: `Hubungi Hasan Amin di ${profile.email}. Berbasis di ${profile.location}. Tersedia juga di GitHub, LinkedIn, Instagram, TikTok, dan Google Scholar.`,
  ogTitle: 'Kontak — Hasan Amin, S.T., M.Sc.',
  ogDescription: `Hubungi Hasan Amin di ${profile.email}. Berbasis di ${profile.location}.`,
  ogUrl: `${SITE}/kontak/`,
  ogType: 'website'
})
useHead({
  link: [{ rel: 'canonical', href: `${SITE}/kontak/` }]
})

const copied = ref(false)
let copyTimer

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
  } catch {
    // Fallback: pilih teks lewat prompt bila clipboard API tidak tersedia
    window.prompt('Salin alamat email:', profile.email)
    return
  }
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 2500)
}

onUnmounted(() => clearTimeout(copyTimer))
</script>

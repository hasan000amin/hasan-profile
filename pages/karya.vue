<template>
  <div class="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
    <SectionHead
      code="karya"
      title="Karya"
      subtitle="Aplikasi sistem informasi, publikasi ilmiah, penelitian, dan pengabdian masyarakat."
    />

    <!-- Aplikasi -->
    <section>
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">// aplikasi — sistem informasi</h3>
      <div class="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article v-for="app in apps" :key="app.name" class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div class="flex items-start justify-between">
            <span class="rounded-md bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">{{ app.tag }}</span>
            <span class="font-mono text-xs text-amber-400">{{ app.year }}</span>
          </div>
          <h4 class="mt-4 text-lg font-bold text-slate-100">{{ app.name }}</h4>
          <p class="mt-2 text-sm leading-relaxed text-slate-400">
            Sistem informasi {{ app.name.replace('SIM ', '').toLowerCase() }} untuk kebutuhan akademik dan operasional kampus.
          </p>
          <p class="mt-4 font-mono text-xs text-slate-500">status: <span class="text-green-400">● deployed</span></p>
        </article>
      </div>
    </section>

    <!-- Publikasi -->
    <section class="mt-16">
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">// publikasi ilmiah</h3>
      <p class="mt-3 font-mono text-sm text-slate-400">
        Google Scholar — <span class="text-cyan-300">{{ scholar.citations }} sitasi</span> · h-index
        <span class="text-cyan-300">{{ scholar.hIndex }}</span>
        <a
          href="https://scholar.google.co.id/citations?user=3y2ASAEAAAAJ&hl=id"
          target="_blank"
          rel="noopener"
          class="ml-2 text-cyan-300 underline decoration-cyan-400/40 hover:text-cyan-200"
        >
          Lihat profil Scholar ↗
        </a>
      </p>
      <div class="mt-5 space-y-4">
        <article
          v-for="(pub, i) in publications"
          :key="pub.title"
          class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-6"
        >
          <div class="flex flex-wrap items-start justify-between gap-2">
            <span class="font-mono text-xs text-slate-500">pub_0{{ i + 1 }}</span>
            <span class="flex items-center gap-2">
              <span v-if="pub.badge" class="rounded-full bg-amber-400/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-300">{{ pub.badge }}</span>
              <span class="font-mono text-xs text-amber-300">{{ pub.year }}</span>
            </span>
          </div>
          <h4 class="mt-3 font-bold leading-snug text-slate-100">{{ pub.title }}</h4>
          <p class="mt-2 font-mono text-xs text-cyan-300">{{ pub.journal }}</p>
          <p class="mt-1 text-sm text-slate-400">{{ pub.authors }}</p>
          <p class="mt-3 font-mono text-xs text-slate-500">
            dikutip <span class="text-slate-300">{{ pub.citations }}×</span>
          </p>
        </article>
      </div>
    </section>

    <!-- Penelitian -->
    <section class="mt-16">
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">// penelitian</h3>
      <div class="mt-5 space-y-4">
        <article v-for="item in research" :key="item.title" class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="rounded-md bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">{{ item.type }}</span>
            <span class="font-mono text-xs text-amber-300">{{ item.year }}</span>
          </div>
          <h4 class="mt-3 font-bold leading-snug text-slate-100">{{ item.title }}</h4>
        </article>
      </div>
    </section>

    <!-- PKM -->
    <section class="mt-16">
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">// pengabdian masyarakat (PKM)</h3>
      <div class="mt-5 space-y-4">
        <article v-for="item in pkm" :key="item.title" class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-6">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="rounded-md bg-amber-400/10 px-2.5 py-1 font-mono text-xs font-bold text-amber-300">{{ item.type }}</span>
            <span class="font-mono text-xs text-amber-300">{{ item.year }}</span>
          </div>
          <h4 class="mt-3 font-bold leading-snug text-slate-100">{{ item.title }}</h4>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { apps, publications, scholar, research, pkm } from '~/utils/profile'

const SITE = 'https://hasan000amin.github.io/hasan-profile'

useSeoMeta({
  title: 'Karya — Hasan Amin, S.T., M.Sc.',
  description:
    'Aplikasi sistem informasi (SIM Perpustakaan, Praktikum, Stock, Repository, Fuel Management, Wisuda), publikasi ilmiah, penelitian, dan pengabdian masyarakat oleh Hasan Amin.',
  ogTitle: 'Karya — Hasan Amin, S.T., M.Sc.',
  ogDescription:
    'Aplikasi sistem informasi, publikasi ilmiah, penelitian, dan pengabdian masyarakat oleh Hasan Amin.',
  ogUrl: `${SITE}/karya/`,
  ogType: 'website'
})
useHead({
  link: [{ rel: 'canonical', href: `${SITE}/karya/` }]
})
</script>

<template>
  <div>
    <!-- Latar Three.js: jaringan partikel + model atom (client-only) -->
    <ClientOnly>
      <PageThree variant="atom" />
    </ClientOnly>
    <div class="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
    <SectionHead
      :code="$t('teaching.code')"
      :title="$t('teaching.title')"
      :subtitle="$t('teaching.subtitle')"
    />

    <!-- Mata kuliah -->
    <section>
      <div class="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-lg font-bold text-slate-100">{{ $t('teaching.program') }}</h3>
          <span class="rounded-md bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">{{ $t('teaching.semester') }}</span>
        </div>
        <div class="mt-6 grid gap-4 sm:grid-cols-2">
          <article v-for="item in teaching" :key="item.key" class="card-lift rounded-xl border border-slate-800 bg-slate-950 p-5">
            <div class="flex items-center justify-between gap-3">
              <h4 class="font-bold text-slate-100">{{ $t(`teaching.courses.${item.key}`) }}</h4>
              <span class="shrink-0 rounded-md bg-amber-400/10 px-2.5 py-1 font-mono text-xs font-bold text-amber-300">
                {{ item.sks }} {{ $t('teaching.credits') }}
              </span>
            </div>
            <p class="mt-2 font-mono text-xs text-slate-500">class {{ $t(`teaching.courses.${item.key}`).toLowerCase().replace(/[^a-z0-9]+/g, '_') }}.py — ready</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Pelatihan -->
    <section class="mt-16">
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">{{ $t('teaching.trainingTitle') }}</h3>
      <ol class="relative mt-8 space-y-6 border-l-2 border-slate-800 pl-8">
        <li v-for="item in trainings" :key="item.title" class="relative">
          <span class="absolute -left-[37px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-amber-400 bg-slate-950" />
          <div class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="font-bold text-slate-100">{{ item.title }}</h4>
              <span class="font-mono text-xs text-amber-300">{{ item.year }}</span>
            </div>
            <p class="mt-1 font-mono text-sm text-cyan-300">{{ item.org }}</p>
          </div>
        </li>
      </ol>
    </section>

    <!-- CTA -->
    <section class="mt-16">
      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
        <p class="font-mono text-sm text-cyan-400">{{ $t('teaching.ctaComment') }}</p>
        <p class="mx-auto mt-3 max-w-xl text-slate-400">
          {{ $t('teaching.ctaText') }}
        </p>
        <NuxtLink
          :to="localePath('/kontak')"
          class="mt-6 inline-block rounded-lg bg-cyan-400 px-6 py-3 font-mono text-sm font-bold text-slate-950 transition hover:bg-cyan-300 hover:shadow-glow"
        >
          {{ $t('teaching.ctaButton') }}
        </NuxtLink>
      </div>
    </section>
    </div>
  </div>
</template>

<script setup>
import { teaching, trainings } from '~/utils/profile'

const localePath = useLocalePath()

usePageSeo({ path: '/pengajaran', titleKey: 'teaching.seoTitle', descKey: 'teaching.seoDescription' })
</script>

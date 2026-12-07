<template>
  <div>
    <!-- ============ HERO ============ -->
    <section class="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14">
      <!-- Latar Three.js: jaringan partikel + polyhedron (client-only) -->
      <ClientOnly>
        <HeroThree />
      </ClientOnly>
      <!-- Overlay gelap tipis supaya teks tetap terbaca -->
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/25 to-slate-950/90" aria-hidden="true" />
      <div class="relative z-10">
      <!-- Jendela terminal -->
      <div class="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-glow">
        <!-- Title bar -->
        <div class="flex items-center gap-2 border-b border-slate-800 bg-slate-900 px-4 py-3">
          <span class="h-3 w-3 rounded-full bg-red-500" />
          <span class="h-3 w-3 rounded-full bg-amber-400" />
          <span class="h-3 w-3 rounded-full bg-green-500" />
          <span class="ml-3 font-mono text-xs text-slate-400">hasan@dev: ~/profil</span>
          <span class="ml-auto hidden items-center gap-1.5 rounded-full border border-green-500/40 bg-green-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-green-400 sm:inline-flex">
            <span class="status-dot inline-block h-1.5 w-1.5 rounded-full bg-green-400" />
            STATUS: ONLINE
          </span>
        </div>

        <div class="grid gap-8 p-6 sm:p-8 md:grid-cols-[auto_1fr] md:gap-10">
          <!-- Foto profil -->
          <div class="mx-auto md:mx-0">
            <div class="relative">
              <img
                :src="profileImg"
                alt="Foto profil Hasan Amin"
                width="460"
                height="460"
                class="h-44 w-44 rounded-2xl border-2 border-cyan-400/60 object-cover shadow-glow sm:h-52 sm:w-52"
              />
              <span class="absolute -bottom-2 -right-2 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] font-bold text-amber-400">LVL 10+</span>
            </div>
            <p class="mt-4 text-center font-mono text-xs text-slate-500 md:text-left">
              <span class="text-cyan-400">$</span> whoami<br />
              <span class="text-slate-300">→ hasan-amin</span>
            </p>
          </div>

          <!-- Teks hero -->
          <div>
            <p class="font-mono text-sm text-cyan-400">Halo, saya</p>
            <h1 class="mt-2 text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl lg:text-6xl">
              Hasan Amin<span class="text-cyan-400">,</span> S.T., M.Sc.
            </h1>
            <p class="mt-4 font-mono text-lg text-slate-300 sm:text-xl">
              <span class="text-amber-400">$</span> cat peran.txt<br />
              <span class="type-caret text-cyan-300">{{ typedRole }}</span>
            </p>
            <p class="mt-5 max-w-2xl leading-relaxed text-slate-400">
              {{ profile.shortBio }}
            </p>

            <div class="mt-7 flex flex-wrap items-center gap-3">
              <NuxtLink
                to="/kontak"
                class="rounded-lg bg-cyan-400 px-5 py-3 font-mono text-sm font-bold text-slate-950 transition hover:bg-cyan-300 hover:shadow-glow"
              >
                ./hubungi
              </NuxtLink>
              <NuxtLink
                to="/karya"
                class="rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 font-mono text-sm font-bold text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-300"
              >
                Lihat Karya →
              </NuxtLink>
              <span class="inline-flex items-center gap-1.5 rounded-full border border-green-500/40 bg-green-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-green-400 sm:hidden">
                <span class="status-dot inline-block h-1.5 w-1.5 rounded-full bg-green-400" />
                STATUS: ONLINE
              </span>
            </div>

            <!-- Sosial -->
            <div class="mt-7 flex flex-wrap gap-2">
              <a
                v-for="s in profile.socials"
                :key="s.label"
                :href="s.href"
                target="_blank"
                rel="noopener"
                :aria-label="s.label"
                class="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 font-mono text-xs text-slate-400 transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <BrandIcon :name="s.icon" class="h-4 w-4 fill-current" />
                {{ s.label }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Statistik -->
      <div class="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div
          v-for="stat in profile.stats"
          :key="stat.label"
          class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-5 text-center"
        >
          <p class="font-mono text-3xl font-extrabold text-cyan-300">{{ stat.value }}</p>
          <p class="mt-1 font-mono text-xs uppercase tracking-wider text-slate-400">{{ stat.label }}</p>
        </div>
      </div>
      </div>
    </section>

    <!-- ============ KEAHLIAN SINGKAT ============ -->
    <section class="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <SectionHead
        code="skills --top"
        title="Keahlian Utama"
        subtitle="Stack yang dipakai sehari-hari — dari jaringan dan server sampai aplikasi web dan mobile."
      />
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="skill in coreSkills"
          :key="skill"
          class="card-lift flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-5 py-4"
        >
          <span class="font-mono text-sm font-semibold text-slate-200">{{ skill }}</span>
          <span class="font-mono text-xs text-amber-400">★</span>
        </div>
      </div>
      <div class="mt-6">
        <NuxtLink to="/profil" class="font-mono text-sm font-semibold text-cyan-300 hover:text-cyan-200">
          Lihat semua skill &amp; XP bar →
        </NuxtLink>
      </div>
    </section>

    <!-- ============ KARYA UNGGULAN ============ -->
    <section class="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <SectionHead
        code="ls ./karya"
        title="Karya Unggulan"
        subtitle="Sistem informasi yang dibangun untuk kampus dan organisasi — dari perpustakaan sampai wisuda."
      />
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="app in apps.slice(0, 3)"
          :key="app.name"
          class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-6"
        >
          <div class="flex items-start justify-between">
            <span class="rounded-md bg-cyan-400/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">{{ app.tag }}</span>
            <span class="font-mono text-xs text-amber-400">{{ app.year }}</span>
          </div>
          <h3 class="mt-4 text-lg font-bold text-slate-100">{{ app.name }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-400">
            Sistem informasi {{ app.name.replace('SIM ', '').toLowerCase() }} untuk kebutuhan akademik dan operasional kampus.
          </p>
        </article>
      </div>
      <div class="mt-6">
        <NuxtLink to="/karya" class="font-mono text-sm font-semibold text-cyan-300 hover:text-cyan-200">
          Semua karya &amp; publikasi →
        </NuxtLink>
      </div>
    </section>

    <!-- ============ CTA ============ -->
    <section class="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div class="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-slate-900 to-slate-900/60 p-8 text-center sm:p-10">
        <p class="font-mono text-sm text-cyan-400">// open_to_work = true</p>
        <h2 class="mt-3 text-2xl font-extrabold text-slate-100 sm:text-3xl">Punya proyek atau kolaborasi?</h2>
        <p class="mx-auto mt-3 max-w-xl text-slate-400">
          Saya terbuka untuk kolaborasi pengembangan aplikasi, penelitian, dan pengajaran.
        </p>
        <NuxtLink
          to="/kontak"
          class="mt-6 inline-block rounded-lg bg-cyan-400 px-6 py-3 font-mono text-sm font-bold text-slate-950 transition hover:bg-cyan-300 hover:shadow-glow"
        >
          Hubungi Saya →
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { profile, coreSkills, apps } from '~/utils/profile'
import profileImg from '~/assets/profile.jpg'

const SITE = 'https://hasan000amin.github.io/hasan-profile'

useSeoMeta({
  title: 'Hasan Amin, S.T., M.Sc. — Fullstack Developer & Dosen',
  description: profile.shortBio,
  ogTitle: 'Hasan Amin, S.T., M.Sc. — Fullstack Developer & Dosen',
  ogDescription: profile.shortBio,
  ogUrl: `${SITE}/`,
  ogType: 'website'
})
useHead({
  link: [{ rel: 'canonical', href: `${SITE}/` }]
})

// Animasi ketik peran (client-side saja)
const typedRole = ref(profile.roles[0])
const roles = profile.roles

onMounted(() => {
  let roleIdx = 0
  let charIdx = roles[0].length
  let deleting = true
  let timer

  const tick = () => {
    const current = roles[roleIdx]
    if (deleting) {
      charIdx -= 1
      if (charIdx <= 0) {
        deleting = false
        roleIdx = (roleIdx + 1) % roles.length
        timer = setTimeout(tick, 350)
        return
      }
      timer = setTimeout(tick, 45)
    } else {
      charIdx += 1
      if (charIdx >= roles[roleIdx].length) {
        deleting = true
        timer = setTimeout(tick, 1800)
        return
      }
      timer = setTimeout(tick, 70)
    }
    typedRole.value = current.slice(0, charIdx)
  }
  timer = setTimeout(tick, 1800)
  onUnmounted(() => clearTimeout(timer))
})
</script>

<template>
  <div>
    <!-- Latar Three.js: jaringan partikel + torus knot (client-only) -->
    <ClientOnly>
      <PageThree variant="torusknot" />
    </ClientOnly>
    <div class="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
    <SectionHead
      :code="$t('profile.code')"
      :title="$t('profile.title')"
      :subtitle="$t('profile.subtitle')"
    />

    <!-- Bio -->
    <section class="grid gap-8 lg:grid-cols-[auto_1fr]">
      <img
        :src="profileImg"
        :alt="$t('photoAlt')"
        width="460"
        height="460"
        class="mx-auto h-56 w-56 rounded-2xl border-2 border-cyan-400/60 object-cover shadow-glow lg:mx-0"
      />
      <div>
        <h3 class="text-2xl font-extrabold text-slate-100">Hasan Amin, S.T., M.Sc.</h3>
        <p class="mt-1 font-mono text-sm text-cyan-300">{{ $t('tagline') }}</p>
        <p class="mt-4 leading-relaxed text-slate-400">{{ $t('fullBio') }}</p>
        <dl class="mt-6 grid gap-3 sm:grid-cols-2">
          <div class="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
            <dt class="font-mono text-xs uppercase tracking-wider text-slate-500">{{ $t('profile.email') }}</dt>
            <dd class="mt-1 font-mono text-sm text-slate-200">{{ profile.email }}</dd>
          </div>
          <div class="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
            <dt class="font-mono text-xs uppercase tracking-wider text-slate-500">{{ $t('profile.locationLabel') }}</dt>
            <dd class="mt-1 font-mono text-sm text-slate-200">{{ $t('location') }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Pendidikan -->
    <section class="mt-16">
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">{{ $t('profile.eduTitle') }}</h3>
      <div class="mt-5 grid gap-4 md:grid-cols-2">
        <article v-for="edu in education" :key="edu.key" class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-6">
          <p class="font-mono text-xs text-cyan-300">{{ edu.period }}</p>
          <h4 class="mt-2 text-lg font-bold text-slate-100">{{ $t('educationDegrees.' + edu.key) }}</h4>
          <p class="mt-1 text-slate-400">{{ edu.school }}</p>
          <p class="mt-2 font-mono text-xs text-slate-500">{{ $t(`educationNotes.${edu.key}`) }}</p>
        </article>
      </div>
    </section>

    <!-- Pengalaman — quest log -->
    <section class="mt-16">
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">{{ $t('profile.questTitle') }}</h3>
      <ol class="relative mt-8 space-y-8 border-l-2 border-slate-800 pl-8">
        <li v-for="job in experience" :key="job.key" class="relative">
          <span class="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-400 bg-slate-950">
            <span class="h-2 w-2 rounded-full" :class="job.status === 'active' ? 'bg-green-400' : 'bg-cyan-400'" />
          </span>
          <div class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-6">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="text-lg font-bold text-slate-100">{{ $t(`experience.${job.key}.role`) }}</h4>
              <span class="rounded-md bg-slate-800 px-2.5 py-1 font-mono text-xs text-amber-300">{{ $t('experiencePeriods.' + job.key) }}</span>
            </div>
            <p class="mt-1 font-mono text-sm text-cyan-300">{{ job.org }}</p>
            <p class="mt-3 text-sm leading-relaxed text-slate-400">{{ $t(`experience.${job.key}.desc`) }}</p>
            <p class="mt-3 font-mono text-xs" :class="job.status === 'active' ? 'text-green-400' : 'text-slate-500'">
              {{ job.status === 'active' ? $t('profile.questActive') : $t('profile.questDone') }}
            </p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Sertifikasi — achievement -->
    <section class="mt-16">
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">{{ $t('profile.certTitle') }}</h3>
      <div class="mt-5 grid gap-4 md:grid-cols-3">
        <article
          v-for="cert in certifications"
          :key="cert.key"
          class="card-lift rounded-xl border border-slate-800 bg-slate-900 p-6 text-center"
        >
          <p class="text-3xl">🏆</p>
          <span
            class="mt-3 inline-block rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
            :class="
              cert.level === 'Legendary'
                ? 'border-amber-400/50 bg-amber-400/10 text-amber-300'
                : cert.level === 'Epic'
                  ? 'border-cyan-400/50 bg-cyan-400/10 text-cyan-300'
                  : 'border-slate-600 bg-slate-800 text-slate-300'
            "
          >
            {{ cert.level }}
          </span>
          <h4 class="mt-3 font-bold leading-snug text-slate-100">{{ $t(`certs.${cert.key}`) }}</h4>
          <p class="mt-1 text-sm text-slate-400">{{ cert.issuer }}</p>
          <p class="mt-2 font-mono text-xs text-slate-500">{{ cert.year }}</p>
        </article>
      </div>
    </section>

    <!-- Organisasi & penghargaan -->
    <section class="mt-16 grid gap-4 md:grid-cols-2">
      <div class="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">{{ $t('profile.orgTitle') }}</h3>
        <ul class="mt-4 space-y-3">
          <li v-for="org in organizations" :key="org.key" class="text-sm leading-relaxed text-slate-300">
            <span class="font-semibold text-slate-100">{{ $t(`orgs.${org.key}`) }}</span>
            <span class="text-slate-500"> — {{ org.org }}, </span>
            <span class="font-mono text-xs text-amber-300">{{ org.year }}</span>
          </li>
        </ul>
      </div>
      <div class="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">{{ $t('profile.awardTitle') }}</h3>
        <ul class="mt-4 space-y-3">
          <li v-for="award in awards" :key="award.key" class="text-sm leading-relaxed text-slate-300">
            <span class="font-semibold text-slate-100">{{ $t(`awards.${award.key}`) }}</span>
            <span class="text-slate-500"> — {{ $t(`awardOrgs.${award.key}`) }}, </span>
            <span class="font-mono text-xs text-amber-300">{{ award.year }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- Keahlian -->
    <section class="mt-16">
      <h3 class="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">{{ $t('profile.skillsTitle') }}</h3>
      <div class="mt-6 grid gap-8 lg:grid-cols-3">
        <div class="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h4 class="font-mono text-sm font-bold text-cyan-300">Frontend</h4>
          <div class="mt-4 space-y-4">
            <SkillBar v-for="s in skills.frontend" :key="s.name" :skill="s" />
          </div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h4 class="font-mono text-sm font-bold text-cyan-300">Backend</h4>
          <div class="mt-4 space-y-4">
            <SkillBar v-for="s in skills.backend" :key="s.name" :skill="s" />
          </div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h4 class="font-mono text-sm font-bold text-cyan-300">Database &amp; Tools</h4>
          <div class="mt-4 space-y-4">
            <SkillBar v-for="s in skills.databaseTools" :key="s.name" :skill="s" />
          </div>
        </div>
      </div>

      <h4 class="mt-10 font-mono text-sm font-bold text-cyan-300">{{ $t('profile.coreSkillsTitle') }}</h4>
      <div class="mt-4 flex flex-wrap gap-2">
        <span
          v-for="skill in coreSkills"
          :key="skill"
          class="rounded-full border border-slate-700 bg-slate-900 px-3.5 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/60 hover:text-cyan-300"
        >
          {{ skill }}
        </span>
      </div>
    </section>
    </div>
  </div>
</template>

<script setup>
import { profile, education, experience, certifications, organizations, awards, skills } from '~/utils/profile'
import profileImg from '~/assets/profile.jpg'

const { tm } = useI18n()
const coreSkills = computed(() => tm('coreSkills'))

usePageSeo({ path: '/profil', titleKey: 'profile.seoTitle', descKey: 'profile.seoDescription' })
</script>

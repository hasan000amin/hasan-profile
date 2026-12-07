<template>
  <footer class="relative z-10 border-t border-slate-800 bg-slate-950">
    <div class="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
      <div>
        <p class="font-mono text-lg font-bold text-slate-100">
          <span class="text-cyan-400">~/</span>hasan-amin<span class="text-amber-400">_</span>
        </p>
        <p class="mt-3 text-sm leading-relaxed text-slate-400">
          Hasan Amin, S.T., M.Sc.<br />
          {{ $t('footer.roles') }}
        </p>
        <p class="mt-3 font-mono text-xs text-slate-500">{{ $t('location') }}</p>
      </div>

      <div>
        <p class="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">{{ $t('footer.nav') }}</p>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="item in links" :key="item.to">
            <NuxtLink :to="localePath(item.to)" class="text-slate-400 transition hover:text-cyan-300">{{ $t(item.labelKey) }}</NuxtLink>
          </li>
          <li>
            <a href="https://blog.hasanamin.my.id/" target="_blank" rel="noopener" class="text-slate-400 transition hover:text-cyan-300">Blog ↗</a>
          </li>
        </ul>
      </div>

      <div>
        <p class="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">{{ $t('footer.social') }}</p>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="s in socials" :key="s.label">
            <a :href="s.href" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-slate-400 transition hover:text-cyan-300">
              <BrandIcon :name="s.icon" class="h-4 w-4 fill-current" />
              {{ s.label }}
              <span class="font-mono text-xs text-slate-500">{{ s.handle }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-slate-800/70">
      <p class="mx-auto max-w-6xl px-4 py-5 text-center font-mono text-xs text-slate-500 sm:px-6">
        © 2026 Hasan Amin, S.T., M.Sc. — {{ $t('footer.built') }}
      </p>
    </div>
  </footer>
</template>

<script setup>
import { profile } from '~/utils/profile'

const localePath = useLocalePath()
const socials = profile.socials
const links = [
  { to: '/', labelKey: 'nav.home' },
  { to: '/profil', labelKey: 'nav.profile' },
  { to: '/karya', labelKey: 'nav.work' },
  { to: '/pengajaran', labelKey: 'nav.teaching' },
  { to: '/kontak', labelKey: 'nav.contact' }
]
</script>

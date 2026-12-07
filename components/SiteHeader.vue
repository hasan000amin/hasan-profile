<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
      <NuxtLink :to="localePath('/')" class="font-mono text-lg font-bold tracking-tight text-slate-100">
        <span class="text-cyan-400">~/</span>hasan-amin<span class="text-amber-400">_</span>
      </NuxtLink>

      <!-- Desktop -->
      <nav class="hidden items-center gap-1 md:flex" :aria-label="$t('nav.ariaMain')">
        <NuxtLink
          v-for="item in links"
          :key="item.to"
          :to="localePath(item.to)"
          class="rounded-md px-3 py-2 font-mono text-sm text-slate-400 transition hover:bg-slate-900 hover:text-cyan-300"
          active-class="!text-cyan-300 !bg-slate-900"
        >
          {{ $t(item.labelKey) }}
        </NuxtLink>
        <a
          href="https://blog.hasanamin.my.id/"
          target="_blank"
          rel="noopener"
          class="rounded-md px-3 py-2 font-mono text-sm text-slate-400 transition hover:bg-slate-900 hover:text-cyan-300"
        >
          Blog ↗
        </a>
        <NuxtLink
          :to="localePath('/kontak')"
          class="ml-2 rounded-lg bg-cyan-400 px-4 py-2 font-mono text-sm font-bold text-slate-950 transition hover:bg-cyan-300 hover:shadow-glow"
        >
          {{ $t('nav.cta') }}
        </NuxtLink>
        <!-- Switcher bahasa -->
        <div class="ml-3 flex items-center rounded-lg border border-slate-700 bg-slate-900 p-0.5 font-mono text-xs font-bold" role="group" aria-label="Language">
          <NuxtLink
            :to="switchLocalePath('en')"
            class="rounded-md px-2.5 py-1.5 transition"
            :class="locale === 'en' ? 'bg-cyan-400 text-slate-950' : 'text-slate-400 hover:text-cyan-300'"
            :aria-current="locale === 'en' ? 'true' : undefined"
          >
            EN
          </NuxtLink>
          <NuxtLink
            :to="switchLocalePath('id')"
            class="rounded-md px-2.5 py-1.5 transition"
            :class="locale === 'id' ? 'bg-cyan-400 text-slate-950' : 'text-slate-400 hover:text-cyan-300'"
            :aria-current="locale === 'id' ? 'true' : undefined"
          >
            ID
          </NuxtLink>
        </div>
      </nav>

      <!-- Mobile -->
      <div class="flex items-center gap-2 md:hidden">
        <!-- Switcher bahasa (mobile) -->
        <div class="flex items-center rounded-lg border border-slate-700 bg-slate-900 p-0.5 font-mono text-xs font-bold" role="group" aria-label="Language">
          <NuxtLink
            :to="switchLocalePath('en')"
            class="rounded-md px-2.5 py-1.5 transition"
            :class="locale === 'en' ? 'bg-cyan-400 text-slate-950' : 'text-slate-400 hover:text-cyan-300'"
            :aria-current="locale === 'en' ? 'true' : undefined"
          >
            EN
          </NuxtLink>
          <NuxtLink
            :to="switchLocalePath('id')"
            class="rounded-md px-2.5 py-1.5 transition"
            :class="locale === 'id' ? 'bg-cyan-400 text-slate-950' : 'text-slate-400 hover:text-cyan-300'"
            :aria-current="locale === 'id' ? 'true' : undefined"
          >
            ID
          </NuxtLink>
        </div>
        <button
          class="inline-flex items-center justify-center rounded-md p-2 text-slate-300 hover:bg-slate-900"
          :aria-expanded="open"
          :aria-label="$t('nav.ariaMenu')"
          @click="open = !open"
        >
          <svg v-if="!open" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-6 w-6">
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-6 w-6">
            <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Panel mobile -->
    <nav v-if="open" class="border-t border-slate-800 bg-slate-950 px-4 pb-4 pt-2 md:hidden" :aria-label="$t('nav.ariaMobile')">
      <NuxtLink
        v-for="item in links"
        :key="item.to"
        :to="localePath(item.to)"
        class="block rounded-md px-3 py-2.5 font-mono text-sm text-slate-300 hover:bg-slate-900 hover:text-cyan-300"
        active-class="!text-cyan-300 !bg-slate-900"
        @click="open = false"
      >
        {{ $t(item.labelKey) }}
      </NuxtLink>
      <a
        href="https://blog.hasanamin.my.id/"
        target="_blank"
        rel="noopener"
        class="block rounded-md px-3 py-2.5 font-mono text-sm text-slate-300 hover:bg-slate-900 hover:text-cyan-300"
      >
        Blog ↗
      </a>
      <NuxtLink
        :to="localePath('/kontak')"
        class="mt-2 block rounded-lg bg-cyan-400 px-4 py-2.5 text-center font-mono text-sm font-bold text-slate-950"
        @click="open = false"
      >
        {{ $t('nav.cta') }}
      </NuxtLink>
    </nav>
  </header>
</template>

<script setup>
const open = ref(false)
const { locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const links = [
  { to: '/', labelKey: 'nav.home' },
  { to: '/profil', labelKey: 'nav.profile' },
  { to: '/karya', labelKey: 'nav.work' },
  { to: '/pengajaran', labelKey: 'nav.teaching' },
  { to: '/kontak', labelKey: 'nav.contact' }
]

// Tutup menu mobile setiap kali rute berubah
const route = useRoute()
watch(
  () => route.path,
  () => {
    open.value = false
  }
)
</script>

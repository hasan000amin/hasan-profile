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
useHead({
  meta: [
    { name: 'theme-color', content: '#020617' }
  ]
})
</script>

<template>
  <div class="mb-10">
    <p class="font-mono text-sm font-semibold text-cyan-400">// {{ code }}</p>
    <h2 class="mt-2 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">{{ title }}</h2>
    <p v-if="subtitle" class="mt-3 max-w-2xl leading-relaxed text-slate-400">{{ subtitle }}</p>
  </div>
</template>

<script setup>
defineProps({
  code: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' }
})
</script>

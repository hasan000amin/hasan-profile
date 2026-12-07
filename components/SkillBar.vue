<template>
  <div>
    <div class="mb-1.5 flex items-center justify-between">
      <span class="font-mono text-sm text-slate-300">{{ skill.name }}</span>
      <span class="font-mono text-xs text-cyan-300">LVL {{ skill.level }}</span>
    </div>
    <div class="h-2 overflow-hidden rounded-full bg-slate-800">
      <div
        class="h-full rounded-full bg-gradient-to-r from-cyan-500 to-cyan-300 transition-all duration-700"
        :style="{ width: skill.level + '%' }"
      />
    </div>
  </div>
</template>

<script setup>
defineProps({
  skill: { type: Object, required: true }
})
</script>

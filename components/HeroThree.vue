<template>
  <!-- Canvas latar hero (Three.js). pointer-events none agar tombol/link
       hero tetap bisa diklik; interaksi mouse didengar di section hero.
       Dirender client-only: WebGL tidak pernah jalan saat prerender. -->
  <div ref="containerRef" class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true" />
</template>

<script setup>
import { createNetworkScene } from '~/utils/networkScene'

const props = defineProps({
  density: { type: String, default: 'full' }
})

const containerRef = ref(null)
let destroy = null

onMounted(() => {
  const container = containerRef.value
  if (!container) return
  const hero = container.parentElement
  try {
    destroy = createNetworkScene(container, hero, { density: props.density })
  } catch (e) {
    /* lapisan dekoratif: jangan pernah merusak halaman */
  }
})

onBeforeUnmount(() => {
  if (destroy) destroy()
})
</script>

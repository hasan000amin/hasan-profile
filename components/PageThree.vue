<template>
  <!-- Canvas latar 3D sepenuh viewport (Three.js) untuk halaman selain
       Beranda. Fixed di belakang konten (z-0), pointer-events none agar
       semua tombol/link tetap bisa diklik. Dirender client-only: WebGL
       tidak pernah jalan saat prerender. -->
  <div ref="containerRef" class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true" />
</template>

<script setup>
import { createNetworkScene } from '~/utils/networkScene'

const props = defineProps({
  variant: { type: String, default: 'network' },
  density: { type: String, default: 'low' }
})

const containerRef = ref(null)
let destroy = null

onMounted(() => {
  const container = containerRef.value
  if (!container) return
  try {
    destroy = createNetworkScene(container, window, {
      variant: props.variant,
      density: props.density
    })
  } catch (e) {
    /* lapisan dekoratif: jangan pernah merusak halaman */
  }
})

onBeforeUnmount(() => {
  if (destroy) destroy()
})
</script>

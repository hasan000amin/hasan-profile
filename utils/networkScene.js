import * as THREE from 'three'

/* Latar hero: jaringan partikel interaktif ("network") + satu wireframe
   polyhedron yang berputar pelan. Cocok untuk Network Specialist.
   Dekoratif saja — tidak pernah boleh merusak halaman.
   Dipanggil client-only dari onMounted; aman untuk SSR/prerender. */
export function createNetworkScene(container, hero, opts = {}) {
  const density = opts.density === 'low' ? 'low' : 'full'
  const COUNT = density === 'low' ? 70 : 150
  const WITH_POLY = density !== 'low'
  const LINK_DIST = 1.9
  const MAX_EDGES = 600
  const BOUNDS = { x: 8, y: 4.2, zMin: -2.5, zMax: 0.5 }

  if (!container) return () => {}

  const reduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
  } catch (e) {
    // WebGL tidak tersedia: sembunyikan canvas diam-diam.
    container.style.display = 'none'
    return () => {}
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setClearColor(0x000000, 0)
  container.appendChild(renderer.domElement)
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.display = 'block'

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)
  camera.position.set(0, 0, 11)

  /* Random deterministik: tampilan sama di setiap load. */
  let seed = 20261207
  function rnd() {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  function softDot() {
    const c = document.createElement('canvas')
    c.width = 64
    c.height = 64
    const g = c.getContext('2d')
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, 'rgba(255,255,255,1)')
    grad.addColorStop(0.4, 'rgba(255,255,255,.7)')
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad
    g.fillRect(0, 0, 64, 64)
    return new THREE.CanvasTexture(c)
  }
  const dotTex = softDot()

  /* ---- Partikel ---- */
  const positions = new Float32Array(COUNT * 3)
  const colors = new Float32Array(COUNT * 3)
  const offsets = new Float32Array(COUNT * 3) // dorongan kursor (di-lerp)
  const base = []
  const vel = []
  const palette = [new THREE.Color(0x22d3ee), new THREE.Color(0x67e8f9), new THREE.Color(0xa5f3fc)]
  const amber = new THREE.Color(0xfbbf24)
  for (let i = 0; i < COUNT; i++) {
    const x = (rnd() * 2 - 1) * BOUNDS.x
    const y = (rnd() * 2 - 1) * BOUNDS.y
    const z = BOUNDS.zMin + rnd() * (BOUNDS.zMax - BOUNDS.zMin)
    base.push({ x, y, z })
    vel.push({
      x: (rnd() - 0.5) * 0.14,
      y: (rnd() - 0.5) * 0.11,
      z: (rnd() - 0.5) * 0.05
    })
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
    const col = rnd() < 0.1 ? amber : palette[Math.floor(rnd() * palette.length)]
    colors[i * 3] = col.r
    colors[i * 3 + 1] = col.g
    colors[i * 3 + 2] = col.b
  }
  const pointsGeo = new THREE.BufferGeometry()
  pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const pointsMat = new THREE.PointsMaterial({
    size: 0.13,
    map: dotTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    sizeAttenuation: true
  })
  const points = new THREE.Points(pointsGeo, pointsMat)
  scene.add(points)

  /* ---- Garis penghubung (pasangan yang dekat saat init) ---- */
  const edges = []
  for (let i = 0; i < COUNT && edges.length < MAX_EDGES; i++) {
    for (let j = i + 1; j < COUNT && edges.length < MAX_EDGES; j++) {
      const dx = base[i].x - base[j].x
      const dy = base[i].y - base[j].y
      const dz = base[i].z - base[j].z
      if (dx * dx + dy * dy + dz * dz < LINK_DIST * LINK_DIST) edges.push([i, j])
    }
  }
  const linePos = new Float32Array(edges.length * 6)
  const lineGeo = new THREE.BufferGeometry()
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3))
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })
  const lines = new THREE.LineSegments(lineGeo, lineMat)
  scene.add(lines)

  function syncLines() {
    for (let e = 0; e < edges.length; e++) {
      const a = edges[e][0]
      const b = edges[e][1]
      const o = e * 6
      linePos[o] = positions[a * 3]
      linePos[o + 1] = positions[a * 3 + 1]
      linePos[o + 2] = positions[a * 3 + 2]
      linePos[o + 3] = positions[b * 3]
      linePos[o + 4] = positions[b * 3 + 1]
      linePos[o + 5] = positions[b * 3 + 2]
    }
    lineGeo.attributes.position.needsUpdate = true
  }

  /* ---- Polyhedron wireframe (cyan) + inti amber ---- */
  let poly = null
  let polyBaseY = 0.7
  if (WITH_POLY) {
    poly = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.5, 0),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.26 })
    )
    const core = new THREE.Mesh(
      new THREE.TetrahedronGeometry(0.7, 0),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.4 })
    )
    poly.add(core)
    poly.userData.core = core
    scene.add(poly)
  }

  /* ---- Layout responsif ---- */
  let viewW = 1
  let viewH = 1
  function layout() {
    const w = container.clientWidth || 1
    const h = container.clientHeight || 1
    if (w < 2 || h < 2) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    viewH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    viewW = viewH * camera.aspect
    if (poly) {
      if (w < 760) {
        poly.position.set(2.1, 3.1, 0)
        poly.scale.setScalar(0.72)
        polyBaseY = 3.1
      } else {
        poly.position.set(5.4, 0.7, 0)
        poly.scale.setScalar(1)
        polyBaseY = 0.7
      }
    }
    syncLines()
    if (reduced) {
      try {
        renderer.render(scene, camera)
      } catch (e) {}
    }
  }
  layout()

  /* ---- Interaksi mouse (di hero, bukan canvas) ---- */
  const mouse = { x: 0, y: 0, active: false }
  function onMouseMove(ev) {
    const r = hero.getBoundingClientRect()
    mouse.x = ((ev.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1
    mouse.y = -(((ev.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1)
    mouse.active = true
  }
  function onMouseLeave() {
    mouse.active = false
  }
  hero.addEventListener('mousemove', onMouseMove)
  hero.addEventListener('mouseleave', onMouseLeave)

  /* ---- Loop animasi (dijeda saat tab tersembunyi / hero tak terlihat) ---- */
  let alive = true
  let rafId = 0
  let heroVisible = true
  const clock = new THREE.Clock()

  function shouldRun() {
    return alive && !document.hidden && heroVisible && !reduced
  }
  function startLoop() {
    if (rafId || !shouldRun()) return
    clock.getDelta()
    rafId = requestAnimationFrame(frame)
  }
  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  }
  function updateRunning() {
    if (shouldRun()) startLoop()
    else stopLoop()
  }
  document.addEventListener('visibilitychange', updateRunning)
  let io = null
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting
        updateRunning()
      },
      { threshold: 0.02 }
    )
    io.observe(hero)
  }

  let ro = null
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(() => layout())
    ro.observe(container)
  }
  window.addEventListener('resize', layout)

  function frame() {
    if (!alive) {
      rafId = 0
      return
    }
    const dt = Math.min(clock.getDelta(), 0.05)
    const t = clock.getElapsedTime()

    /* Drift pelan + pantul di batas */
    for (let i = 0; i < COUNT; i++) {
      const b = base[i]
      const v = vel[i]
      b.x += v.x * dt
      b.y += v.y * dt
      b.z += v.z * dt
      if (b.x > BOUNDS.x || b.x < -BOUNDS.x) v.x *= -1
      if (b.y > BOUNDS.y || b.y < -BOUNDS.y) v.y *= -1
      if (b.z > BOUNDS.zMax || b.z < BOUNDS.zMin) v.z *= -1
    }

    /* Dorongan halus menjauhi kursor (di bidang z=0) */
    const mx = mouse.active ? (mouse.x * viewW) / 2 : 0
    const my = mouse.active ? (mouse.y * viewH) / 2 : 0
    for (let i = 0; i < COUNT; i++) {
      const b = base[i]
      let ox = 0
      let oy = 0
      if (mouse.active) {
        const dx = b.x - mx
        const dy = b.y - my
        const d2 = dx * dx + dy * dy
        if (d2 < 3.24 && d2 > 0.0001) {
          const d = Math.sqrt(d2)
          const f = (1 - d / 1.8) * 0.55
          ox = (dx / d) * f
          oy = (dy / d) * f
        }
      }
      const o = i * 3
      offsets[o] += (ox - offsets[o]) * 0.08
      offsets[o + 1] += (oy - offsets[o + 1]) * 0.08
      positions[o] = b.x + offsets[o]
      positions[o + 1] = b.y + offsets[o + 1]
      positions[o + 2] = b.z + Math.sin(t * 0.5 + i) * 0.05
    }
    pointsGeo.attributes.position.needsUpdate = true
    syncLines()

    /* Parallax kamera mengikuti mouse */
    const tx = mouse.active ? mouse.x * 0.7 : 0
    const ty = mouse.active ? mouse.y * 0.45 : 0
    camera.position.x += (tx - camera.position.x) * 0.04
    camera.position.y += (ty - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)

    /* Polyhedron berputar pelan + mengambang */
    if (poly) {
      poly.rotation.y += 0.0016
      poly.rotation.x += 0.0009
      poly.userData.core.rotation.y -= 0.0025
      poly.userData.core.rotation.x += 0.0018
      poly.position.y = polyBaseY + Math.sin(t * 0.4) * 0.15
    }

    try {
      renderer.render(scene, camera)
    } catch (e) {}
    rafId = shouldRun() ? requestAnimationFrame(frame) : 0
  }

  if (reduced) {
    // Satu frame statis, tanpa animasi.
    syncLines()
    try {
      renderer.render(scene, camera)
    } catch (e) {}
  } else {
    startLoop()
  }

  return function destroy() {
    alive = false
    stopLoop()
    window.removeEventListener('resize', layout)
    hero.removeEventListener('mousemove', onMouseMove)
    hero.removeEventListener('mouseleave', onMouseLeave)
    document.removeEventListener('visibilitychange', updateRunning)
    if (io) io.disconnect()
    if (ro) ro.disconnect()
    pointsGeo.dispose()
    pointsMat.dispose()
    lineGeo.dispose()
    lineMat.dispose()
    if (poly) {
      poly.userData.core.geometry.dispose()
      poly.userData.core.material.dispose()
      poly.geometry.dispose()
      poly.material.dispose()
    }
    dotTex.dispose()
    try {
      renderer.dispose()
    } catch (e) {}
    if (renderer.domElement && renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement)
    }
  }
}

import * as THREE from 'three'

/* Latar 3D: jaringan partikel interaktif ("network") + satu objek khas
   per halaman (varian). Cocok untuk Network Specialist.
   Dekoratif saja — tidak pernah boleh merusak halaman.
   Dipanggil client-only dari onMounted; aman untuk SSR/prerender.
   - variant 'network': polyhedron icosahedron (Beranda, perilaku lama).
   - variant 'torusknot': torus knot (Profil).
   - variant 'floaters': beberapa octahedron melayang (Karya).
   - variant 'atom': model atom — inti + cincin orbit (Pengajaran).
   - variant 'rings': cincin sinyal mengembang + octahedron (Kontak).
   `hero` boleh berupa elemen (mouse didengar di elemen itu) atau `window`
   (untuk canvas fixed sepenuh viewport di halaman selain Beranda). */
export function createNetworkScene(container, hero, opts = {}) {
  const density = opts.density === 'low' ? 'low' : 'full'
  const variant = opts.variant || 'network'
  const COUNT = density === 'low' ? 70 : 150
  const LINK_DIST = 1.9
  const MAX_EDGES = 600
  const BOUNDS = { x: 8, y: 4.2, zMin: -2.5, zMax: 0.5 }
  const isWindow = hero === window
  const variantSeed = { network: 0, torusknot: 1, floaters: 2, atom: 3, rings: 4 }[variant] ?? 0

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

  /* Random deterministik: tampilan sama di setiap load (beda tiap varian). */
  let seed = 20261207 + variantSeed * 7919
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

  /* ---- Objek khas per varian ----
     Setiap factory mengembalikan { place(viewW, viewH, narrow),
     update(t, dt), dispose() }. */
  function disposeGroup(group) {
    group.traverse((o) => {
      if (o.geometry) o.geometry.dispose()
      if (o.material) o.material.dispose()
    })
    scene.remove(group)
  }

  function buildNetworkPoly() {
    const poly = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.5, 0),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.26 })
    )
    const core = new THREE.Mesh(
      new THREE.TetrahedronGeometry(0.7, 0),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.4 })
    )
    poly.add(core)
    scene.add(poly)
    let baseY = 0.7
    return {
      place(_viewW, _viewH, narrow) {
        if (narrow) {
          poly.position.set(2.1, 3.1, 0)
          poly.scale.setScalar(0.72)
          baseY = 3.1
        } else {
          poly.position.set(5.4, 0.7, 0)
          poly.scale.setScalar(1)
          baseY = 0.7
        }
      },
      update(t) {
        poly.rotation.y += 0.0016
        poly.rotation.x += 0.0009
        core.rotation.y -= 0.0025
        core.rotation.x += 0.0018
        poly.position.y = baseY + Math.sin(t * 0.4) * 0.15
      },
      dispose() {
        core.geometry.dispose()
        core.material.dispose()
        poly.geometry.dispose()
        poly.material.dispose()
        scene.remove(poly)
      }
    }
  }

  function buildTorusKnot() {
    const group = new THREE.Group()
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.1, 0.34, 110, 16),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.24 })
    )
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.5, 0),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.45 })
    )
    knot.add(core)
    group.add(knot)
    scene.add(group)
    let baseY = 0
    return {
      place(viewW, viewH, narrow) {
        group.position.set(narrow ? viewW * 0.28 : viewW * 0.4, narrow ? viewH * 0.3 : viewH * 0.1, 0)
        group.scale.setScalar(narrow ? 0.62 : 1)
        baseY = group.position.y
      },
      update(t) {
        knot.rotation.y += 0.0016
        knot.rotation.z += 0.0007
        core.rotation.y -= 0.0025
        group.position.y = baseY + Math.sin(t * 0.4) * 0.15
      },
      dispose() {
        disposeGroup(group)
      }
    }
  }

  function buildFloaters() {
    const group = new THREE.Group()
    const defs = [
      { fx: 0.36, fy: 0.18, size: 0.7, color: 0x22d3ee, sp: 0.0022, ph: 0 },
      { fx: 0.43, fy: 0.0, size: 0.5, color: 0xfbbf24, sp: 0.003, ph: 1.4 },
      { fx: 0.33, fy: -0.16, size: 0.6, color: 0x67e8f9, sp: 0.0018, ph: 2.6 },
      { fx: 0.45, fy: 0.12, size: 0.42, color: 0x22d3ee, sp: 0.0026, ph: 3.8 },
      { fx: 0.3, fy: -0.04, size: 0.48, color: 0xfbbf24, sp: 0.002, ph: 5.0 }
    ]
    const items = defs.map((d) => {
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(d.size, 0),
        new THREE.MeshBasicMaterial({ color: d.color, wireframe: true, transparent: true, opacity: 0.32 })
      )
      group.add(mesh)
      return { mesh, ...d, baseX: 0, baseY: 0 }
    })
    scene.add(group)
    return {
      place(viewW, viewH, narrow) {
        group.scale.setScalar(narrow ? 0.65 : 1)
        for (const it of items) {
          it.baseX = (narrow ? it.fx * 0.75 : it.fx) * viewW
          it.baseY = narrow ? viewH * 0.28 + it.fy * viewH * 0.4 : it.fy * viewH
          it.mesh.position.set(it.baseX, it.baseY, 0)
        }
      },
      update(t) {
        for (const it of items) {
          it.mesh.rotation.y += it.sp
          it.mesh.rotation.x += it.sp * 0.6
          it.mesh.position.y = it.baseY + Math.sin(t * 0.5 + it.ph) * 0.18
        }
      },
      dispose() {
        disposeGroup(group)
      }
    }
  }

  function buildAtom() {
    const group = new THREE.Group()
    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.4 })
    )
    group.add(nucleus)
    const core = new THREE.Mesh(
      new THREE.TetrahedronGeometry(0.3, 0),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.5 })
    )
    group.add(core)
    const ringDefs = [
      { tiltX: 0.15, tiltY: 0.1, color: 0x22d3ee, speed: 0.55, phase: 0 },
      { tiltX: 1.05, tiltY: 0.5, color: 0x67e8f9, speed: 0.42, phase: 2.1 },
      { tiltX: -1.05, tiltY: -0.5, color: 0xfbbf24, speed: 0.65, phase: 4.2 }
    ]
    const rings = ringDefs.map((def) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.7, 0.014, 8, 120),
        new THREE.MeshBasicMaterial({ color: def.color, transparent: true, opacity: 0.28 })
      )
      ring.rotation.set(def.tiltX, def.tiltY, 0)
      const electron = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 12, 8),
        new THREE.MeshBasicMaterial({ color: def.color })
      )
      ring.add(electron)
      group.add(ring)
      return { ring, electron, ...def }
    })
    scene.add(group)
    let baseY = 0
    return {
      place(viewW, viewH, narrow) {
        group.position.set(narrow ? viewW * 0.28 : viewW * 0.4, narrow ? viewH * 0.3 : viewH * 0.1, 0)
        group.scale.setScalar(narrow ? 0.62 : 1)
        baseY = group.position.y
      },
      update(t) {
        nucleus.rotation.y += 0.002
        core.rotation.y -= 0.003
        core.rotation.x += 0.002
        for (const r of rings) {
          const a = t * r.speed + r.phase
          r.electron.position.set(Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0)
          r.ring.rotation.z += 0.0006
        }
        group.position.y = baseY + Math.sin(t * 0.4) * 0.12
        group.rotation.y = Math.sin(t * 0.15) * 0.08
      },
      dispose() {
        disposeGroup(group)
      }
    }
  }

  function buildRings() {
    const group = new THREE.Group()
    const center = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.5 })
    )
    group.add(center)
    const CYCLE = 4
    const ringDefs = [0, 1, 2].map((i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.02, 8, 90),
        new THREE.MeshBasicMaterial({ color: i === 2 ? 0xfbbf24 : 0x22d3ee, transparent: true, opacity: 0 })
      )
      group.add(ring)
      return { ring, offset: i * (CYCLE / 3) }
    })
    scene.add(group)
    let baseY = 0
    return {
      place(viewW, viewH, narrow) {
        group.position.set(narrow ? viewW * 0.28 : viewW * 0.4, narrow ? viewH * 0.3 : viewH * 0.1, 0)
        group.scale.setScalar(narrow ? 0.7 : 1)
        baseY = group.position.y
      },
      update(t) {
        center.rotation.y += 0.002
        center.rotation.x += 0.0012
        for (const r of ringDefs) {
          const p = ((((t + r.offset) % CYCLE) + CYCLE) % CYCLE) / CYCLE
          r.ring.scale.setScalar(0.35 + p * 1.9)
          r.ring.material.opacity = (1 - p) * 0.4
        }
        group.position.y = baseY + Math.sin(t * 0.4) * 0.12
      },
      dispose() {
        disposeGroup(group)
      }
    }
  }

  let extra = null
  if (variant === 'network') {
    if (density !== 'low') extra = buildNetworkPoly()
  } else if (variant === 'torusknot') {
    extra = buildTorusKnot()
  } else if (variant === 'floaters') {
    extra = buildFloaters()
  } else if (variant === 'atom') {
    extra = buildAtom()
  } else if (variant === 'rings') {
    extra = buildRings()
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
    if (extra) extra.place(viewW, viewH, w < 760)
    syncLines()
    if (reduced) {
      try {
        renderer.render(scene, camera)
      } catch (e) {}
    }
  }
  layout()

  /* ---- Interaksi mouse (di hero, atau di window untuk canvas fixed) ---- */
  const mouse = { x: 0, y: 0, active: false }
  function onMouseMove(ev) {
    if (isWindow) {
      mouse.x = (ev.clientX / Math.max(window.innerWidth, 1)) * 2 - 1
      mouse.y = -((ev.clientY / Math.max(window.innerHeight, 1)) * 2 - 1)
    } else {
      const r = hero.getBoundingClientRect()
      mouse.x = ((ev.clientX - r.left) / Math.max(r.width, 1)) * 2 - 1
      mouse.y = -(((ev.clientY - r.top) / Math.max(r.height, 1)) * 2 - 1)
    }
    mouse.active = true
  }
  function onMouseLeave() {
    mouse.active = false
  }
  if (isWindow) {
    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)
  } else {
    hero.addEventListener('mousemove', onMouseMove)
    hero.addEventListener('mouseleave', onMouseLeave)
  }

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
  if (!isWindow && 'IntersectionObserver' in window) {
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

    /* Objek khas varian */
    if (extra) extra.update(t, dt)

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
    if (isWindow) {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
    } else {
      hero.removeEventListener('mousemove', onMouseMove)
      hero.removeEventListener('mouseleave', onMouseLeave)
    }
    document.removeEventListener('visibilitychange', updateRunning)
    if (io) io.disconnect()
    if (ro) ro.disconnect()
    pointsGeo.dispose()
    pointsMat.dispose()
    lineGeo.dispose()
    lineMat.dispose()
    if (extra) extra.dispose()
    dotTex.dispose()
    try {
      renderer.dispose()
    } catch (e) {}
    if (renderer.domElement && renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement)
    }
  }
}

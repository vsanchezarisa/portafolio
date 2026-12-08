import { useEffect, useRef } from 'react'
import {
  Color,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector4,
  WebGLRenderer,
} from 'three'
import { getTheme, subscribeTheme, type Theme } from '../lib/theme'

/*
 * Fondo vivo:
 *  - Degradado "líquido" (fbm con domain warping) que avanza con el tiempo y el scroll.
 *  - Una cuadrícula de puntos (guiño a los datos) que se ilumina y se magnifica
 *    bajo el cursor como si fuera una lupa.
 *  - Al hacer clic, una onda expansiva deforma el degradado y enciende los puntos.
 *  - En táctil / sin ratón, la lupa pasea sola siguiendo una curva de Lissajous.
 */

const PALETTES: Record<Theme, { bg: string; c: [string, string, string, string]; dot: string; strength: number }> = {
  dark: {
    bg: '#06070c',
    c: ['#070818', '#4a38d4', '#0c86ad', '#9a2f86'],
    dot: '#c7d2fe',
    strength: 0.78,
  },
  light: {
    bg: '#f6f6f9',
    c: ['#eef0fb', '#c4c0ff', '#9fe6f3', '#ffcfbf'],
    dot: '#3730a3',
    strength: 0.85,
  },
}

const MAX_RIPPLES = 6

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uRes;        // px de dibujo
  uniform float uDpr;
  uniform vec2  uMouse;      // 0..1, y hacia arriba
  uniform float uMouseVel;
  uniform float uScroll;     // scrollY / alto de ventana
  uniform vec3  uBg;
  uniform vec3  uC0;
  uniform vec3  uC1;
  uniform vec3  uC2;
  uniform vec3  uC3;
  uniform vec3  uDot;
  uniform float uStrength;
  uniform float uDark;
  uniform vec4  uRipples[${MAX_RIPPLES}]; // xy (0..1), z inicio, w fuerza

  varying vec2 vUv;

  // --- Simplex noise 3D (Ashima Arts / Stefan Gustavson, licencia MIT) ---
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 2; i++) {
      v += a * snoise(p);
      p = p * 1.9 + vec3(1.7, 9.2, 0.0);
      a *= 0.35;
    }
    return v;
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    float aspect = uRes.x / uRes.y;
    vec2 p = vUv - 0.5;
    p.x *= aspect;
    vec2 m = uMouse - 0.5;
    m.x *= aspect;

    // Lupa: el espacio se contrae alrededor del cursor (más fuerte si se mueve rápido)
    vec2 dm = p - m;
    float d = length(dm);
    float lens = exp(-d * d * 7.0);
    p -= dm * lens * (0.035 + uMouseVel * 0.12);

    // Ondas de clic
    float rippleGlow = 0.0;
    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 r = uRipples[i];
      float age = uTime - r.z;
      if (r.w > 0.0 && age > 0.0 && age < 2.6) {
        vec2 rp = r.xy - 0.5;
        rp.x *= aspect;
        vec2 dr = p - rp;
        float ring = length(dr) - age * 0.55;
        float w = exp(-ring * ring * 90.0) * (1.0 - age / 2.6) * r.w;
        p += normalize(dr + 1e-4) * w * 0.04;
        rippleGlow += w;
      }
    }

    // Mesh gradient: manchas de color que derivan, deformadas por ruido
    float t = uTime * 0.05 + uScroll * 0.25;
    float T = uTime * 0.11 + uScroll * 0.9;
    vec2 warp = vec2(fbm(vec3(p * 0.9, t)), fbm(vec3(p * 0.9 + vec2(7.3, 2.1), t)));
    vec2 w = p + warp * 0.32;
    float ax = 0.5 * aspect;

    vec2 A = vec2(-ax * 0.75 + 0.22 * sin(T * 0.9), 0.30 + 0.14 * cos(T * 1.1));
    vec2 B = vec2( ax * 0.70 + 0.20 * cos(T * 0.7), 0.12 + 0.22 * sin(T * 0.8));
    vec2 C = vec2( 0.35 * sin(T * 0.5), -0.42 + 0.12 * cos(T * 1.3));
    vec2 D = vec2( 0.25 * cos(T * 0.6 + 1.0), 0.55 + 0.08 * sin(T));

    float bA = exp(-dot(w - A, w - A) * 2.0);
    float bB = exp(-dot(w - B, w - B) * 2.4);
    float bC = exp(-dot(w - C, w - C) * 2.0);
    float bD = exp(-dot(w - D, w - D) * 4.5);

    vec3 col = uC0;
    col = mix(col, uC1, bA);
    col = mix(col, uC2, bB * 0.9);
    col = mix(col, uC3, bC * 0.8);
    col = mix(col, mix(uC1, uC2, 0.5), bD * 0.6);
    // vetas finas para que no sea plano
    col += (snoise(vec3(w * 2.2, t * 2.0)) * 0.5) * 0.035 * (bA + bB + bC);

    // Más presencia arriba (hero) y se calma al bajar para no molestar a la lectura
    float topBias = smoothstep(-0.2, 1.0, vUv.y);
    float calm = mix(1.0, 0.6, smoothstep(0.0, 1.2, uScroll));
    float amount = uStrength * calm * mix(0.55, 1.0, topBias);
    col = mix(uBg, col, amount);

    // Cuadrícula de puntos, magnificada por la lupa
    vec2 px = gl_FragCoord.xy / uDpr;
    vec2 mpx = uMouse * uRes / uDpr;
    vec2 dpx = px - mpx;
    float dp = length(dpx);
    float spot = exp(-pow(dp / 150.0, 2.0));
    vec2 gpx = mpx + dpx * (1.0 - 0.16 * spot);
    float cellSize = 26.0;
    vec2 gv = fract(gpx / cellSize) - 0.5;
    float radius = 0.055 + 0.03 * spot + 0.05 * clamp(rippleGlow, 0.0, 1.0);
    float dotMask = 1.0 - smoothstep(radius - 0.035, radius, length(gv));
    float dotAlpha = (mix(0.07, 0.05, uDark) + spot * 0.16 + rippleGlow * 0.45) * mix(0.75, 1.0, topBias);
    col = mix(col, uDot, clamp(dotMask * dotAlpha, 0.0, 1.0));

    // Halo suave bajo el cursor
    col += uDot * spot * mix(0.004, 0.01, uDark);

    // Dithering para evitar bandas
    col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;

    gl_FragColor = vec4(col, 1.0);
  }
`

export function Background() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' })
    } catch {
      return // sin WebGL: queda el degradado CSS de respaldo
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(pixelRatio)
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const scene = new Scene()
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)

    const initial = PALETTES[getTheme()]
    const uniforms = {
      uTime: { value: 0 },
      uRes: { value: new Vector2(1, 1) },
      uDpr: { value: pixelRatio },
      uMouse: { value: new Vector2(0.7, 0.65) },
      uMouseVel: { value: 0 },
      uScroll: { value: 0 },
      uBg: { value: new Color(initial.bg) },
      uC0: { value: new Color(initial.c[0]) },
      uC1: { value: new Color(initial.c[1]) },
      uC2: { value: new Color(initial.c[2]) },
      uC3: { value: new Color(initial.c[3]) },
      uDot: { value: new Color(initial.dot) },
      uStrength: { value: initial.strength },
      uDark: { value: getTheme() === 'dark' ? 1 : 0 },
      uRipples: { value: Array.from({ length: MAX_RIPPLES }, () => new Vector4(0, 0, -10, 0)) },
    }

    const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, depthTest: false })
    const mesh = new Mesh(new PlaneGeometry(2, 2), material)
    scene.add(mesh)

    // --- Tema: interpolamos la paleta suavemente hacia el objetivo ---
    let target = PALETTES[getTheme()]
    let targetDark = getTheme() === 'dark' ? 1 : 0
    const targetColors = () => ({
      uBg: new Color(target.bg),
      uC0: new Color(target.c[0]),
      uC1: new Color(target.c[1]),
      uC2: new Color(target.c[2]),
      uC3: new Color(target.c[3]),
      uDot: new Color(target.dot),
    })
    let tc = targetColors()
    let paletteSettled = true
    const unsubscribe = subscribeTheme(() => {
      target = PALETTES[getTheme()]
      targetDark = getTheme() === 'dark' ? 1 : 0
      tc = targetColors()
      paletteSettled = false
      if (reducedMotion) {
        // sin animación: salto directo
        ;(Object.keys(tc) as (keyof typeof tc)[]).forEach((k) => uniforms[k].value.copy(tc[k]))
        uniforms.uStrength.value = target.strength
        uniforms.uDark.value = targetDark
        render()
      }
    })

    // --- Tamaño ---
    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      renderer.setSize(w, h, false)
      uniforms.uRes.value.set(w * pixelRatio, h * pixelRatio)
      uniforms.uDpr.value = pixelRatio
      if (reducedMotion) render()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    // --- Puntero ---
    const mouseTarget = new Vector2(0.7, 0.65)
    const lastMouse = new Vector2(0.7, 0.65)
    let lastPointerAt = -Infinity
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      mouseTarget.set(e.clientX / innerWidth, 1 - e.clientY / innerHeight)
      lastPointerAt = performance.now()
      if (reducedMotion) {
        uniforms.uMouse.value.copy(mouseTarget)
        render()
      }
    }
    let rippleIndex = 0
    const onPointerDown = (e: PointerEvent) => {
      const r = uniforms.uRipples.value[rippleIndex]
      r.set(e.clientX / innerWidth, 1 - e.clientY / innerHeight, uniforms.uTime.value, 1)
      rippleIndex = (rippleIndex + 1) % MAX_RIPPLES
    }
    const onScroll = () => {
      uniforms.uScroll.value = window.scrollY / Math.max(innerHeight, 1)
      if (reducedMotion) render()
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    if (!reducedMotion) window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    // --- Bucle ---
    function render() {
      renderer.render(scene, camera)
    }

    let last = performance.now()
    let elapsed = 0
    let slowFrames = 0
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      elapsed += dt
      uniforms.uTime.value = elapsed

      // Sin ratón reciente → la lupa pasea sola
      if (now - lastPointerAt > 3500) {
        mouseTarget.set(0.5 + 0.32 * Math.sin(elapsed * 0.21), 0.55 + 0.25 * Math.sin(elapsed * 0.33 + 1.2))
      }
      const mouse = uniforms.uMouse.value
      mouse.lerp(mouseTarget, 1 - Math.exp(-dt * 6))
      const speed = mouse.distanceTo(lastMouse) / Math.max(dt, 1e-3)
      lastMouse.copy(mouse)
      uniforms.uMouseVel.value += (Math.min(speed, 1.5) - uniforms.uMouseVel.value) * (1 - Math.exp(-dt * 4))

      if (!paletteSettled) {
        const k = 1 - Math.exp(-dt * 5)
        ;(Object.keys(tc) as (keyof typeof tc)[]).forEach((key) => uniforms[key].value.lerp(tc[key], k))
        uniforms.uStrength.value += (target.strength - uniforms.uStrength.value) * k
        uniforms.uDark.value += (targetDark - uniforms.uDark.value) * k
        if (Math.abs(uniforms.uDark.value - targetDark) < 0.002) paletteSettled = true
      }

      render()

      // Rendimiento adaptativo: si va lento, bajamos resolución
      if (dt > 0.028) slowFrames++
      else slowFrames = Math.max(0, slowFrames - 1)
      if (slowFrames > 45 && pixelRatio > 0.6) {
        pixelRatio = Math.max(0.6, pixelRatio * 0.75)
        renderer.setPixelRatio(pixelRatio)
        resize()
        slowFrames = 0
      }
    }

    const start = () => {
      last = performance.now()
      renderer.setAnimationLoop(loop)
    }
    const stop = () => renderer.setAnimationLoop(null)
    const onVisibility = () => (document.hidden ? stop() : start())

    resize()
    if (reducedMotion) {
      uniforms.uTime.value = 12
      render()
    } else {
      start()
      document.addEventListener('visibilitychange', onVisibility)
    }
    host.dataset.ready = 'true'

    return () => {
      stop()
      unsubscribe()
      ro.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      mesh.geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      delete host.dataset.ready
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Respaldo si no hay WebGL */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 20% 10%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 70%), radial-gradient(50% 40% at 85% 20%, color-mix(in oklab, var(--accent-2) 18%, transparent), transparent 70%)',
        }}
      />
      <div ref={hostRef} className="absolute inset-0 opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100" />
      <div className="grain absolute inset-0" />
    </div>
  )
}

export default Background

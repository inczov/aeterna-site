const screens = [
  ['home','Главная'],
  ['builds','Сборки'],
  ['mods','Моды'],
  ['accounts','Аккаунты'],
  ['knowledge','База знаний'],
  ['ai','ИИ-помощник'],
  ['updates','Обновления'],
  ['settings','Настройки']
]

const tabs = document.getElementById('tabs')
const image = document.getElementById('screenImage')
const video = document.getElementById('bgVideo')

video.src = 'bg.mp4'
video.playbackRate = 0.65
video.onerror = () => {
  video.onerror = null
  video.src = 'https://assets.mixkit.co/videos/31497/31497-720.mp4'
}
video.play().catch(() => undefined)

screens.forEach(([id, label], i) => {
  const b = document.createElement('button')
  b.className = 'tab' + (i === 0 ? ' active' : '')
  b.textContent = label
  b.dataset.shot = id
  b.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'))
    b.classList.add('active')
    image.classList.add('swap')
    setTimeout(() => {
      image.src = `screens/${id}.png`
      image.alt = `${label} лаунчер Aeterna`
      image.classList.remove('swap')
    }, 260)
  })
  tabs.appendChild(b)
})

const glowTargets = [...document.querySelectorAll('.feature'), document.querySelector('.open-card')].filter(Boolean)
let glowFrame = 0
window.addEventListener('mousemove', (e) => {
  if (glowFrame) return
  glowFrame = requestAnimationFrame(() => {
    glowFrame = 0
    glowTargets.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.bottom < 0 || rect.top > window.innerHeight) return
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    })
  })
}, { passive: true })

const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add('visible')
  })
}, { threshold: 0.12 })
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href')
    if (!id || id === '#') return
    const target = document.querySelector(id)
    if (!target) return
    e.preventDefault()
    target.scrollIntoView({ behavior: 'smooth' })
  })
})

const heroShot = document.getElementById('heroScreenshot')
const depthEls = [
  ...document.querySelectorAll('.feature'),
  document.querySelector('.screen-frame'),
  document.querySelector('.download'),
  heroShot
].filter(Boolean)
depthEls.forEach((el) => el.classList.add('depth'))

let scrollY = 0
let mouseX = 0
let mouseY = 0
let videoTime = 0
const progress = document.getElementById('progress')
const cursorGlow = document.getElementById('cursorGlow')
window.addEventListener('scroll', () => { scrollY = window.scrollY }, { passive: true })
window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2
  cursorGlow.classList.add('on')
  cursorGlow.style.left = `${e.clientX}px`
  cursorGlow.style.top = `${e.clientY}px`
})

function parallax() {
  const vh = window.innerHeight
  depthEls.forEach((el, i) => {
    if (!el.classList.contains('visible') && el !== heroShot) return
    const rect = el.getBoundingClientRect()
    if (rect.bottom < -200 || rect.top > vh + 200) return
    const p = (rect.top + rect.height / 2 - vh / 2) / vh
    const strength = el === heroShot ? 0.4 : 1
    const rx = Math.max(-14, Math.min(14, p * 12 * strength))
    const tz = Math.max(-60, Math.min(20, p * -45 * strength))
    const lift = el === heroShot ? Math.min(scrollY * 0.035, 34) : 0
    el.style.transform = `perspective(1200px) translateY(${lift}px) rotateX(${rx}deg) translateZ(${tz}px)`
  })

  const max = Math.max(1, document.body.scrollHeight - vh)
  const progressValue = Math.min(1, Math.max(0, scrollY / max))
  progress.style.width = `${progressValue * 100}%`
  if (video.readyState >= 1 && Number.isFinite(video.duration)) {
    const target = progressValue * Math.max(0, video.duration - 0.1)
    videoTime += (target - videoTime) * 0.06
    if (Math.abs(target - videoTime) > 0.01) video.currentTime = videoTime
  }
  requestAnimationFrame(parallax)
}
requestAnimationFrame(parallax)

const canvas = document.getElementById('bg')
const ctx = canvas.getContext('2d')
let w = 0
let h = 0
let dpr = 1

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = window.innerWidth
  h = window.innerHeight
  canvas.width = w * dpr
  canvas.height = h * dpr
  canvas.style.width = `${w}px`
  canvas.style.height = `${h}px`
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}
window.addEventListener('resize', resize)
resize()

const vertices = []
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) vertices.push([x, y, z])
const edges = []
for (let i = 0; i < vertices.length; i++) {
  for (let j = i + 1; j < vertices.length; j++) {
    const diff = vertices[i].filter((v, k) => v !== vertices[j][k]).length
    if (diff === 1) edges.push([i, j])
  }
}

const stars = Array.from({ length: 70 }, () => ({
  x: Math.random(),
  y: Math.random(),
  z: Math.random() * 0.8 + 0.2,
  r: Math.random() * 1.2 + 0.3
}))

function project(v, angleX, angleY, scale, cx, cy) {
  let [x, y, z] = v
  let y1 = y * Math.cos(angleX) - z * Math.sin(angleX)
  let z1 = y * Math.sin(angleX) + z * Math.cos(angleX)
  let x2 = x * Math.cos(angleY) + z1 * Math.sin(angleY)
  let z2 = -x * Math.sin(angleY) + z1 * Math.cos(angleY)
  const p = 3.4 / (3.4 + z2)
  return [cx + x2 * scale * p, cy + y1 * scale * p, p]
}

let last = 0
function draw(now) {
  requestAnimationFrame(draw)
  if (now - last < 1000 / 60) return
  const dt = now - last
  last = now

  ctx.clearRect(0, 0, w, h)
  const cx = w * 0.74
  const cy = h * 0.42
  const scale = Math.min(w, h) * 0.2
  const angleX = 0.32 + Math.sin(now / 4200) * 0.12 + mouseY * 0.18 + scrollY * 0.00035
  const angleY = now / 7000 + mouseX * 0.3 + scrollY * 0.0006

  ctx.save()
  ctx.strokeStyle = 'rgba(255,255,255,0.075)'
  ctx.lineWidth = 1
  const pts = vertices.map((v) => project(v, angleX, angleY, scale, cx, cy))
  edges.forEach(([a, b]) => {
    ctx.globalAlpha = Math.max(0.18, (pts[a][2] + pts[b][2]) / 2.4)
    ctx.beginPath()
    ctx.moveTo(pts[a][0], pts[a][1])
    ctx.lineTo(pts[b][0], pts[b][1])
    ctx.stroke()
  })
  ctx.restore()

  stars.forEach((s) => {
    const y = ((s.y * h + scrollY * s.z * 0.12) % (h + 20)) - 10
    ctx.globalAlpha = 0.05 + s.z * 0.12
    ctx.fillStyle = '#fff'
    ctx.beginPath()
    ctx.arc(s.x * w, y, s.r, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.globalAlpha = 1

  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 2.4)
  g.addColorStop(0, 'rgba(255,255,255,0.035)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}
requestAnimationFrame(draw)

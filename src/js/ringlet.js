import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export function ringlet() {
  const svg = document.querySelector('.ringlet')
  const path = document.querySelector('.ringlet-path')
  const head = document.querySelector('.ringlet-head')
  if (!svg) return

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const state = { p: reduce ? 1 : 0 }
  let len = 0

  function build() {
    const W = document.documentElement.clientWidth
    const H = document.documentElement.scrollHeight
    svg.style.height = H + 'px'
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`)

    const top = innerHeight * 0.8
    const bottom = H - innerHeight * 0.3
    const R = Math.min(70, W * 0.09)
    const loops = Math.round((bottom - top) / 260)
    const T = loops * Math.PI * 2

    const points = []
    for (let t = 0; t <= T; t += 0.08) {
      const progress = t / T
      const y = top + (bottom - top) * progress - R * Math.sin(t)
      const x =
        W / 2 + W * 0.3 * Math.sin(progress * Math.PI * 3) + R * Math.cos(t)
      points.push(`${x.toFixed(1)} ${y.toFixed(1)}`)
    }
    path.setAttribute('d', 'M' + points.join(' L'))

    len = path.getTotalLength()
    path.style.strokeDasharray = len
    draw(state.p)
  }

  function draw(p) {
    path.style.strokeDashoffset = len * (1 - p)
    const pt = path.getPointAtLength(len * p)
    head.setAttribute('cx', pt.x)
    head.setAttribute('cy', pt.y)
  }

  build()

  if (!reduce) {
    gsap.to(state, {
      p: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
      },
      onUpdate: () => draw(state.p),
    })
  }

  let timer
  addEventListener('resize', () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      build()
      ScrollTrigger.refresh()
    }, 200)
  })

  addEventListener('load', () => {
    build()
    ScrollTrigger.refresh()
  })
}

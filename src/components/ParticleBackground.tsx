import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  alpha: number
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const isMobile = window.innerWidth < 768
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const count = isMobile ? 28 : 56
    const stars: Star[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16,
      alpha: Math.random() * 0.45 + 0.12,
    }))

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height)
      for (const s of stars) {
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(148, 235, 180, ${s.alpha})`
        ctx.fill()
      }
    }

    if (isMobile) {
      drawStatic()
      return
    }

    const mouse = { x: -9999, y: -9999 }
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    let rafId = 0
    let active = !document.hidden

    const tick = () => {
      if (!active) return
      ctx.clearRect(0, 0, width, height)

      for (const s of stars) {
        const dx = mouse.x - s.x
        const dy = mouse.y - s.y
        const dist = Math.hypot(dx, dy)
        if (dist < 140 && dist > 0) {
          const force = (140 - dist) / 140
          s.x -= (dx / dist) * force * 0.6
          s.y -= (dy / dist) * force * 0.6
        }

        s.x += s.vx
        s.y += s.vy

        if (s.x < 0) s.x = width
        if (s.x > width) s.x = 0
        if (s.y < 0) s.y = height
        if (s.y > height) s.y = 0

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(148, 235, 180, ${s.alpha})`
        ctx.fill()
      }

      rafId = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      if (document.hidden) {
        active = false
        cancelAnimationFrame(rafId)
      } else {
        active = true
        rafId = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    if (active) rafId = requestAnimationFrame(tick)

    return () => {
      active = false
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    />
  )
}

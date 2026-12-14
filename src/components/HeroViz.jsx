import { useEffect, useRef } from 'react'
export default function HeroViz() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'); let raf, t = 0
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const size = () => { c.width = c.offsetWidth * devicePixelRatio; c.height = c.offsetHeight * devicePixelRatio }
    size(); addEventListener('resize', size)
    const N = 38, nodes = Array.from({ length: N }, () => ({ a: Math.random() * 6.28, r: 0.12 + Math.random() * 0.36, s: (Math.random() - 0.5) * 0.002, p: Math.random() * 6 }))
    const draw = () => {
      const w = c.width, h = c.height, cx = w / 2, cy = h / 2, R = Math.min(w, h)
      x.clearRect(0, 0, w, h); t += 1
      x.strokeStyle = 'rgba(0,212,255,.18)'; x.lineWidth = devicePixelRatio
      for (let i = 1; i <= 4; i++) { x.beginPath(); x.arc(cx, cy, (R * i) / 8.5, 0, 6.28); x.stroke() }
      const sw = (t * 0.015) % 6.28
      const g = x.createConicGradient(sw, cx, cy); g.addColorStop(0, 'rgba(0,255,136,.28)'); g.addColorStop(0.12, 'rgba(0,255,136,0)'); g.addColorStop(1, 'rgba(0,255,136,0)')
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R * 0.47, 0, 6.28); x.fill()
      const pts = nodes.map((n) => { n.a += still ? 0 : n.s; return { x: cx + Math.cos(n.a) * n.r * R * 1.9 * 0.5 * 2, y: cy + Math.sin(n.a) * n.r * R * 1.9 * 0.5 * 2, p: n.p } })
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y); if (d < R * 0.2) { x.strokeStyle = `rgba(124,58,237,${0.5 * (1 - d / (R * 0.2))})`; x.beginPath(); x.moveTo(pts[i].x, pts[i].y); x.lineTo(pts[j].x, pts[j].y); x.stroke() } }
      pts.forEach((p, i) => { const pulse = 0.5 + 0.5 * Math.sin(t * 0.04 + p.p); x.fillStyle = i % 7 === 0 ? '#00FF88' : '#00D4FF'; x.shadowColor = x.fillStyle; x.shadowBlur = 10 * pulse * devicePixelRatio; x.beginPath(); x.arc(p.x, p.y, (2 + pulse * 1.5) * devicePixelRatio, 0, 6.28); x.fill() })
      x.shadowBlur = 0
      if (!still) raf = requestAnimationFrame(draw)
    }
    draw(); return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} className="h-full w-full" role="img" aria-label="Animated network graph with radar sweep" />
}

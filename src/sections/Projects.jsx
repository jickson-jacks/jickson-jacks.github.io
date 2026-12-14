import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, ShieldAlert } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { asset, url } from '../utils'
function Card({ pr }) {
  const r = useRef(null); const [t, setT] = useState({ x: 0, y: 0 })
  const move = (e) => { const b = r.current.getBoundingClientRect(); setT({ x: ((e.clientY - b.top) / b.height - 0.5) * -10, y: ((e.clientX - b.left) / b.width - 0.5) * 10 }) }
  return (
    <motion.article ref={r} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
      onMouseMove={move} onMouseLeave={() => setT({ x: 0, y: 0 })} style={{ transform: `perspective(800px) rotateX(${t.x}deg) rotateY(${t.y}deg)`, transition: 'transform .15s' }}
      className="glass neon group relative overflow-hidden transition">
      <div className="relative grid h-36 place-items-center overflow-hidden bg-gradient-to-br from-violet/30 to-cyan/20">
        {pr.image ? <img src={asset(pr.image)} alt="" className="h-full w-full object-cover" /> : <ShieldAlert size={40} className="text-cyan/70" aria-hidden />}
        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/20 opacity-0 blur-md transition-all duration-700 group-hover:left-full group-hover:opacity-100" aria-hidden />
      </div>
      <div className="p-5">
        <span className="font-mono text-xs text-cyan">{pr.category}</span>
        <h3 className="mt-1 font-semibold">{pr.name}</h3>
        <p className="mt-2 text-sm text-mute">{pr.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">{pr.technologies.map((x) => <span key={x} className="chip">{x}</span>)}</div>
        {(pr.github || pr.demo) && <div className="mt-4 flex gap-4 text-sm">
          {pr.github && <a href={url(pr.github)} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-mute hover:text-cyan"><Github size={15} />Code</a>}
          {pr.demo && <a href={url(pr.demo)} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-mute hover:text-cyan"><ExternalLink size={15} />Demo</a>}</div>}
      </div>
    </motion.article>
  )
}
export default function Projects({ p }) {
  const cats = ['All', ...new Set(p.projects.map((x) => x.category))]; const [f, setF] = useState('All')
  const list = p.projects.filter((x) => f === 'All' || x.category === f)
  return (
    <section id="projects" className="sec">
      <SectionTitle title="Projects" sub="Selected security work. Filter by category." />
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">{cats.map((c) => <button key={c} role="tab" aria-selected={f === c} onClick={() => setF(c)} className={`rounded-lg border px-3 py-1.5 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan ${f === c ? 'border-cyan bg-cyan/10 text-cyan' : 'border-white/10 text-mute hover:text-ink'}`}>{c}</button>)}</div>
      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"><AnimatePresence>{list.map((x) => <Card key={x.name} pr={x} />)}</AnimatePresence></motion.div>
    </section>
  )
}

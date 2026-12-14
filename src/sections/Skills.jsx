import { motion } from 'framer-motion'
import { Radar, Shield, Siren, Scale, Terminal, Cpu } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
const ICONS = { radar: Radar, shield: Shield, siren: Siren, scale: Scale, terminal: Terminal }
export default function Skills({ p }) {
  return (
    <section id="skills" className="sec">
      <SectionTitle title="Skills" sub="Tools and disciplines I use on shift, grouped by function." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {p.skills.map((c, i) => { const I = ICONS[c.icon] || Cpu; return (
          <Reveal key={c.category} delay={i * 0.06}>
            <div className="glass neon h-full p-6 transition">
              <h3 className="mb-5 flex items-center gap-2 font-semibold"><I size={18} className="text-cyan" aria-hidden />{c.category}</h3>
              <ul className="space-y-4">{c.items.map((s) => (
                <li key={s.name}><div className="mb-1 flex justify-between text-sm"><span>{s.name}</span><span className="font-mono text-mute">{s.level}%</span></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label={s.name} aria-valuenow={s.level} aria-valuemin={0} aria-valuemax={100}>
                    <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg,#00D4FF,#7C3AED)' }} initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 1.1, ease: 'easeOut' }} /></div></li>))}</ul>
            </div>
          </Reveal>) })}
      </div>
    </section>
  )
}

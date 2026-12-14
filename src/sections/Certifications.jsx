import { Award } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
export default function Certifications({ p }) {
  return (
    <section id="certifications" className="sec">
      <SectionTitle title="Certifications" sub="Credentials and recognitions." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {p.certifications.map((c, i) => (
          <Reveal key={c.name} delay={(i % 3) * 0.06}>
            <div className="glass neon flex h-full items-start gap-4 p-5 transition">
              {c.logo ? <img src={c.logo} alt="" className="h-11 w-11 rounded-lg object-contain" /> : <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-cyan/10 text-cyan"><Award size={20} aria-hidden /></div>}
              <div><h3 className="font-semibold leading-snug">{c.name}</h3><p className="mt-1 text-sm text-mute">{c.issuer}</p>{c.year && <p className={`mt-2 font-mono text-xs ${/progress/i.test(c.year) ? 'text-ok' : 'text-cyan'}`}>{c.year}</p>}</div>
            </div>
          </Reveal>))}
      </div>
    </section>
  )
}

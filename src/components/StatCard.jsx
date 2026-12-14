import Reveal from './Reveal'
import Counter from './Counter'
export default function StatCard({ s, i = 0 }) {
  return <Reveal delay={i * 0.06}><div className="glass neon p-5 transition"><div className="text-3xl font-bold text-cyan"><Counter value={s.value} suffix={s.suffix} /></div><div className="mt-1 text-sm text-mute">{s.label}</div></div></Reveal>
}

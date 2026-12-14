import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import StatCard from '../components/StatCard'
const List = ({ t, items }) => <div><h3 className="mb-3 font-semibold text-ink">{t}</h3><div className="flex flex-wrap gap-2">{items?.map((i) => <span key={i} className="chip">{i}</span>)}</div></div>
export default function About({ p }) {
  const stats = p.statistics.filter((s) => s.group === 'about')
  return (
    <section id="about" className="sec">
      <SectionTitle title="About me" sub="Who I am and where I work best." />
      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-3"><div className="glass p-7"><p className="leading-relaxed text-mute">{p.about}</p></div></Reveal>
        <Reveal className="lg:col-span-2"><div className="glass space-y-5 p-7"><List t="Security domains" items={p.domains} /><List t="Industry experience" items={p.industries} /><List t="Areas of focus" items={p.focus} /></div></Reveal>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{stats.map((s, i) => <StatCard key={s.label} s={s} i={i} />)}</div>
    </section>
  )
}

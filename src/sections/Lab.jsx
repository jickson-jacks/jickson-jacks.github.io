import { useEffect, useState } from 'react'
import { Github, Star, Users, BookMarked } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import StatCard from '../components/StatCard'
import Counter from '../components/Counter'
import Reveal from '../components/Reveal'
import { fetchGitHub } from '../services/github'
export default function Lab({ p }) {
  const [g, setG] = useState(null)
  useEffect(() => { fetchGitHub(p.github, p.githubFallback).then(setG) }, [p])
  const items = g && [[BookMarked, 'Repositories', g.repos], [Users, 'Followers', g.followers], [Users, 'Following', g.following], [Star, 'Stars', g.stars]]
  return (
    <section id="lab" className="sec">
      <SectionTitle title="Security Lab" sub="Operations metrics and open-source activity." />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">{p.statistics.filter((s) => s.group === 'lab').map((s, i) => <StatCard key={s.label} s={s} i={i} />)}</div>
      <Reveal className="mt-6"><div className="glass p-6">
        <div className="mb-5 flex items-center justify-between"><h3 className="flex items-center gap-2 font-semibold"><Github size={18} className="text-cyan" aria-hidden />GitHub activity</h3>
          <span className={`font-mono text-xs ${g?.live ? 'text-ok' : 'text-mute'}`}>{g?.live ? '● live from GitHub API' : '○ from profile.json'}</span></div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{items?.map(([I, l, v]) => <div key={l} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4"><I size={16} className="mb-2 text-violet" aria-hidden /><div className="text-2xl font-bold"><Counter value={v || 0} /></div><div className="text-sm text-mute">{l}</div></div>)}</div>
        {g?.langs?.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{g.langs.map(([l, n]) => <span key={l} className="chip">{l} · {n}</span>)}</div>}
        {!p.github && <p className="mt-4 text-sm text-mute">Add your GitHub URL to profile.json to show live stats.</p>}
      </div></Reveal>
    </section>
  )
}

import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
export default function Experience({ p }) {
  return (
    <section id="experience" className="sec">
      <SectionTitle title="Experience" sub="Roles in order, most recent first." />
      <ol className="relative ml-3 border-l border-cyan/30">
        {p.experience.map((e, i) => (
          <li key={e.company + e.duration} className="mb-10 pl-8">
            <span className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full border-2 border-cyan bg-bg" aria-hidden />
            <Reveal delay={i * 0.05}>
              <div className="glass neon p-6 transition">
                <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-semibold">{e.position}</h3><span className="font-mono text-xs text-cyan">{e.duration}</span></div>
                <p className="text-mute">{e.company}{e.location && ` · ${e.location}`}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-mute marker:text-cyan">{e.description.map((d) => <li key={d}>{d}</li>)}</ul>
                <div className="mt-4 flex flex-wrap gap-2">{e.technologies.map((t) => <span key={t} className="chip">{t}</span>)}</div>
              </div>
            </Reveal>
          </li>))}
      </ol>
    </section>
  )
}

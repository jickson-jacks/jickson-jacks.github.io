import Reveal from './Reveal'
export default function SectionTitle({ title, sub }) {
  return <Reveal className="mb-12"><h2 className="text-3xl font-semibold sm:text-4xl"><span className="grad-text">{title}</span></h2>{sub && <p className="mt-3 max-w-xl text-mute">{sub}</p>}</Reveal>
}

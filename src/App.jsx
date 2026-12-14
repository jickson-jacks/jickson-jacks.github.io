import { useProfile, useActiveSection } from './hooks/useProfile'
import Navbar, { NAV } from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Certifications from './sections/Certifications'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Lab from './sections/Lab'
import Contact from './sections/Contact'
const IDS = NAV.map((n) => n[0])
export default function App() {
  const { profile: p, error } = useProfile(); const active = useActiveSection(IDS)
  if (error) return <p className="p-10 text-red-400">Could not load config/profile.json. Check that the file exists and is valid JSON.</p>
  if (!p) return <div className="grid min-h-screen place-items-center font-mono text-cyan">loading profile…</div>
  return <>
    <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-cyan focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
    <Navbar active={active} name={p.name} />
    <main><Hero p={p} /><About p={p} /><Skills p={p} /><Certifications p={p} /><Experience p={p} /><Projects p={p} /><Lab p={p} /><Contact p={p} /></main>
    <Footer p={p} />
  </>
}

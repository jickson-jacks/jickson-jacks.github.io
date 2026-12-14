import { useState } from 'react'
import { Menu, X, ShieldCheck } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
export const NAV = [['home','Home'],['about','About'],['skills','Skills'],['certifications','Certifications'],['experience','Experience'],['projects','Projects'],['lab','Security Lab'],['contact','Contact']]
export default function Navbar({ active, name }) {
  const [open, setOpen] = useState(false)
  const link = (id, l, m) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'page' : undefined}
    className={`rounded-lg px-3 py-2 text-[14px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan ${active === id ? 'bg-cyan/10 text-cyan' : 'text-mute hover:text-ink hover:bg-white/5'} ${m ? 'block' : ''}`}>{l}</a>
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#060B14]/75 backdrop-blur-xl">
      <nav aria-label="Primary" className="mx-auto flex h-[72px] max-w-[1680px] items-center justify-between px-6 md:px-10 xl:px-16">
        <a href="#home" className="flex items-center gap-2 text-base font-semibold"><ShieldCheck className="text-cyan" size={22} aria-hidden />{name}</a>
        <div className="hidden gap-2 lg:flex">{NAV.map(([id, l]) => link(id, l))}</div>
        <button className="lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>{open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 pb-4 lg:hidden">{NAV.map(([id, l]) => link(id, l, true))}</motion.div>}</AnimatePresence>
    </header>
  )
}

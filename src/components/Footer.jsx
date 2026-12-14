import { Github, Linkedin, Mail, Terminal, Box } from 'lucide-react'
import { motion } from 'framer-motion'
import { url } from '../utils'
export default function Footer({ p }) {
  const links = [['GitHub', p.github, Github], ['LinkedIn', p.linkedin, Linkedin], ['TryHackMe', p.tryhackme, Terminal], ['HackTheBox', p.hackthebox, Box], ['Email', p.email && `mailto:${p.email}`, Mail]].filter((l) => l[1])
  return (
    <footer className="border-t border-white/[0.08] bg-bg2/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-6 sm:text-left">
          <p className="font-mono text-xs text-mute"><span className="text-ok">●</span> all systems operational · © {new Date().getFullYear()} {p.name}</p>
          <span className="flex items-center gap-2 text-xs text-mute">
            Created by
            <a href="https://trilogenix.netlify.app/" target="_blank" rel="noreferrer" aria-label="Created by Trilogenix">
              <img src="/trilogenix-logo.png" alt="Trilogenix" className="h-[18px] w-auto opacity-80 transition-opacity hover:opacity-100" />
            </a>
          </span>
        </div>
        <div className="flex gap-3">{links.map(([l, h, I]) => <motion.a key={l} href={url(h)} target="_blank" rel="noreferrer" aria-label={l} whileHover={{ y: -4, scale: 1.1 }} className="glass neon grid h-10 w-10 place-items-center text-mute hover:text-cyan"><I size={18} /></motion.a>)}</div>
      </div>
    </footer>
  )
}

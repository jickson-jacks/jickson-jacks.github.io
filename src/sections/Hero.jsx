import { motion, useReducedMotion } from 'framer-motion'
import { Download, Mail } from 'lucide-react'
import { asset } from '../utils'

const featuredDomains = ['Security Operations', 'Threat Intelligence', 'Incident Response', 'Threat Detection']

export default function Hero({ p }) {
  const reduceMotion = useReducedMotion()
  const statusDomains = p.domains.filter((domain) => featuredDomains.includes(domain))
  const portraitBadges = p.domains.slice(0, 2)

  return (
    <section id="home" className="hero-surface relative flex items-center overflow-hidden">
      <div className="hero-grid-overlay absolute inset-0" aria-hidden />
      <div className="hero-radar" aria-hidden />
      <svg className="hero-network" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M205 170 345 265 495 190 650 315 830 220M345 265 300 445 475 535 650 315 790 475 910 410M475 535 620 660 790 475" />
          <path d="M495 190 530 80M650 315 800 345M300 445 170 525M620 660 760 700" />
        </g>
        <g fill="currentColor">
          <circle cx="205" cy="170" r="3" /><circle cx="345" cy="265" r="3" />
          <circle cx="495" cy="190" r="3" /><circle cx="650" cy="315" r="3" />
          <circle cx="830" cy="220" r="3" /><circle cx="300" cy="445" r="3" />
          <circle cx="475" cy="535" r="3" /><circle cx="790" cy="475" r="3" />
          <circle cx="910" cy="410" r="3" /><circle cx="620" cy="660" r="3" />
        </g>
      </svg>

      <motion.div
        className="hero-layout relative mx-auto grid w-full items-center"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: 'easeOut' }}
      >
        <div className="hero-copy relative z-10">
          <span className="hero-availability">
            <i aria-hidden />
            {p.availability}
          </span>
          <h1 className="hero-title font-extrabold leading-[1.05] tracking-tight text-white">
            {p.name}
          </h1>
          <p className="hero-designation font-semibold text-emerald-400">{p.title}</p>

          <p className="hero-terminal" aria-label="Defending Banking and Enterprise Environments">
            <span aria-hidden>&gt;</span>
            <span className="hero-terminal-text">Defending Banking &amp; Enterprise Environments</span>
            <span className="hero-terminal-cursor" aria-hidden />
          </p>
          <p className="hero-summary max-w-xl text-slate-300">
            24/7 SOC monitoring, Threat Intelligence, incident response, and threat detection. Specializing in SIEM engineering,
            alert triage, and proactive blue-team defense.
          </p>

          <div className="hero-actions mt-7">
            <a className="hero-cta-primary" href={asset(p.resumeUrl)} download>
              <Download size={17} aria-hidden />
              Download Resume
            </a>
            <a className="hero-cta-secondary hero-hairline" href="#projects">Explore Projects</a>
            <a className="hero-cta-tertiary" href="#contact">
              <Mail size={16} aria-hidden />
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-portrait relative mx-auto aspect-square w-full">
          <div className="portrait-soft-glow" aria-hidden />
          <img src={asset(p.photo)} alt={`Portrait of ${p.name}`} className="cinematic-portrait" />

          {portraitBadges.map((domain, index) => (
            <span
              className={`portrait-badge ${index === 0 ? 'portrait-badge-left' : 'portrait-badge-right'}`}
              key={domain}
            >
              <i aria-hidden />
              {domain}
            </span>
          ))}
        </div>

        <section className="hero-status-card" aria-label="Location and security domains">
          <span className="status-location">{p.location}</span>
          <span className="status-divider" aria-hidden />
          <span className="status-domains">{statusDomains.join(', ')}</span>
        </section>
      </motion.div>
    </section>
  )
}

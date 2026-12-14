import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import { url } from '../utils'

export default function Contact({ p }) {
  const info = [[Mail, p.email, `mailto:${p.email}`], [Phone, p.phone, `tel:${p.phone.replace(/\s/g, '')}`], [MapPin, p.location]]
  const socials = [[Linkedin, p.linkedin, 'LinkedIn'], [Github, p.github, 'GitHub']].filter(([, href]) => href)

  return (
    <section id="contact" className="sec">
      <SectionTitle title="Contact" sub="Open to SOC, incident response and security consulting roles." />
      <Reveal className="mx-auto w-full max-w-4xl">
        <div className="glass p-7 md:p-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {info.map(([Icon, text, href]) => (
              <div key={text} className="flex items-center gap-3">
                <Icon size={18} className="shrink-0 text-cyan" aria-hidden />
                {href ? <a href={href} className="break-all hover:text-cyan">{text}</a> : <span>{text}</span>}
              </div>
            ))}
          </div>
          {socials.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-3">
              {socials.map(([Icon, href, label]) => (
                <a key={label} href={url(href)} target="_blank" rel="noreferrer" aria-label={label} className="btn-s px-3 py-2">
                  <Icon size={16} aria-hidden />
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}

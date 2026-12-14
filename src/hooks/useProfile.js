import { useEffect, useState } from 'react'
export function useProfile() {
  const [profile, setProfile] = useState(null); const [error, setError] = useState(null)
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}config/profile.json`).then((r) => r.json()).then((p) => {
      setProfile(p); document.title = `${p.name} | ${p.title}`
    }).catch(setError)
  }, [])
  return { profile, error }
}
export function useTyping(words = [], speed = 70) {
  const [text, setText] = useState(''); const [i, setI] = useState(0); const [del, setDel] = useState(false)
  useEffect(() => {
    if (!words.length) return
    const w = words[i % words.length]
    const t = setTimeout(() => {
      if (!del && text === w) return setDel(true)
      if (del && text === '') { setDel(false); return setI(i + 1) }
      setText(del ? w.slice(0, text.length - 1) : w.slice(0, text.length + 1))
    }, !del && text === w ? 1400 : del ? speed / 2 : speed)
    return () => clearTimeout(t)
  }, [text, del, i, words, speed])
  return text
}
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const o = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); el && o.observe(el) })
    return () => o.disconnect()
  }, [ids])
  return active
}

import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { menu, site } from '../content'
import { scrollToHash } from '../lib/motion'
import { webglOK } from '../lib/webgl'
import './footer.css'

const FooterKeycap = lazy(() => import('./three/FooterKeycap'))

function useLocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: site.timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 15000)
    return () => window.clearInterval(id)
  }, [])
  return t
}

export default function Footer() {
  const root = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const time = useLocalTime()

  useEffect(() => {
    if (!root.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    scrollToHash(href)
  }

  return (
    <footer ref={root} className="ft" data-nav-theme="dark">
      <div className="ft__top">
        <p className="ft__tag" aria-label="Always shipping.">
          <span aria-hidden="true">Always</span>
          <span aria-hidden="true">shipping.</span>
        </p>
        <div className="ft__cap" aria-hidden="true">
          {webglOK && visible && (
            <Suspense fallback={null}>
              <FooterKeycap />
            </Suspense>
          )}
        </div>
      </div>

      <div className="ft__cols">
        <nav aria-label="Footer">
          <h2 className="mono ft__h">Pages</h2>
          <ul>
            {menu.map((m) => (
              <li key={m.label}>
                <a href={m.href} onClick={(e) => go(e, m.href)}>
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mono ft__h">Follow on</h2>
          <ul>
            {site.socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.name} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mono ft__h">Contact</h2>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.phone.href}>{site.phone.display}</a>
            </li>
            <li className="ft__muted">
              {site.location} · {time} IST
            </li>
          </ul>
        </div>
        <div className="ft__status">
          <h2 className="mono ft__h">Status</h2>
          <p>
            <span className="ft__dot" aria-hidden="true" />
            {site.status}
          </p>
        </div>
      </div>

      <div className="ft__bottom mono">
        <span>© {new Date().getFullYear()} {site.firstName} {site.lastName}</span>
        <span>Designed and built by Ahad · React, Three.js, GSAP</span>
        <a href="#top" onClick={(e) => go(e, '#top')} className="ft__up">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>

      <p className="ft__word" aria-hidden="true">Ahadullah</p>
    </footer>
  )
}

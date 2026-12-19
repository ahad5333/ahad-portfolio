import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, lockScroll, reducedMotion, scrollToHash, ScrollTrigger } from '../lib/motion'
import { menu, site } from '../content'
import './nav.css'

function useLocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone: site.timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 15000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export default function Nav({ ready }: { ready: boolean }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const header = useRef<HTMLElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const time = useLocalTime()
  const [dark, setDark] = useState(false)

  // Flip nav colours while a [data-nav-theme="dark"] section sits under the bar.
  useGSAP(() => {
    const triggers = gsap.utils.toArray<HTMLElement>('[data-nav-theme="dark"]').map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 40px',
        end: 'bottom 40px',
        // Measure after pinned sections (photo strip) have added their spacing.
        refreshPriority: -1,
        onToggle: (self) => setDark(self.isActive),
      }),
    )
    return () => triggers.forEach((t) => t.kill())
  })

  // Nav bar intro, after the preloader.
  useGSAP(
    () => {
      if (!ready) return
      gsap.from('.nav__item', {
        yPercent: -120,
        autoAlpha: 0,
        duration: reducedMotion ? 0 : 0.9,
        stagger: 0.06,
        ease: 'expo.out',
        delay: reducedMotion ? 0 : 0.5,
      })
    },
    { scope: header, dependencies: [ready] },
  )

  // Menu open/close timeline, built once.
  useGSAP(
    () => {
      if (reducedMotion) return // reduced motion: menu toggles instantly (see effect below)
      const q = gsap.utils.selector(overlay)
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'expo.inOut' } })
        .set(overlay.current, { visibility: 'visible' })
        .fromTo(overlay.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85 })
        .from(q('.menu__link-inner'), { yPercent: 110, duration: 0.8, stagger: 0.05, ease: 'expo.out' }, '-=0.35')
        .from(q('.menu__fade'), { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.04, ease: 'power2.out' }, '-=0.6')
    },
    { scope: overlay },
  )

  useEffect(() => {
    const main = document.getElementById('main')
    if (open) {
      // Make the overlay focusable before the timeline's first tick.
      gsap.set(overlay.current, { visibility: 'visible', ...(reducedMotion && { clipPath: 'inset(0% 0% 0% 0%)' }) })
      tl.current?.timeScale(1).play()
      lockScroll(true)
      main?.setAttribute('inert', '')
      requestAnimationFrame(() =>
        overlay.current?.querySelector<HTMLAnchorElement>('.menu__link')?.focus({ preventScroll: true }),
      )
    } else {
      if (reducedMotion) gsap.set(overlay.current, { visibility: 'hidden', clipPath: 'inset(0% 0% 100% 0%)' })
      else tl.current?.timeScale(1.4).reverse()
      main?.removeAttribute('inert')
      if (ready) lockScroll(false)
    }
  }, [open, ready])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return
    e.preventDefault()
    if (open) {
      setOpen(false)
      window.setTimeout(() => scrollToHash(href), reducedMotion ? 0 : 650)
    } else scrollToHash(href)
  }

  return (
    <>
      <header ref={header} className={`nav${open ? ' nav--open' : ''}${dark ? ' nav--dark' : ''}`}>
        <a href="#top" className="nav__item nav__logo" onClick={(e) => go(e, '#top')} aria-label="Mohammed Ahadullah, home">
          <span className="nav__mark" aria-hidden="true">MA</span>
          <span className="nav__logo-text mono">
            Mohammed
            <br />
            Ahadullah
          </span>
        </a>

        <p className="nav__item nav__meta mono">
          <span>{site.role}</span>
          <span className="nav__dot" aria-hidden="true" />
          <span>{site.city} {time} IST</span>
        </p>

        <div className="nav__item nav__actions">
          <a className="nav__cta" href="#contact" onClick={(e) => go(e, '#contact')}>
            <span>Start a project</span>
          </a>
          <button
            ref={toggle}
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="nav__bars" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div
        ref={overlay}
        id="site-menu"
        className="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        <nav className="menu__nav" aria-label="Primary">
          <ol className="menu__list">
            {menu.map((item, i) => (
              <li key={item.label}>
                <a
                  className={`menu__link${active === i ? ' is-active' : ''}`}
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="menu__link-inner">
                    <span className="menu__link-shift">
                      <span className="menu__num mono">0{i + 1}</span>
                      {item.label}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="menu__preview menu__fade" aria-hidden="true">
          {menu.map((item, i) => (
            <img
              key={item.image}
              src={item.image}
              alt=""
              loading="lazy"
              className={`${active === i ? 'is-active' : ''}${item.image.includes('cutout') ? ' is-cutout' : ''}`}
            />
          ))}
        </div>

        <div className="menu__foot">
          <div className="menu__contact menu__fade">
            <a className="menu__email" href={`mailto:${site.email}`}>{site.email}</a>
            <a className="mono" href={site.phone.href}>{site.phone.display}</a>
          </div>
          <ul className="menu__socials menu__fade">
            {site.socials.map((s) => (
              <li key={s.name}>
                <a className="mono" href={s.href} target="_blank" rel="noreferrer">
                  {s.name} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

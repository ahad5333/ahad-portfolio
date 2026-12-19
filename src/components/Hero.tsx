import { lazy, Suspense, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, heroState, reducedMotion, SplitText } from '../lib/motion'
import { colourways, site } from '../content'
import { webglOK } from '../lib/webgl'
import './hero.css'

const KeycapScene = lazy(() => import('./three/KeycapScene'))


export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const [way, setWay] = useState(0)
  const cycle = () => setWay((i) => (i + 1) % colourways.length)

  // Initial hidden state + intro timeline once the preloader hands over.
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const split = SplitText.create(q('.hero__line'), { type: 'chars', charsClass: 'hero__char' })

      if (reducedMotion) {
        heroState.intro = 1
        return () => split.revert()
      }

      gsap.set(split.chars, { yPercent: 110 })
      gsap.set(q('.hero__photo'), { clipPath: 'inset(100% 0% 0% 0%)', y: 80 })
      gsap.set(q('.hero__fade'), { autoAlpha: 0, y: 24 })
      return () => split.revert()
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (!ready) return
      const q = gsap.utils.selector(root)

      if (!reducedMotion) {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .to(q('.hero__char'), { yPercent: 0, duration: 1.25, stagger: { each: 0.035, from: 'start' } }, 0)
          .to(q('.hero__photo'), { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.5, ease: 'expo.inOut' }, 0.05)
          .to(heroState, { intro: 1, duration: 2.1, ease: 'power3.out' }, 0.35)
          .to(q('.hero__fade'), { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' }, 0.7)
      }

      // Scroll-out: lines drift apart, photo sinks, keycap flies up (via heroState.scroll).
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => (heroState.scroll = self.progress),
          },
          defaults: { ease: 'none' },
        })
        .to(q('.hero__line--1'), { xPercent: -14 }, 0)
        .to(q('.hero__line--2'), { xPercent: 14 }, 0)
        .to(q('.hero__photo'), { yPercent: 12, scale: 0.94 }, 0)
        .to(q('.hero__top'), { autoAlpha: 0, y: -40 }, 0)
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section id="top" ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero__top">
        <div className="hero__intro hero__fade">
          <p className="mono hero__label">
            <span className="hero__idx">[01]</span> {site.role}
          </p>
          <p className="hero__pitch">{site.pitch}</p>
        </div>

        <aside className="hero__now hero__fade" aria-label="Availability">
          <p className="mono hero__status">
            <span className="hero__dot" aria-hidden="true" />
            {site.status}
          </p>
          <p className="hero__now-big">
            Based in
            <br />
            {site.location}
          </p>
          <a className="hero__now-link" href="#contact">
            Start a project <span aria-hidden="true">→</span>
          </a>
        </aside>
      </div>

      <h1 id="hero-title" className="hero__name">
        <span className="sr-only">
          {site.firstName} {site.lastName}, {site.role}
        </span>
        <span className="hero__line hero__line--1" aria-hidden="true">{site.firstName}</span>
        <span className="hero__line hero__line--2" aria-hidden="true">{site.lastName}</span>
      </h1>

      <img
        className="hero__photo"
        src="/images/hero-cutout.webp"
        alt="Mohammed Ahadullah in a black and white striped sweater, working on a laptop with a coffee"
        width={576}
        height={724}
        fetchPriority="high"
      />

      {webglOK && (
        <Suspense fallback={null}>
          <KeycapScene eventSource={root} index={way} onCycle={cycle} />
        </Suspense>
      )}

      {webglOK && (
        <div className="hero__keycap-tag hero__fade">
          <p className="mono" aria-live="polite">
            <span className="hero__idx">Keycap 0{way + 1}</span> {colourways[way].name}
          </p>
          <button type="button" className="mono hero__swap" onClick={cycle}>
            Click the key <span aria-hidden="true">↻</span>
          </button>
        </div>
      )}
    </section>
  )
}

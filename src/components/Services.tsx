import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, reducedMotion } from '../lib/motion'
import { audiences, process, services } from '../content'
import './services.css'

export default function Services() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const keys = useRef<(HTMLButtonElement | null)[]>([])
  const s = services[active]

  // Arrow keys move between service keys, like a real tablist.
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? services.length - 1 : (i + dir + services.length) % services.length
    setActive(next)
    keys.current[next]?.focus()
  }

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.from('.svc__key', {
        y: -50,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'back.out(1.6)',
        stagger: 0.07,
        scrollTrigger: { trigger: '.svc__board', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.fromTo('.svc__panel > *', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out' })
    },
    { scope: root, dependencies: [active] },
  )

  return (
    <section id="services" ref={root} className="svc" aria-labelledby="svc-title">
      <header className="svc__head">
        <p className="mono svc__label">
          <span>[07]</span> Services
        </p>
        <h2 id="svc-title" className="svc__title">
          <span>What I</span>
          <span className="svc__title-red">build for you</span>
        </h2>
        <p className="svc__intro">Five keys, five ways I can help. Press one.</p>
      </header>

      <div className="svc__board">
        <div className="svc__keys" role="tablist" aria-label="Services">
          {services.map((x, i) => (
            <button
              key={x.key}
              ref={(el) => {
                keys.current[i] = el
              }}
              role="tab"
              id={`svc-tab-${x.key}`}
              aria-selected={active === i}
              aria-controls="svc-panel"
              tabIndex={active === i ? 0 : -1}
              className={`svc__key${active === i ? ' is-active' : ''}`}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className="svc__cap">
                <span className="svc__legend mono">{x.legend}</span>
                <span className="svc__key-name">{x.title}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="svc__panel" id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${s.key}`} key={s.key}>
          <p className="mono svc__panel-idx">
            0{active + 1} / 0{services.length}
          </p>
          <h3 className="svc__panel-title">{s.title}</h3>
          <p className="svc__lede">{s.lede}</p>
          <ul className="svc__items">
            {s.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
          <p className="mono svc__proof">
            <span>Proof</span> {s.proof}
          </p>
        </div>
      </div>

      <div className="svc__lower">
        <div>
          <h3 className="mono svc__sub">Who I work with</h3>
          <ul className="svc__chips">
            {audiences.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mono svc__sub">How it works</h3>
          <ol className="svc__steps">
            {process.map((p, i) => (
              <li key={p.title}>
                <span className="svc__step-n">0{i + 1}</span>
                <span className="svc__step-t">{p.title}</span>
                <span className="svc__step-d">{p.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <a className="svc__cta" href="#contact">
        <span>Start a project</span>
        <span aria-hidden="true">→</span>
      </a>
    </section>
  )
}

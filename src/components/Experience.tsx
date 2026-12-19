import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, reducedMotion } from '../lib/motion'
import { careerStats, certifications, education, experience, languages } from '../content'
import './experience.css'

export default function Experience() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(0)

  useGSAP(
    () => {
      if (reducedMotion) return
      // Stat counters tick up once when the row enters.
      gsap.utils.toArray<HTMLElement>('.xp__stat-num').forEach((el) => {
        const end = Number(el.dataset.value)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: end,
          duration: 1.6,
          ease: 'power3.out',
          onUpdate: () => (el.textContent = String(Math.round(obj.v)).padStart(2, '0')),
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
      gsap.from('.xp__row', {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.07,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.xp__table', start: 'top 82%' },
      })
    },
    { scope: root },
  )

  return (
    <section id="experience" ref={root} className="xp" aria-labelledby="xp-title">
      <header className="xp__head">
        <p className="mono xp__label">
          <span>[05]</span> Experience
        </p>
        <h2 id="xp-title" className="xp__title">
          <span>Career</span>
          <span className="xp__title-red">since 2022</span>
        </h2>
        <p className="xp__intro">Data first, then e-commerce, then full stack and AI. Open a role for the details.</p>
      </header>

      <dl className="xp__stats">
        {careerStats.map((s) => (
          <div className="xp__stat" key={s.label}>
            <dt className="mono">{s.label}</dt>
            <dd>
              <span className="xp__stat-num" data-value={s.value}>
                {String(s.value).padStart(2, '0')}
              </span>
              {s.suffix && <span className="xp__stat-suffix">{s.suffix}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <div className="xp__table" role="list">
        <div className="xp__cols mono" aria-hidden="true">
          <span>Years</span>
          <span>Role</span>
          <span>Company</span>
          <span>Highlight</span>
        </div>
        {experience.map((r, i) => {
          const isOpen = open === i
          return (
            <article className={`xp__row${isOpen ? ' is-open' : ''}`} role="listitem" key={r.company}>
              <h3>
                <button
                  className="xp__toggle"
                  aria-expanded={isOpen}
                  aria-controls={`xp-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="xp__years">{r.years}</span>
                  <span className="xp__role">{r.role}</span>
                  <span className="xp__company mono">{r.company}</span>
                  <span className="xp__highlight">
                    {r.badge && <span className="xp__badge mono">{r.badge}</span>}
                    {r.highlight}
                  </span>
                  <span className="xp__plus" aria-hidden="true" />
                </button>
              </h3>
              <div className="xp__panel" id={`xp-panel-${i}`} role="region" aria-label={`${r.role} at ${r.company}`}>
                <div className="xp__panel-inner">
                  <p className="mono xp__meta">
                    {r.dates} · {r.where}
                  </p>
                  <ul className="xp__points">
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <ul className="xp__tech mono">
                    {r.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="xp__extra">
        <div>
          <h3 className="mono xp__extra-title">Education</h3>
          <ul className="xp__edu">
            {education.map((e) => (
              <li key={e.title}>
                <span className="xp__edu-title">{e.title}</span>
                <span className="mono">
                  {e.where} · {e.years}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mono xp__extra-title">Certifications</h3>
          <ul className="xp__certs">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mono xp__extra-title">Languages</h3>
          <ul className="xp__certs">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

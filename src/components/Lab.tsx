import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, reducedMotion } from '../lib/motion'
import { lab, type LabItem } from '../content'
import './lab.css'

export default function Lab() {
  const root = useRef<HTMLElement>(null)
  const term = useRef<HTMLDivElement>(null)
  const [item, setItem] = useState<LabItem | null>(null)
  const move = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null)

  useGSAP(
    () => {
      if (term.current) {
        move.current = {
          x: gsap.quickTo(term.current, 'x', { duration: 0.45, ease: 'power3' }),
          y: gsap.quickTo(term.current, 'y', { duration: 0.45, ease: 'power3' }),
        }
      }
      if (reducedMotion) return
      gsap.from('.lab__row', {
        y: 30,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.04,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.lab__groups', start: 'top 82%' },
      })
    },
    { scope: root },
  )

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    move.current?.x(e.clientX + 24)
    move.current?.y(e.clientY + 24)
  }

  let n = 0
  return (
    <section id="lab" ref={root} className="lab" data-nav-theme="dark" aria-labelledby="lab-title">
      <header className="lab__head">
        <p className="mono lab__label">
          <span>[06]</span> The Lab
        </p>
        <h2 id="lab-title" className="lab__title">
          The lab<span className="lab__cursor" aria-hidden="true">_</span>
        </h2>
        <p className="lab__intro">
          Side projects, games, notes and practice reps. New tools get tried here before they reach client work.
        </p>
      </header>

      <div className="lab__groups" onPointerMove={onMove} onPointerLeave={() => setItem(null)}>
        {lab.map((g) => (
          <div className="lab__group" key={g.group}>
            <h3 className="mono lab__group-title">// {g.group}</h3>
            <ul className="lab__list">
              {g.items.map((it) => {
                n += 1
                return (
                  <li key={it.slug}>
                    <a
                      className="lab__row"
                      href={it.href}
                      target="_blank"
                      rel="noreferrer"
                      onPointerEnter={() => setItem(it)}
                      onFocus={() => setItem(null)}
                    >
                      <span className="lab__n mono">{String(n).padStart(2, '0')}</span>
                      <span className="lab__name">
                        <span className="lab__path mono" aria-hidden="true">~/lab/</span>
                        {it.name}
                      </span>
                      <span className="lab__desc">{it.desc}</span>
                      <span className="lab__tech mono">{it.tech.join(' · ')}</span>
                      <span className="lab__year mono">{it.year}</span>
                      <span className="lab__arrow" aria-hidden="true">↗</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      <a className="lab__all mono" href="https://github.com/ahad5333?tab=repositories" target="_blank" rel="noreferrer">
        59 repos and counting — browse GitHub <span aria-hidden="true">↗</span>
      </a>

      {/* Cursor-following terminal preview (desktop pointer only, decorative). */}
      <div ref={term} className={`lab__term${item ? ' is-on' : ''}`} aria-hidden="true">
        <div className="lab__term-bar">
          <i />
          <i />
          <i />
          <span className="mono">zsh — {item?.slug ?? 'lab'}</span>
        </div>
        {item && (
          <div className="lab__term-body mono" key={item.slug}>
            <p>
              <b>$</b> git clone ahad5333/{item.href.split('/').pop()?.replace('?tab=repositories', '')}
            </p>
            <p>
              <b>$</b> cat README
            </p>
            <p className="lab__term-out">{item.desc}</p>
            <p>
              <b>stack</b> {item.tech.join(', ')}
            </p>
            <p>
              <b>since</b> {item.year}
              <span className="lab__term-caret" />
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

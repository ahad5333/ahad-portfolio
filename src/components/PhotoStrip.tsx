import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/motion'
import { strip, type StripPanel } from '../content'
import './photo-strip.css'

function Panel({ panel, n }: { panel: StripPanel; n: number }) {
  switch (panel.type) {
    case 'intro':
      return (
        <div className="strip__panel strip__intro">
          <p className="mono strip__label">
            <span>[03]</span> Behind the build
          </p>
          <h2 id="strip-title" className="strip__heading">
            <span>Behind</span>
            <span>the build</span>
          </h2>
          <p className="strip__lede">
            Four years across data, e-commerce and AI, from Hyderabad to teams in Dubai and clients in the US.
          </p>
          <p className="mono strip__hint" aria-hidden="true">
            Scroll <span>→</span>
          </p>
        </div>
      )
    case 'photo':
      return (
        <figure className="strip__panel strip__photo">
          <div className="strip__img">
            <img src={panel.src} alt={panel.alt} loading="lazy" style={{ objectPosition: panel.pos }} />
          </div>
          <figcaption className="mono">
            <span>[{String(n).padStart(2, '0')}]</span> {panel.caption}
          </figcaption>
        </figure>
      )
    case 'quote':
      return (
        <blockquote className="strip__panel strip__quote">
          <span className="strip__mark" aria-hidden="true">“</span>
          <p>{panel.text}</p>
          <footer className="mono">— {panel.by}</footer>
        </blockquote>
      )
    case 'stat':
      return (
        <div className={`strip__panel strip__stat strip__stat--${panel.tone}`}>
          <p className="mono strip__stat-meta">{panel.meta}</p>
          <p className={`strip__stat-value${panel.value.length > 6 ? ' is-long' : ''}`}>{panel.value}</p>
          <p className="strip__stat-label">{panel.label}</p>
        </div>
      )
  }
}

export default function PhotoStrip() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Desktop: pin and translate the track horizontally with vertical scroll.
      mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
        const el = track.current!
        const distance = () => el.scrollWidth - window.innerWidth
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => '+=' + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        })
        // Photos drift inside their frames as they cross the screen.
        gsap.utils.toArray<HTMLImageElement>('.strip__img img').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: 'none',
              scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            },
          )
        })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  let photoCount = 0
  return (
    <section className="strip" ref={root} aria-labelledby="strip-title">
      <div className="strip__track" ref={track}>
        {strip.map((panel, i) => (
          <Panel key={i} panel={panel} n={panel.type === 'photo' ? ++photoCount : 0} />
        ))}
      </div>
    </section>
  )
}

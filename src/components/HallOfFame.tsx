import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, reducedMotion } from '../lib/motion'
import { nextProject, projects, type Project } from '../content'
import { webglOK } from '../lib/webgl'
import type { KbState } from './three/KeyboardScene'
import './keyboard.css'

const KeyboardScene = lazy(() => import('./three/KeyboardScene'))

type Item = Partial<Project> & Pick<Project, 'title' | 'legend' | 'way' | 'kind' | 'blurb'> & { cta?: boolean }
const items: Item[] = [...projects, { ...nextProject, cta: true }]
const AUTO_MS = 3600

const slugOf = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const host = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '')

/** Types `text` out character by character whenever it changes. */
function useTyped(text: string) {
  const [out, setOut] = useState(text)
  useEffect(() => {
    if (reducedMotion) {
      setOut(text)
      return
    }
    let i = 0
    let raf = 0
    let last = 0
    const step = (t: number) => {
      if (t - last > 22) {
        last = t
        i += 1
        setOut(text.slice(0, i))
      }
      if (i < text.length) raf = requestAnimationFrame(step)
    }
    setOut('')
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [text])
  return out
}

function CodePreview({ p }: { p: Item }) {
  const slug = slugOf(p.title)
  return (
    <pre className="kb__code" aria-hidden="true">
      <code>
        <span className="c">{`// ${slug}.ts`}</span>
        {'\n'}
        <span className="k">export const</span> project = {'{'}
        {'\n'}  name: <span className="s">'{p.title}'</span>,
        {'\n'}  kind: <span className="s">'{p.kind}'</span>,
        {p.tech && (
          <>
            {'\n'}  stack: [
            {p.tech.map((t, i) => (
              <span key={t}>
                <span className="s">'{t}'</span>
                {i < p.tech!.length - 1 ? ', ' : ''}
              </span>
            ))}
            ],
          </>
        )}
        {p.repo && (
          <>
            {'\n'}  repo: <span className="s">'{host(p.repo)}'</span>,
          </>
        )}
        {p.cta && (
          <>
            {'\n'}  status: <span className="s">'waiting for you'</span>,
          </>
        )}
        {'\n'}
        {'}'}
        <span className="kb__caret" />
      </code>
    </pre>
  )
}

export default function HallOfFame() {
  const root = useRef<HTMLElement>(null)
  const state = useRef<KbState>({ assemble: reducedMotion ? 1 : 0 })
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(!reducedMotion)
  const [visible, setVisible] = useState(false)
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 899px)').matches)
  const p = items[active]
  const title = useTyped(p.title)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)')
    const on = () => setCompact(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    if (!root.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  // Warm the screenshot cache once the section is near, so the monitor never shows a blank frame.
  useEffect(() => {
    if (!visible) return
    items.forEach((x) => {
      if (x.shot) new Image().src = x.shot
    })
  }, [visible])

  // Idle demo: the board "types" through projects until someone takes over.
  useEffect(() => {
    if (!auto || !visible) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % items.length), AUTO_MS)
    return () => window.clearInterval(id)
  }, [auto, visible])

  const pick = useCallback((i: number) => {
    setAuto(false)
    setActive((i + items.length) % items.length)
  }, [])
  const random = useCallback(() => {
    setAuto(false)
    setActive((a) => {
      let n = a
      while (n === a) n = Math.floor(Math.random() * items.length)
      return n
    })
  }, [])

  // Keys fly in and snap into the board as the section scrolls up.
  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.to(state.current, {
        assemble: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.kb__board', start: 'top bottom', end: 'bottom 92%', scrub: 0.6 },
      })
      gsap.from('.kb__head > *', {
        yPercent: 40,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
      gsap.from('.kb__monitor', {
        y: 80,
        autoAlpha: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 55%' },
      })
    },
    { scope: root },
  )

  const onScreenKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') pick(active + 1)
    else if (e.key === 'ArrowLeft') pick(active - 1)
    else return
    e.preventDefault()
  }

  const hasLink = !!(p.live || p.repo)

  return (
    <section id="work" ref={root} className="kb" data-nav-theme="dark" aria-labelledby="kb-title">
      <header className="kb__head">
        <p className="mono kb__label">
          <span>[04]</span> Hall of Fame
        </p>
        <h2 id="kb-title" className="kb__title">
          <span>Projects</span>
          <span className="kb__title-sub">Hall of Fame</span>
        </h2>
        <p className="kb__intro">
          One key per project. Hover a key to load it on the screen, or hit the space bar for a random one.
        </p>
        <p className="mono kb__count">{projects.length} projects · 1 open slot</p>
        <a className="mono kb__all" href="https://github.com/ahad5333?tab=repositories" target="_blank" rel="noreferrer">
          All repositories on GitHub <span aria-hidden="true">↗</span>
        </a>
      </header>

      <div className="kb__monitor">
        <div
          className="kb__screen"
          role="region"
          aria-roledescription="carousel"
          aria-label="Project viewer. Use the left and right arrow keys to change project."
          tabIndex={0}
          onKeyDown={onScreenKey}
        >
          <div className="kb__bar">
            <span className="kb__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="mono kb__path">~/projects/{slugOf(p.title)}</span>
            <span className="mono kb__idx">
              {String(active + 1).padStart(2, '0')} / {items.length}
            </span>
          </div>

          <div className="kb__content" key={active} aria-live={auto ? 'off' : 'polite'}>
            <div className="kb__visual">
              {p.shot ? (
                <figure className="kb__shot">
                  <figcaption className="mono">{p.live ? host(p.live) : 'preview'}</figcaption>
                  <img src={p.shot} alt={`Screenshot of ${p.title}`} />
                </figure>
              ) : (
                <CodePreview p={p} />
              )}
            </div>
            <div className="kb__info">
              <p className="mono kb__kind">{p.kind}</p>
              <h3 className="kb__name">
                <span aria-hidden="true">
                  {title}
                  <span className="kb__type-caret" />
                </span>
                <span className="sr-only">{p.title}</span>
              </h3>
              <p className="kb__blurb">{p.blurb}</p>
              {p.platforms && (
                <ul className="kb__chips mono" aria-label="Platforms">
                  {p.platforms.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
              {p.tech && <p className="mono kb__tech">{p.tech.join(' · ')}</p>}
              <div className="kb__actions">
                {p.cta ? (
                  <a className="kb__btn kb__btn--red" href="#contact">
                    Start a project <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <>
                    {p.live && (
                      <a className="kb__btn kb__btn--red" href={p.live} target="_blank" rel="noreferrer">
                        Visit live <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {p.repo && (
                      <a className="kb__btn" href={p.repo} target="_blank" rel="noreferrer">
                        Code <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {!hasLink && <span className="mono kb__private">Private build · demo on request</span>}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="kb__controls">
          <button type="button" className="kb__ctl" onClick={() => pick(active - 1)} aria-label="Previous project">
            ←
          </button>
          <button
            type="button"
            className="kb__ctl kb__ctl--auto mono"
            onClick={() => setAuto((a) => !a)}
            aria-pressed={auto}
            aria-label={auto ? 'Pause auto-play' : 'Play through projects automatically'}
          >
            <span className={`kb__rec${auto ? ' is-on' : ''}`} aria-hidden="true" />
            {auto ? 'Auto' : 'Paused'}
          </button>
          <button type="button" className="kb__ctl" onClick={() => pick(active + 1)} aria-label="Next project">
            →
          </button>
        </div>
      </div>

      <div className="kb__board">
        {webglOK ? (
          <Suspense fallback={null}>
            <KeyboardScene
              keys={items.map((x) => ({ legend: x.legend, way: x.way }))}
              active={active}
              state={state}
              onHover={pick}
              onSelect={pick}
              onSpace={random}
              compact={compact}
              visible={visible}
            />
          </Suspense>
        ) : (
          <div className="kb__fallback">
            {items.map((x, i) => (
              <button
                key={x.title}
                type="button"
                className={`kb__fkey mono${i === active ? ' is-on' : ''}`}
                style={{ background: x.way.body, color: x.way.legend }}
                onClick={() => pick(i)}
                aria-label={x.title}
              >
                {x.legend}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Full list for screen readers and keyboard users who skip the board. */}
      <ul className="sr-only">
        {items.map((x) => (
          <li key={x.title}>
            {x.live || x.repo ? <a href={x.live ?? x.repo}>{x.title}</a> : x.title}: {x.blurb}
          </li>
        ))}
      </ul>
    </section>
  )
}

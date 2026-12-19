import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, reducedMotion } from '../lib/motion'
import './preloader.css'

const LOG = [
  '> npm run build --portfolio',
  '✓ resolving projects',
  '✓ compiling components',
  '✓ machining keycaps',
  '✓ ready',
]

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const count = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      if (reducedMotion) {
        document.fonts.ready.then(() =>
          gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onComplete: onDone }),
        )
        return
      }

      const counter = { v: 0 }
      const tl = gsap.timeline({ paused: true })
      tl.to(counter, {
        v: 100,
        duration: 1.9,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, '0')
        },
      })
        .to(q('.preloader__bar span'), { scaleX: 1, duration: 1.9, ease: 'power2.inOut' }, 0)
        .from(q('.preloader__log li'), { autoAlpha: 0, y: 8, duration: 0.3, stagger: 0.36, ease: 'power2.out' }, 0.05)
        .to(q('.preloader__inner'), { autoAlpha: 0, y: -24, duration: 0.45, ease: 'power3.in' }, '+=0.15')
        .to(q('.preloader__panel'), { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
        .to(q('.preloader__red'), { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.78')
        .call(onDone, [], '-=0.45')

      // Start once fonts are in, so the hero never reveals in a fallback face.
      document.fonts.ready.then(() => tl.play())
      return () => tl.kill()
    },
    { scope: root },
  )

  return (
    <div className="preloader" ref={root} role="status" aria-label="Loading portfolio">
      <div className="preloader__red" />
      <div className="preloader__panel">
        <div className="preloader__inner">
          <ul className="preloader__log mono" aria-hidden="true">
            {LOG.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="preloader__foot">
            <p className="mono preloader__name">Mohammed Ahadullah — Portfolio ’26</p>
            <p className="preloader__count" aria-hidden="true">
              <span ref={count}>000</span>
              <i>%</i>
            </p>
          </div>
          <div className="preloader__bar"><span /></div>
        </div>
      </div>
    </div>
  )
}

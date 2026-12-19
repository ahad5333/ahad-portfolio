import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, reducedMotion, SplitText } from '../lib/motion'
import { message } from '../content'
import './message.css'

/** "Message from Ahad": words light up as you scroll, accents in red. */
export default function Message() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      const split = SplitText.create(root.current!.querySelector('.message__text')!, { type: 'words' })
      gsap.fromTo(
        split.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 75%', scrub: true },
        },
      )
      return () => split.revert()
    },
    { scope: root },
  )

  const parts = message.split(/(\*[^*]+\*)/g).filter(Boolean)

  return (
    <section id="message" ref={root} className="message" data-nav-theme="dark" aria-labelledby="message-label">
      <p id="message-label" className="mono message__label">
        <span>[02]</span> Message from Ahad
      </p>
      <p className="message__text">
        {parts.map((p, i) =>
          p.startsWith('*') ? <strong key={i}>{p.slice(1, -1)}</strong> : <span key={i}>{p}</span>,
        )}
      </p>
      <p className="mono message__sign">— Ahad, Hyderabad</p>
    </section>
  )
}

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, reducedMotion, SplitText } from '../lib/motion'
import { projectTypes, site } from '../content'
import './contact.css'

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const [type, setType] = useState<string>(projectTypes[0])
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  useGSAP(
    () => {
      if (reducedMotion) return
      const split = SplitText.create('.ct__title-line', { type: 'chars', mask: 'chars' })
      gsap.from(split.chars, {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.025,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.ct__title', start: 'top 80%' },
      })
      return () => split.revert()
    },
    { scope: root },
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  /** Builds the message, then opens WhatsApp or the visitor's mail app. Nothing is stored here. */
  const send = (via: 'whatsapp' | 'email') => {
    const f = form.current!
    if (!f.reportValidity()) {
      setError('Please add your name and a short message.')
      return
    }
    setError('')
    const data = new FormData(f)
    const name = String(data.get('name') ?? '').trim()
    const reach = String(data.get('reach') ?? '').trim()
    const msg = String(data.get('message') ?? '').trim()
    const text = `Hi Ahad, I'm ${name}.\nProject: ${type}\n${reach ? `Reach me at: ${reach}\n` : ''}\n${msg}`
    if (via === 'whatsapp') {
      window.open(`${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New project: ${type}`)}&body=${encodeURIComponent(text)}`
    }
  }

  return (
    <section id="contact" ref={root} className="ct" data-nav-theme="dark" aria-labelledby="ct-title">
      <p className="mono ct__label">
        <span>[08]</span> Contact
      </p>
      <h2 id="ct-title" className="ct__title">
        <span className="ct__title-line">Let’s build</span>
        <span className="ct__title-line">something.</span>
      </h2>

      <div className="ct__grid">
        <div className="ct__direct">
          <p className="ct__lede">
            Got an idea, a deadline or a half-built app? Tell me about it.
          </p>

          {site.freeSample && (
            <div className="ct__sample">
              <p id="ct-sample">Own a shop or local business? See a sample of your website before you pay anything.</p>
              <a className="ct__btn ct__btn--light" href={site.freeSample} target="_blank" rel="noreferrer" aria-describedby="ct-sample">
                Get a free sample <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}

          <div className="ct__email-row">
            <a className="ct__email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <button type="button" className="mono ct__copy" onClick={copyEmail}>
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied' : ''}
            </span>
          </div>

          <ul className="ct__links">
            <li>
              <a href={site.whatsapp} target="_blank" rel="noreferrer">
                <span className="mono">WhatsApp</span>
                <span>{site.phone.display}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href={site.phone.href}>
                <span className="mono">Call</span>
                <span>{site.phone.display}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
            {site.socials
              .filter((s) => s.name !== 'WhatsApp')
              .map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    <span className="mono">{s.name}</span>
                    <span>{s.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <form ref={form} className="ct__form" onSubmit={(e) => (e.preventDefault(), send('whatsapp'))} noValidate>
          <fieldset className="ct__types">
            <legend className="mono">What are we building?</legend>
            <div className="ct__chips">
              {projectTypes.map((t) => (
                <label key={t} className={`ct__chip${type === t ? ' is-on' : ''}`}>
                  <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="ct__field">
            <span className="mono">Your name</span>
            <input name="name" required autoComplete="name" placeholder="Jane Doe" />
          </label>
          <label className="ct__field">
            <span className="mono">Email or phone (optional)</span>
            <input name="reach" autoComplete="email" placeholder="jane@company.com" />
          </label>
          <label className="ct__field">
            <span className="mono">Tell me about it</span>
            <textarea name="message" required rows={4} placeholder="What it should do, who it’s for, and when you need it." />
          </label>

          {error && (
            <p className="ct__error" role="alert">
              {error}
            </p>
          )}

          <div className="ct__actions">
            <button type="submit" className="ct__btn ct__btn--dark">
              Send on WhatsApp <span aria-hidden="true">→</span>
            </button>
            <button type="button" className="ct__btn ct__btn--light" onClick={() => send('email')}>
              Send by email
            </button>
          </div>
          <p className="ct__note mono">Opens WhatsApp or your email app with this filled in. Nothing is stored on this site.</p>
        </form>
      </div>
    </section>
  )
}

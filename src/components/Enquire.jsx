import { useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Instagram, Mail, MessageCircle, Phone } from 'lucide-react'
import ParallaxImage from './ParallaxImage.jsx'
import BlurText from './reactbits/BlurText.jsx'
import Logo from './Logo.jsx'
import { navTo } from './Header.jsx'
import { EMAIL, INSTAGRAM, PHONE_DISPLAY, PHONE_TEL, WHATSAPP } from '../lib/contact.js'

const PROJECTS = {
  Architecture: ['Residential', 'Commercial', 'Educational', 'Hospitality'],
  Interiors: ['Residential', 'Commercial', 'Workspaces', 'Hospitality'],
}

const EMPTY = { name: '', project: '', location: '', message: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (v.message.trim().length < 10) e.message = 'Please tell us a little about your project (at least 10 characters).'
  return e
}

function compose(v) {
  return [
    'Hello Studio Chawla,',
    '',
    `Name: ${v.name.trim()}`,
    v.project ? `Project: ${v.project}` : null,
    v.location.trim() ? `Location: ${v.location.trim()}` : null,
    '',
    v.message.trim(),
  ].filter(line => line !== null).join('\n')
}

function Field({ id, label, optional, error, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="optional"> (optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="field-error">{error}</p>}
    </div>
  )
}

function EnquiryForm() {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const form = useRef(null)

  const set = key => e => {
    setV(prev => ({ ...prev, [key]: e.target.value }))
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }))
  }

  const a11y = key => ({
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `enq-${key}-error` : undefined,
  })

  const onSubmit = e => {
    e.preventDefault()
    const found = validate(v)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      form.current.querySelector(`#enq-${first}`)?.focus()
      setStatus('')
      return
    }

    const text = compose(v)
    const via = e.nativeEvent.submitter?.value ?? 'whatsapp'
    if (via === 'email') {
      const subject = `Project enquiry — ${v.name.trim()}`
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
      setStatus('Your email app should open with the message ready. Press send there to reach us.')
    } else {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
      setStatus('WhatsApp should open with your message ready. Press send there to reach us.')
    }
  }

  return (
    <form ref={form} className="form" onSubmit={onSubmit} noValidate aria-describedby="enq-note">
      <Field id="enq-name" label="Name" error={errors.name}>
        <input id="enq-name" name="name" autoComplete="name" value={v.name} onChange={set('name')} required {...a11y('name')} />
      </Field>

      <div className="field-row">
        <Field id="enq-project" label="Project type" optional>
          <div className="select">
            <select id="enq-project" name="project" value={v.project} onChange={set('project')}>
              <option value="">Select</option>
              {Object.entries(PROJECTS).map(([group, list]) => (
                <optgroup key={group} label={group}>
                  {list.map(p => <option key={p} value={`${group} — ${p}`}>{p} {group.toLowerCase()}</option>)}
                </optgroup>
              ))}
            </select>
            <ChevronDown size={18} strokeWidth={1.5} aria-hidden="true" />
          </div>
        </Field>

        <Field id="enq-location" label="Location" optional>
          <input id="enq-location" name="location" autoComplete="address-level2" value={v.location} onChange={set('location')} />
        </Field>
      </div>

      <Field id="enq-message" label="About your project" error={errors.message}>
        <textarea id="enq-message" name="message" rows={5} value={v.message} onChange={set('message')} required {...a11y('message')} />
      </Field>

      <p id="enq-note" className="form-note">
        Choose how to send. Your message opens in WhatsApp or your email app, ready to send.
      </p>

      <div className="form-actions">
        <button type="submit" name="via" value="whatsapp" className="btn btn-light">
          <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" /> Send on WhatsApp
        </button>
        <button type="submit" name="via" value="email" className="btn btn-ghost-light">
          <Mail size={18} strokeWidth={1.5} aria-hidden="true" /> Send by email
        </button>
      </div>

      <p className="form-status" role="status">{status}</p>
    </form>
  )
}

const DIRECT = [
  { Icon: Mail, text: EMAIL, href: `mailto:${EMAIL}` },
  { Icon: Phone, text: PHONE_DISPLAY, href: `tel:${PHONE_TEL}` },
  { Icon: MessageCircle, text: 'WhatsApp', href: `https://wa.me/${WHATSAPP}`, external: true },
  { Icon: Instagram, text: `@${INSTAGRAM}`, href: `https://www.instagram.com/${INSTAGRAM}/`, external: true },
]

export default function Enquire() {
  return (
    <>
      <ParallaxImage
        id="studio"
        widths={[1280, 2560]}
        className="studio-band"
        speed={0.12}
        alt="The Studio Chawla mark framed above a scalloped timber console"
      />

      <section id="enquire" tabIndex={-1} className="enquire section" aria-label="Enquire">
        <BlurText
          as="h2"
          text="Let’s talk about your space."
          className="h2 enquire-title"
          delay={110}
          direction="bottom"
          distance={30}
        />

        <div className="enquire-grid">
          <EnquiryForm />

          <aside className="direct" aria-label="Contact details">
            <h3 className="h3">Or reach us directly</h3>
            <ul>
              {DIRECT.map(({ Icon, text, href, external }) => (
                <li key={href}>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    <Icon size={20} strokeWidth={1.25} aria-hidden="true" />
                    <span>{text}</span>
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                    <ArrowUpRight className="direct-arrow" size={18} strokeWidth={1.25} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <a href="#top" onClick={e => navTo(e, '#top')} className="footer-logo" aria-label="Studio Chawla, back to top">
        <Logo />
      </a>
      <p>© {new Date().getFullYear()} Studio Chawla</p>
    </footer>
  )
}

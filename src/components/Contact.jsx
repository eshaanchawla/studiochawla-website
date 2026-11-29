import { ArrowUpRight, Instagram, Mail, Phone } from 'lucide-react'
import ParallaxImage from './ParallaxImage.jsx'
import AnimatedContent from './reactbits/AnimatedContent.jsx'
import BlurText from './reactbits/BlurText.jsx'
import Logo from './Logo.jsx'
import { navTo } from './Header.jsx'

const EMAIL = 'eshaanchawla1@gmail.com'

const CHANNELS = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail },
  { label: 'Phone', value: '+91 70208 09257', href: 'tel:+917020809257', Icon: Phone },
  { label: 'Instagram', value: '@studio_chawalaa', href: 'https://www.instagram.com/studio_chawalaa/', Icon: Instagram },
]

export default function Contact() {
  return (
    <>
      <ParallaxImage
        id="studio"
        widths={[1280, 2560]}
        className="studio-band"
        speed={0.12}
        alt="Studio Chawla mark framed above a scalloped timber console"
      />

      <section id="contact" className="contact section">
        <p className="label"><span>03</span>Contact</p>

        <BlurText text="Let’s talk about your space." className="contact-title" delay={110} direction="bottom" distance={30} />

        <AnimatedContent className="channels" distance={30} stagger={0.12} duration={1}>
          {CHANNELS.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              className="channel"
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="channel-label"><Icon size={16} strokeWidth={1.25} />{label}</span>
              <span className="channel-value">{value}</span>
              <ArrowUpRight className="channel-arrow" size={20} strokeWidth={1.25} />
            </a>
          ))}
        </AnimatedContent>

        <a className="btn" href={`mailto:${EMAIL}?subject=New%20project%20enquiry`}>
          Start a project <ArrowUpRight size={16} strokeWidth={1.25} />
        </a>
      </section>

      <footer className="footer">
        <a href="#top" onClick={e => navTo(e, '#top')} className="footer-logo"><Logo /></a>
        <p>© {new Date().getFullYear()} Studio Chawla</p>
      </footer>
    </>
  )
}

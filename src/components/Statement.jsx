import ScrollReveal from './reactbits/ScrollReveal.jsx'

export default function Statement() {
  return (
    <section id="studio" className="statement section">
      <p className="label"><span>01</span>Studio</p>
      <ScrollReveal
        containerClassName="statement-reveal"
        textClassName="statement-text"
        baseOpacity={0.12}
        baseRotation={0}
        blurStrength={6}
        effect="fade"
        wordAnimationEnd="center center"
      >
        Homes, workplaces and places to gather — shaped by light, honest material and restraint.
      </ScrollReveal>
    </section>
  )
}

import ScrollReveal from './reactbits/ScrollReveal.jsx'

export default function Statement() {
  return (
    <section id="studio" tabIndex={-1} className="statement section" aria-labelledby="studio-title">
      <h2 id="studio-title" className="sr-only">Studio</h2>
      <ScrollReveal
        as="p"
        containerClassName="statement-reveal"
        textClassName="statement-text"
        baseOpacity={0.25}
        baseRotation={0}
        blurStrength={4}
        effect="fade"
        wordAnimationEnd="center center"
      >
        An architecture and interior design studio. Homes, workplaces and places to gather — shaped by light, honest material and restraint.
      </ScrollReveal>
    </section>
  )
}

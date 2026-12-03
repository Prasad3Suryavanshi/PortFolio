import { Section } from '../components/Section'
import { SectionDivider } from '../components/SectionDivider'

export function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-start justify-center gap-6 px-6 py-24"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Security-led hybrid
        </p>
        <h1
          id="hero-title"
          className="font-display text-6xl leading-[0.9] tracking-tight text-ink sm:text-8xl"
        >
          Prasad Suryavanshi
        </h1>
        <p className="max-w-xl text-lg text-muted">
          Security-led hybrid: cybersecurity work leads, backed by shipped
          full-stack projects.
        </p>
        <p className="rounded-full border border-accent/40 bg-accent-soft px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-accent">
          Open to 2027 security roles
        </p>
      </section>

      <SectionDivider />

      <Section
        id="projects"
        label="01 / Selected work"
        title="Featured projects"
      >
        <p className="max-w-xl text-muted">
          Six projects that show the range: security tooling, developer tools,
          and shipped web work. Case studies are being prepared.
        </p>
      </Section>

      <SectionDivider />

      <Section id="about" label="02 / About" title="A security-led hybrid">
        <p className="max-w-xl text-muted">
          Cybersecurity work leads here. Full-stack projects are the proof that
          ideas leave the notebook and ship.
        </p>
      </Section>

      <SectionDivider />

      <Section
        id="experience"
        label="03 / Experience"
        title="Where the work happened"
      >
        <p className="max-w-xl text-muted">
          Internships and job simulations in data, security, and analysis.
        </p>
      </Section>

      <SectionDivider />

      <Section id="skills" label="04 / Toolkit" title="Skills and proof">
        <p className="max-w-xl text-muted">
          Languages, frameworks, security tooling, and the results that back
          them up.
        </p>
      </Section>

      <SectionDivider />

      <Section id="contact" label="05 / Contact" title="Start a conversation">
        <p className="max-w-xl text-muted">
          Open to 2027 security roles, collaborations, and good conversations.
        </p>
      </Section>
    </>
  )
}

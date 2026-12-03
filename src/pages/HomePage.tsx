import { Section } from '../components/Section'
import { SectionDivider } from '../components/SectionDivider'
import { profile, sectionCopy } from '../content'

export function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="mx-auto flex min-h-[calc(100svh-9rem)] max-w-6xl flex-col items-start justify-center gap-6 px-6 py-24 md:min-h-[calc(100svh-4rem)]"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {profile.role}
        </p>
        <h1
          id="hero-title"
          className="font-display text-6xl leading-[0.9] tracking-tight text-ink sm:text-8xl"
        >
          {profile.name}
        </h1>
        <p className="max-w-xl text-lg text-muted">{profile.positioning}</p>
        <p className="rounded-full border border-accent/40 bg-accent-soft px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-accent">
          {profile.status}
        </p>
      </section>

      <SectionDivider />

      <Section
        id="projects"
        label={sectionCopy.projects.label}
        title={sectionCopy.projects.title}
      >
        <p className="max-w-xl text-muted">{sectionCopy.projects.body}</p>
      </Section>

      <SectionDivider />

      <Section
        id="about"
        label={sectionCopy.about.label}
        title={sectionCopy.about.title}
      >
        <p className="max-w-xl text-muted">{sectionCopy.about.body}</p>
      </Section>

      <SectionDivider />

      <Section
        id="experience"
        label={sectionCopy.experience.label}
        title={sectionCopy.experience.title}
      >
        <p className="max-w-xl text-muted">{sectionCopy.experience.body}</p>
      </Section>

      <SectionDivider />

      <Section
        id="skills"
        label={sectionCopy.skills.label}
        title={sectionCopy.skills.title}
      >
        <p className="max-w-xl text-muted">{sectionCopy.skills.body}</p>
      </Section>

      <SectionDivider />

      <Section
        id="contact"
        label={sectionCopy.contact.label}
        title={sectionCopy.contact.title}
      >
        <p className="max-w-xl text-muted">{sectionCopy.contact.body}</p>
      </Section>
    </>
  )
}

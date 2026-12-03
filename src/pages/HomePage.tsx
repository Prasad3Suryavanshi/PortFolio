import { BentoCard } from '../components/BentoCard'
import { profile, sectionCopy } from '../content'

export function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl flex-col items-center justify-center gap-6 px-6 py-24 text-center md:min-h-[calc(100svh-4rem)]"
      >
        <span aria-hidden="true" className="h-px w-16 bg-accent" />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {profile.role}
        </p>
        <h1
          id="hero-title"
          className="font-display text-6xl leading-[0.9] tracking-tight text-ink sm:text-8xl"
        >
          {profile.name}
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-muted">
          {profile.positioning}
        </p>
        <p className="w-fit rounded-full border border-accent/50 px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-accent">
          {profile.status}
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[minmax(9rem,auto)]">
          <BentoCard
            id="about"
            label={sectionCopy.about.label}
            title={sectionCopy.about.title}
            className="md:col-span-2 md:row-span-2"
          >
            <p>{sectionCopy.about.body}</p>
          </BentoCard>

          <BentoCard
            id="projects"
            label={sectionCopy.projects.label}
            title={sectionCopy.projects.title}
            className="md:col-span-4 md:row-span-2"
          >
            <p>{sectionCopy.projects.body}</p>
          </BentoCard>

          <BentoCard
            id="experience"
            label={sectionCopy.experience.label}
            title={sectionCopy.experience.title}
            className="md:col-span-3"
          >
            <p>{sectionCopy.experience.body}</p>
          </BentoCard>

          <BentoCard
            id="skills"
            label={sectionCopy.skills.label}
            title={sectionCopy.skills.title}
            className="md:col-span-3"
          >
            <p>{sectionCopy.skills.body}</p>
          </BentoCard>

          <BentoCard
            id="contact"
            label={sectionCopy.contact.label}
            title={sectionCopy.contact.title}
            className="md:col-span-6"
          >
            <p>{sectionCopy.contact.body}</p>
          </BentoCard>
        </div>
      </div>
    </>
  )
}

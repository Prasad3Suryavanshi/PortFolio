import { BENTO_TILE, BentoCard } from '../components/BentoCard'
import { profile, sectionCopy } from '../content'

export function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[minmax(9rem,auto)]">
        <section
          aria-labelledby="hero-title"
          className={`${BENTO_TILE} justify-center gap-5 md:col-span-4 md:row-span-2`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
          >
            <span className="circuit-flash block h-px w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-accent/10 blur-3xl"
          />
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent">
            {profile.role}
          </p>
          <h1
            id="hero-title"
            className="font-display text-5xl leading-[0.9] tracking-tight text-ink sm:text-7xl"
          >
            {profile.name}
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted">
            {profile.positioning}
          </p>
          <p className="w-fit rounded-full border border-accent/40 bg-accent-soft px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.15em] text-accent">
            {profile.status}
          </p>
        </section>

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
          className="md:col-span-3 md:row-span-2"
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
  )
}

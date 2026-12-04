import { BentoCard } from '../components/BentoCard'
import { GlyphMatrix } from '../components/GlyphMatrix'
import { LiquidGlassPill } from '../components/LiquidGlassPill'
import { MorphingText } from '../components/MorphingText'
import { ProjectCard } from '../components/ProjectCard'
import { profile, projects, sectionCopy } from '../content'
import { onSectionLinkClick } from '../lib/sectionNavigation'

export function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-24 text-center md:px-8"
      >
        <GlyphMatrix className="glyph-matrix absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-7">
          <LiquidGlassPill>{profile.status}</LiquidGlassPill>

          <div className="min-h-[1.5rem] font-mono text-[0.72rem] uppercase tracking-[0.2em] text-accent sm:text-[0.78rem]">
            <MorphingText texts={profile.roles} />
          </div>

          <h1
            id="hero-title"
            className="max-w-[12ch] font-mono text-6xl leading-[0.95] font-bold tracking-[-0.03em] text-balance text-ink sm:text-7xl lg:text-8xl"
          >
            {profile.name}
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted">
            {profile.intro}
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              onClick={(event) => onSectionLinkClick(event, 'projects')}
              className="inline-flex items-center rounded-full border border-accent bg-accent px-6 py-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-accent-ink transition-colors hover:bg-transparent hover:text-accent"
            >
              View projects
            </a>
            <a
              href="#contact"
              onClick={(event) => onSectionLinkClick(event, 'contact')}
              className="inline-flex items-center rounded-full border border-line bg-surface/70 px-6 py-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent/40 hover:text-accent"
            >
              Contact me
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pt-6 pb-24 sm:pt-10 sm:pb-32 md:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:auto-rows-[minmax(9rem,auto)]">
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
            contentClassName="max-w-none"
          >
            <p className="max-w-[46ch]">{sectionCopy.projects.body}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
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

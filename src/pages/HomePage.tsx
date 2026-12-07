import { useEffect, useState } from 'react'
import { AboutNarrative } from '../components/AboutNarrative'
import { AchievementList } from '../components/AchievementList'
import { BentoCard } from '../components/BentoCard'
import { CertificationList, CertificationsZoomContent } from '../components/CertificationList'
import { ContactPanel } from '../components/ContactPanel'
import { ExperienceList } from '../components/ExperienceList'
import { GlyphMatrix } from '../components/GlyphMatrix'
import { LiquidGlassPill } from '../components/LiquidGlassPill'
import { MorphingText } from '../components/MorphingText'
import { ProjectsGrid } from '../components/ProjectsGrid'
import { SkillsProof, SkillsZoomContent } from '../components/SkillsProof'
import { ZoomDialog } from '../components/ZoomDialog'
import { profile, sectionCopy } from '../content'
import { onSectionLinkClick } from '../lib/sectionNavigation'

export function HomePage() {
  const [skillsOpen, setSkillsOpen] = useState(false)
  const [certificationsOpen, setCertificationsOpen] = useState(false)

  useEffect(() => {
    document.title = 'Prasad Suryavanshi — Security-led hybrid'
  }, [])

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-24 text-center md:px-8"
      >
        <GlyphMatrix className="glyph-matrix absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-7">
          <LiquidGlassPill>{profile.status}</LiquidGlassPill>

          <div className="min-h-[1.6rem] font-mono text-[0.8rem] uppercase tracking-[0.18em] text-accent sm:text-[0.86rem]">
            <MorphingText texts={profile.roles} />
          </div>

          <h1
            id="hero-title"
            className="max-w-[12ch] font-mono text-6xl leading-[0.95] font-bold tracking-[-0.03em] text-balance text-ink sm:text-7xl lg:text-8xl"
          >
            {profile.name}
          </h1>

          <p className="max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
            {profile.intro}
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              onClick={(event) => onSectionLinkClick(event, 'projects')}
              className="inline-flex items-center rounded-full border border-accent bg-accent px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent-ink transition-colors hover:bg-transparent hover:text-accent"
            >
              View projects
            </a>
            <a
              href="#contact"
              onClick={(event) => onSectionLinkClick(event, 'contact')}
              className="inline-flex items-center rounded-full border border-line bg-surface/70 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-accent/40 hover:text-accent"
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
            className="md:col-span-6"
          >
            <AboutNarrative />
          </BentoCard>

          <BentoCard
            id="projects"
            label={sectionCopy.projects.label}
            title={sectionCopy.projects.title}
            className="md:col-span-6"
          >
            <p className="text-pretty">{sectionCopy.projects.body}</p>
            <ProjectsGrid />
          </BentoCard>

          <div className="grid gap-5 md:col-span-2">
            <BentoCard
              id="skills"
              label={sectionCopy.skills.label}
              title={sectionCopy.skills.title}
              compact
              onOpen={() => setSkillsOpen(true)}
              expandLabel="Open skills details"
            >
              <SkillsProof />
            </BentoCard>

            <BentoCard
              id="certifications"
              label={sectionCopy.certifications.label}
              title={sectionCopy.certifications.title}
              compact
              onOpen={() => setCertificationsOpen(true)}
              expandLabel="Open certifications details"
            >
              <CertificationList />
            </BentoCard>
          </div>

          <BentoCard
            id="achievements"
            label={sectionCopy.achievements.label}
            title={sectionCopy.achievements.title}
            className="md:col-span-4"
          >
            <AchievementList />
          </BentoCard>

          <BentoCard
            id="experience"
            label={sectionCopy.experience.label}
            title={sectionCopy.experience.title}
            className="md:col-span-6"
          >
            <ExperienceList />
          </BentoCard>
        </div>
      </div>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative flex min-h-[100dvh] w-full flex-col justify-center border-t border-line bg-surface px-6 py-12 [scroll-margin-top:-1.5rem] md:px-8"
      >
        <div className="mx-auto w-full max-w-6xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            {sectionCopy.contact.label}
          </p>
          <h2
            id="contact-title"
            className="mt-4 max-w-[20ch] text-3xl leading-[1.05] tracking-[-0.02em] text-ink sm:text-4xl"
          >
            {sectionCopy.contact.title}
          </h2>
          <div className="mt-5 text-base leading-7 text-pretty text-muted sm:text-[1.05rem] sm:leading-8">
            <ContactPanel />
          </div>
        </div>
      </section>

      <ZoomDialog
        open={skillsOpen}
        onClose={() => setSkillsOpen(false)}
        label={sectionCopy.skills.label}
        title={sectionCopy.skills.title}
      >
        <SkillsZoomContent />
      </ZoomDialog>

      <ZoomDialog
        open={certificationsOpen}
        onClose={() => setCertificationsOpen(false)}
        label={sectionCopy.certifications.label}
        title={sectionCopy.certifications.title}
      >
        <CertificationsZoomContent />
      </ZoomDialog>
    </>
  )
}

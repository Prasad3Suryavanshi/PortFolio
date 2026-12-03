import { profile } from '../content'

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="px-6 pt-14 text-center md:px-8">
        <p
          aria-hidden="true"
          className="initials-fade font-display text-[clamp(8rem,30vw,20rem)] leading-[0.8] font-semibold tracking-[-0.07em] text-accent/15"
        >
          {profile.initials}
        </p>
      </div>
      <div className="mx-auto flex max-w-6xl justify-center px-6 pt-2 pb-12 text-center md:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
          {profile.name}
        </p>
      </div>
    </footer>
  )
}

import { footer } from '../content'

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{footer.note}</p>
        <p className="font-mono text-xs tracking-wide">Security-led hybrid</p>
      </div>
    </footer>
  )
}

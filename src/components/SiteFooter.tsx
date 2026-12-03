export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Prasad Suryavanshi — building a security career in Japan.</p>
        <p className="font-mono text-xs tracking-wide text-muted/80">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}

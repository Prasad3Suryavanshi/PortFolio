import { certifications } from '../content'

function CertificationItems({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {certifications.map((certification) => (
        <li
          key={`${certification.name}-${certification.issuer ?? ''}`}
          className="border-b border-line/70 py-2.5 last:border-b-0"
        >
          <p className="text-sm leading-5 text-ink">{certification.name}</p>
          {certification.issuer ? (
            <p className="mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-muted">
              {certification.issuer}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

export function CertificationList() {
  return (
    <div className="cert-marquee relative h-52 overflow-hidden">
      <div className="cert-marquee-track">
        <CertificationItems />
        <CertificationItems hidden />
      </div>
    </div>
  )
}

export function CertificationsZoomContent() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {certifications.map((certification) => (
        <li
          key={`${certification.name}-${certification.issuer ?? ''}`}
          className="rounded-xl border border-line bg-background/40 px-4 py-3"
        >
          <p className="text-sm leading-6 text-ink">{certification.name}</p>
          {certification.issuer ? (
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted">
              {certification.issuer}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

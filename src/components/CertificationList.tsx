import { certifications, sectionCopy } from '../content'

export function CertificationList() {
  return (
    <div>
      <p>{sectionCopy.certifications.body}</p>
      <ul className="mt-6 space-y-3">
        {certifications.map((certification) => (
          <li
            key={`${certification.name}-${certification.issuer ?? ''}`}
            className="flex items-start gap-3"
          >
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            />
            <div>
              <p className="text-sm leading-6 text-ink">{certification.name}</p>
              {certification.issuer ? (
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  {certification.issuer}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

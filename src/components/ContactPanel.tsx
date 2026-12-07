import { useState, type ReactNode } from 'react'
import { contact, profile, sectionCopy } from '../content'
import { buildVCard } from '../lib/vcard'
import { ContactForm, type FormOutcome } from './ContactForm'
import { QrVCard } from './QrVCard'

function ContactFact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-accent">
        {label}
      </dt>
      <dd className="mt-1 text-sm leading-6 text-ink sm:text-base">{children}</dd>
    </div>
  )
}

export function ContactPanel() {
  const vcard = buildVCard({
    name: profile.name,
    title: profile.role,
    email: contact.email,
    github: contact.github,
    linkedin: contact.linkedin,
    portfolio: contact.portfolio,
  })

  // The pulse belongs to the form's outer box, not the <form> itself. Each
  // outcome bumps a sequence number so the animation restarts even when two
  // failures happen back to back.
  const [pulse, setPulse] = useState<{ tone: FormOutcome; seq: number } | null>(
    null,
  )

  const pulseClass = pulse
    ? ` contact-form-shell is-pulse-${pulse.tone} pulse-${pulse.seq % 2 ? 'b' : 'a'}`
    : ''

  function startPulse(tone: FormOutcome) {
    setPulse((current) => ({ tone, seq: (current?.seq ?? 0) + 1 }))
  }

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-start md:gap-12">
      <div className="flex flex-col gap-6">
        <p className="max-w-xl">{sectionCopy.contact.body}</p>

        <dl className="grid gap-4 sm:grid-cols-2">
          <ContactFact label="Email">{contact.emailDisplay}</ContactFact>
          <div className="space-y-4">
            <ContactFact label="LinkedIn">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline decoration-accent/40 underline-offset-4"
              >
                linkedin.com/in/prasad-suryavanshi
              </a>
            </ContactFact>
            <ContactFact label="GitHub">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline decoration-accent/40 underline-offset-4"
              >
                github.com/Prasad3Suryavanshi
              </a>
            </ContactFact>
          </div>
        </dl>

        <div className="flex flex-col items-start gap-2">
          <QrVCard vcard={vcard} href={contact.contactCard} />
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted">
            scan → vCard
          </p>
        </div>
      </div>

      <div
        className={`rounded-xl border border-line p-5 sm:p-6${pulseClass}`}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setPulse(null)
        }}
      >
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
          // Send a message
        </p>
        <ContactForm onOutcome={startPulse} />
      </div>
    </div>
  )
}

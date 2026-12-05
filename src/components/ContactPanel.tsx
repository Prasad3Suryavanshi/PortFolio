import type { ReactNode } from 'react'
import { contact, profile, sectionCopy } from '../content'
import { buildVCard } from '../lib/vcard'
import { ContactForm } from './ContactForm'
import { ContactRipple } from './ContactRipple'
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

  return (
    <div className="relative">
      <ContactRipple />
      <div className="relative grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-center">
        <div>
          <p>{sectionCopy.contact.body}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <ContactFact label="Email">{contact.emailDisplay}</ContactFact>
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
          </dl>
        </div>

        <div className="flex flex-col items-center gap-3 md:items-end">
          <QrVCard vcard={vcard} href={contact.contactCard} />
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
            scan → vCard
          </p>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-2xl border-t border-line pt-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
          // Send a message
        </p>
        <ContactForm />
      </div>
    </div>
  )
}

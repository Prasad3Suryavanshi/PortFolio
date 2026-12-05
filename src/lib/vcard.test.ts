import { describe, expect, it } from 'vitest'
import { buildVCard, type VCardContact } from './vcard'

const sample: VCardContact = {
  name: 'Prasad Suryavanshi',
  title: 'Security-led hybrid',
  email: 'prasadsuryavanshi.110306@gmail.com',
  github: 'https://github.com/Prasad3Suryavanshi',
  linkedin: 'https://in.linkedin.com/in/prasad-suryavanshi',
  portfolio: 'https://prasad3suryavanshi.github.io/PortFolio/',
}

describe('buildVCard', () => {
  it('builds a vCard 3.0 with the profile links and CRLF endings', () => {
    const card = buildVCard(sample)

    expect(card.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n')).toBe(true)
    expect(card.endsWith('END:VCARD\r\n')).toBe(true)
    expect(card).toContain('N:Suryavanshi;Prasad;;;')
    expect(card).toContain('FN:Prasad Suryavanshi')
    expect(card).toContain('TITLE:Security-led hybrid')
    expect(card).toContain(
      'EMAIL;TYPE=INTERNET:prasadsuryavanshi.110306@gmail.com',
    )
    expect(card).toContain('URL:https://github.com/Prasad3Suryavanshi')
    expect(card).toContain(
      'URL:https://in.linkedin.com/in/prasad-suryavanshi',
    )
    expect(card).toContain(
      'URL:https://prasad3suryavanshi.github.io/PortFolio/',
    )
    expect(card.replace(/\r\n/g, '')).not.toContain('\n')
  })

  it('escapes characters that would break vCard line structure', () => {
    const card = buildVCard({
      ...sample,
      name: 'A;B\\C,D',
      title: 'Line\nBreak',
    })

    expect(card).toContain('FN:A\\;B\\\\C\\,D')
    expect(card).toContain('TITLE:Line\\nBreak')
  })
})

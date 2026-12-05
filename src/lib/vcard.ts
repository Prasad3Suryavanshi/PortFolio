export type VCardContact = {
  name: string
  title: string
  email: string
  github: string
  linkedin: string
  portfolio: string
}

function escapeVCard(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
}

export function buildVCard(contact: VCardContact): string {
  const parts = contact.name.trim().split(/\s+/)
  const firstName =
    parts.length > 1 ? parts.slice(0, -1).join(' ') : contact.name
  const lastName = parts.length > 1 ? parts[parts.length - 1] : ''

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCard(lastName)};${escapeVCard(firstName)};;;`,
    `FN:${escapeVCard(contact.name)}`,
    `TITLE:${escapeVCard(contact.title)}`,
    `EMAIL;TYPE=INTERNET:${escapeVCard(contact.email)}`,
    `URL:${escapeVCard(contact.github)}`,
    `URL:${escapeVCard(contact.linkedin)}`,
    `URL:${escapeVCard(contact.portfolio)}`,
    'END:VCARD',
  ]

  return `${lines.join('\r\n')}\r\n`
}

export type NavigationItem = {
  label: string
  sectionId: string
}

export const profile = {
  name: 'Prasad Suryavanshi',
  role: 'Security-led hybrid',
  positioning:
    'Security-led hybrid: cybersecurity work leads, backed by shipped full-stack projects.',
  status: 'Open to 2027 security roles',
  japanGoal: 'building a security career in Japan',
}

export const navigation: NavigationItem[] = [
  { label: 'Projects', sectionId: 'projects' },
  { label: 'About', sectionId: 'about' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Contact', sectionId: 'contact' },
]

export const sectionCopy = {
  projects: {
    label: '01 / Selected work',
    title: 'Featured projects',
    body: 'Six projects that show the range: security tooling, developer tools, and shipped web work. Case studies are being prepared.',
  },
  about: {
    label: '02 / About',
    title: 'A security-led hybrid',
    body: 'Cybersecurity work leads here. Full-stack projects are the proof that ideas leave the notebook and ship. The longer goal is building a security career in Japan.',
  },
  experience: {
    label: '03 / Experience',
    title: 'Where the work happened',
    body: 'Internships and job simulations in data, security, and analysis.',
  },
  skills: {
    label: '04 / Toolkit',
    title: 'Skills and proof',
    body: 'Languages, frameworks, security tooling, and the results that back them up.',
  },
  contact: {
    label: '05 / Contact',
    title: 'Start a conversation',
    body: 'Open to 2027 security roles, collaborations, and good conversations.',
  },
} as const

export const footer = {
  note: 'Prasad Suryavanshi — building a security career in Japan.',
}

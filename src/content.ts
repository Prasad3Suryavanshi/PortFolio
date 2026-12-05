export type ProjectLink = {
  label: string
  href: string
  kind: 'repo' | 'live' | 'package'
}

export type Project = {
  slug: string
  title: string
  year: string
  summary: string
  problem: string
  approach: string
  stack: string[]
  outcome: string
  links: ProjectLink[]
}

export type ExperienceEntry = {
  role: string
  organisation: string
  period: string
  location: string
  bullets: string[]
}

export type SkillGroup = {
  label: string
  items: string[]
}

export type Achievement = {
  title: string
  placement?: string
  description: string
}

export type Certification = {
  name: string
  issuer?: string
}

export const profile = {
  name: 'Prasad Suryavanshi',
  initials: 'PS',
  role: 'Security-led hybrid',
  roles: ['Security-led hybrid', 'CTF player', 'Full-stack builder'],
  intro:
    'Cybersecurity leads the work. I build full-stack tools so the ideas actually ship.',
  positioning:
    'Security-led hybrid: cybersecurity work leads, backed by shipped full-stack projects.',
  status: 'Open to 2027 security roles',
  location: 'Hyderabad, India',
  focusAreas: 'Full-stack engineering, applied security',
  languages: 'English (C1), Hindi, Marathi',
  graduation: 'B.Tech student, graduating May 2027',
  japanGoal:
    'Build a career in Japan and contribute to both the Japanese and Indian tech ecosystems.',
}

export const contact = {
  email: 'prasadsuryavanshi.110306@gmail.com',
  emailDisplay: 'prasadsuryavanshi [dot] 110306 [at] gmail [dot] com',
  github: 'https://github.com/Prasad3Suryavanshi',
  linkedin: 'https://in.linkedin.com/in/prasad-suryavanshi',
  portfolio: 'https://prasad3suryavanshi.github.io/PortFolio/',
  contactCard: 'https://prasad3suryavanshi.github.io/ContactCard/',
} as const

export const inquiryTypes = [
  { value: 'hiring', label: 'Hiring / Job opportunity' },
  { value: 'collab', label: 'Collaborating on a project' },
  { value: 'general', label: 'Just saying hi / Simple contact' },
] as const

export const projects: Project[] = [
  {
    slug: 'focuscode',
    title: 'FocusCode',
    year: '2026',
    summary:
      'VS Code extension that dims code outside the active block so the function you are editing stands out.',
    problem:
      'Large files make it easy to lose the block you are actually changing.',
    approach:
      'Uses VS Code folding ranges to detect the active scope and dims the rest, with multi-cursor and fixed-line modes.',
    stack: ['TypeScript', 'VS Code API', 'Node.js'],
    outcome:
      'Shipped as a focused editor extension for reading and editing code in context.',
    links: [
      {
        label: 'FocusCode repository',
        href: 'https://github.com/Prasad3Suryavanshi/FocusCode',
        kind: 'repo',
      },
    ],
  },
  {
    slug: 'chotu',
    title: 'chotu',
    year: '2026',
    summary:
      'URL shortener with redirect logic and TTL-based link expiry, built on serverless Redis.',
    problem:
      'Short links need to resolve fast and expire cleanly without manual cleanup.',
    approach:
      'Built a small redirect service on Vercel with Upstash Redis handling storage and TTL expiry.',
    stack: ['JavaScript', 'Vercel', 'Upstash Redis'],
    outcome: 'Live short-link service with automatic expiry.',
    links: [
      {
        label: 'chotu repository',
        href: 'https://github.com/Prasad3Suryavanshi/CHOTU',
        kind: 'repo',
      },
      {
        label: 'chotu live site',
        href: 'https://chotu-eight.vercel.app',
        kind: 'live',
      },
    ],
  },
  {
    slug: 'newsposter-otter',
    title: 'newsposter & otter',
    year: '2026',
    summary:
      'Two utility-first CSS/HTML5 frameworks, SOLID-aligned and published to npm and jsDelivr.',
    problem:
      'Small projects need lightweight styling primitives without dragging in a heavy framework.',
    approach:
      'Designed and published two focused CSS frameworks with utility classes and simple distribution.',
    stack: ['CSS', 'HTML5', 'npm', 'jsDelivr'],
    outcome: 'Published as reusable packages for quick frontend work.',
    links: [
      {
        label: 'newsposter repository',
        href: 'https://github.com/Prasad3Suryavanshi/NewsPoster',
        kind: 'repo',
      },
      {
        label: 'otter repository',
        href: 'https://github.com/Prasad3Suryavanshi/Otter',
        kind: 'repo',
      },
      {
        label: 'newsposter on jsDelivr',
        href: 'https://www.jsdelivr.com/package/npm/newsposter',
        kind: 'package',
      },
    ],
  },
  {
    slug: 'saucypass',
    title: 'saucypass',
    year: '2025',
    summary:
      'Open-source Python library for pronounceable, cryptographically secure passwords.',
    problem:
      'Strong passwords are often hard to remember, and memorable ones are often weak.',
    approach:
      'Generates pronounceable passwords with cryptographic randomness and ships as a Python package.',
    stack: ['Python', 'Cryptography', 'PyPI'],
    outcome: 'Open-source package for generating usable secure passwords.',
    links: [
      {
        label: 'saucypass repository',
        href: 'https://github.com/Prasad3Suryavanshi/SaucyPass',
        kind: 'repo',
      },
      {
        label: 'saucypass on PyPI',
        href: 'https://pypi.org/project/SaucyPass/',
        kind: 'package',
      },
    ],
  },
  {
    slug: 'ftp-secure-transfer',
    title: 'FTP secure transfer',
    year: '2025',
    summary:
      'Secure CLI for local-network file transfer over custom protocols, built with a team of three.',
    problem:
      'Moving files across a local network needs a simple flow without giving up on security basics.',
    approach:
      'Built a Python CLI around custom transfer protocols and clear command-line workflows.',
    stack: ['Python', 'CLI', 'Networking'],
    outcome: 'Team-built file transfer tool for local-network use.',
    links: [
      {
        label: 'FTP secure transfer repository',
        href: 'https://github.com/Prasad3Suryavanshi/FTP_App',
        kind: 'repo',
      },
    ],
  },
  {
    slug: 'terminal-clock',
    title: 'terminal clock',
    year: '2025',
    summary:
      'Customizable terminal clock CLI published to PyPI.',
    problem:
      'A terminal clock should be easy to install and tweak without getting in the way.',
    approach:
      'Built a small Python CLI with configurable display options and packaged it for PyPI.',
    stack: ['Python', 'CLI', 'PyPI'],
    outcome: 'Published CLI utility for terminal-first setups.',
    links: [
      {
        label: 'terminal clock repository',
        href: 'https://github.com/Prasad3Suryavanshi/Terminal-Clock-ASDFGH',
        kind: 'repo',
      },
      {
        label: 'terminal clock on PyPI',
        href: 'https://pypi.org/project/ASDFGH/',
        kind: 'package',
      },
    ],
  },
]

export const experience: ExperienceEntry[] = [
  {
    role: 'Data Analysis Intern',
    organisation: 'Vodafone Idea',
    period: 'Sep – Oct 2025',
    location: 'Remote, India',
    bullets: [
      'Built SQL and Python tools to validate and explore data, streamlining recurring reporting.',
      'Prototyped SQL queries with AI-assisted tooling, cutting analysis turnaround time.',
    ],
  },
  {
    role: 'Security Analyst Job Simulation',
    organisation: 'Deloitte Australia (Forage)',
    period: 'Feb 2025',
    location: 'Virtual',
    bullets: [
      'Analyzed incident logs and drafted response plans.',
      'Documented vulnerabilities in structured reports for stakeholders.',
      'Ran simulated web security audits and network analysis.',
    ],
  },
  {
    role: 'Data Analysis Job Simulation',
    organisation: 'JPMorgan Chase',
    period: 'Jun 2024',
    location: 'Virtual',
    bullets: ['Built financial dashboards and automated recurring reports.'],
  },
  {
    role: 'Excel Skills Job Simulation',
    organisation: 'Forage',
    period: 'Jun 2024',
    location: 'Remote',
    bullets: ['Used MS Excel for data analysis and planning.'],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['JavaScript', 'HTML5', 'CSS'],
  },
  {
    label: 'Languages',
    items: ['Python', 'C++', 'C', 'SQL', 'Bash'],
  },
  {
    label: 'Security',
    items: ['Web security', 'networking', 'secure coding'],
  },
  {
    label: 'Tools',
    items: ['Git/GitHub', 'Vercel CI/CD', 'npm', 'pip', 'Linux'],
  },
  {
    label: 'AI',
    items: ['LLM code refactoring', 'AI-driven analysis', 'agentic SDD'],
  },
]

export const achievements: Achievement[] = [
  {
    title: 'jailCTF 2026',
    placement: '#62 globally',
    description:
      'Solved AI-assisted challenges in reverse engineering, OSINT, and payload construction.',
  },
  {
    title: 'NDIAS Automotive/IoT CTF',
    placement: '#162',
    description: 'Embedded and networked systems security.',
  },
  {
    title: 'picoCTF 2026, Team Solus Data',
    placement: '#941 globally',
    description: 'Independent problem-solving under time pressure.',
  },
  {
    title: 'GDG / IIT Hyderabad AI Workshop',
    description:
      'Completed intensive AI training and joined CTF collaboration workshops. Contributor to the kana-dojo open-source repository.',
  },
]

export const certifications: Certification[] = [
  { name: 'Fortinet NSE 1 Certified', issuer: 'Fortinet' },
  { name: 'Fortinet NSE 2 Certified', issuer: 'Fortinet' },
  { name: 'Fundamentals of Business Analysis' },
  { name: 'Intro to Data Science', issuer: 'Cisco' },
  { name: 'Python for Data Science', issuer: 'NPTEL' },
  { name: 'Cyber Job Simulation', issuer: 'Deloitte' },
  { name: 'Excel Skills', issuer: 'JPMorgan' },
  { name: 'English C1', issuer: 'Cambridge' },
  { name: 'Full Stack Web', issuer: 'MRCET' },
  { name: 'Generative AI', issuer: 'IIT Hyderabad' },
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
    body: 'Computer science undergraduate focused on threat analysis and data systems. I build tools across the stack — from CLI utilities and web frameworks to security-focused extensions — and learn by shipping.',
  },
  experience: {
    label: '03 / Experience',
    title: 'Where the work happened',
    body: 'Internships and job simulations in data, security, and analysis.',
  },
  skills: {
    label: '04 / Toolkit',
    title: 'Skills',
    body: 'Languages, frameworks, security tooling, and the workflow behind the work.',
  },
  achievements: {
    label: '05 / Achievements',
    title: 'CTF and achievements',
    body: 'Competitive security work and the community around it.',
  },
  certifications: {
    label: '06 / Credentials',
    title: 'Certifications',
    body: 'Baseline credentials across security, data, and web.',
  },
  contact: {
    label: '07 / Contact',
    title: 'Start a conversation',
    body: 'Open to 2027 security roles, collaborations, and good conversations.',
  },
} as const



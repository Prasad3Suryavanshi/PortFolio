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
  japanGoal: 'building a security career in Japan',
}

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



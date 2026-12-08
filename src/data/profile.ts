export const site = {
  url: 'https://jakestarkey.dev',
  name: 'Jake Starkey',
  title: 'Jake Starkey — Systems Architect & CTO',
  description:
    'Systems architect and CEO & founder of Starkey Digital. 10+ years building and scaling high-performance systems, from architecture to the deployment pipeline.',
}

export const links = {
  email: 'jake.starkey@starkeydigital.com',
  mailto: 'mailto:jake.starkey@starkeydigital.com',
  github: 'https://github.com/datstarkey',
  starkeyDigital: 'https://starkeydigital.com',
}

export interface Lens {
  id: string
  label: string
  headline: string
  lines: string[]
}

export const lenses: Lens[] = [
  {
    id: 'architect',
    label: 'Architect',
    headline: 'Systems built to scale.',
    lines: [
      'Frontend, backend and data designed as one system.',
      'Lean, fast and production-ready by default.',
      'APIs in REST or GraphQL; data in PostgreSQL, Redis and Elasticsearch.',
    ],
  },
  {
    id: 'cto',
    label: 'CTO',
    headline: 'Engineering that answers to the business.',
    lines: [
      'CEO and founder of Starkey Digital.',
      'Owns the whole picture, from architecture to the deployment pipeline.',
      'Open to conversations about fractional CTO work.',
    ],
  },
  {
    id: 'operator',
    label: 'Operator',
    headline: 'Shipping, made boring.',
    lines: [
      'Kubernetes, GitOps and Terraform across AWS and Azure.',
      'CI/CD pipelines that make releases a non-event.',
      'Still hands-on: Helm, ArgoCD, kubectl.',
    ],
  },
]

export const spec: { label: string; value: string; lenses: string }[] = [
  { label: 'Name', value: 'Jake Starkey', lenses: '' },
  { label: 'Role', value: 'Systems Architect', lenses: 'architect' },
  { label: 'Company', value: 'Starkey Digital, CEO\u00a0& founder', lenses: 'cto' },
  { label: 'Base', value: 'North West, UK', lenses: '' },
  { label: 'Service', value: '10+ years', lenses: 'cto' },
  {
    label: 'Preferred',
    value: 'Svelte\u00a0· SvelteKit\u00a0· ASP.NET\u00a0Core',
    lenses: 'architect',
  },
  { label: 'Infra', value: 'Kubernetes\u00a0· GitOps\u00a0· Terraform', lenses: 'operator' },
  { label: 'Cloud', value: 'AWS\u00a0· Azure', lenses: 'operator' },
  { label: 'Handle', value: 'datstarkey', lenses: '' },
]

export const channelLenses: Record<string, string> = {
  frontend: 'architect cto',
  backend: 'architect cto',
  'devops-cloud': 'operator cto',
  cicd: 'operator cto',
  databases: 'architect cto',
  testing: 'operator cto',
}

export const preferred = new Set([
  'Svelte',
  'SvelteKit',
  'ASP.NET Core',
  'Kubernetes',
  'GitOps',
  'Terraform',
])

export const stations = [
  { id: 'top', label: 'Instrument' },
  { id: 'profile', label: 'Profile' },
  { id: 'systems', label: 'Systems' },
  { id: 'contact', label: 'Contact' },
]

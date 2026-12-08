export const links = {
  email: 'jakestarkey@gmail.com',
  mailto: 'mailto:jakestarkey@gmail.com',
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
      'High-performance systems, designed to scale.',
      'Lean, fast and production-ready by default.',
      'Svelte, SvelteKit and ASP.NET Core by preference.',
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
  { label: 'Company', value: 'Starkey Digital, CEO & founder', lenses: 'cto' },
  { label: 'Base', value: 'North West, UK', lenses: '' },
  { label: 'Service', value: '10+ years', lenses: 'cto' },
  { label: 'Preferred', value: 'Svelte · SvelteKit · ASP.NET Core', lenses: 'architect' },
  { label: 'Infra', value: 'Kubernetes · GitOps · Terraform', lenses: 'operator' },
  { label: 'Cloud', value: 'AWS · Azure', lenses: 'operator' },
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

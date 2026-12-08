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
      '10+ years designing and scaling high-performance systems.',
      'Architecture decisions down to the deployment pipeline.',
      'Svelte, SvelteKit and ASP.NET Core by preference.',
    ],
  },
  {
    id: 'cto',
    label: 'CTO',
    headline: 'Engineering that answers to the business.',
    lines: [
      'CEO and founder of Starkey Digital.',
      'The right tool for the job, not the fashionable one.',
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

export const spec: { label: string; value: string }[] = [
  { label: 'Name', value: 'Jake Starkey' },
  { label: 'Role', value: 'Systems Architect' },
  { label: 'Company', value: 'Starkey Digital, CEO & founder' },
  { label: 'Base', value: 'North West, UK' },
  { label: 'Service', value: '10+ years' },
  { label: 'Preferred', value: 'Svelte · SvelteKit · ASP.NET Core' },
  { label: 'Infra', value: 'Kubernetes · GitOps · Terraform' },
  { label: 'Cloud', value: 'AWS · Azure' },
  { label: 'Handle', value: 'datstarkey' },
]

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

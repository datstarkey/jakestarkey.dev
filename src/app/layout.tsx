import type { Metadata, Viewport } from 'next'
import { Archivo, Martian_Mono } from 'next/font/google'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

const martian = Martian_Mono({
  subsets: ['latin'],
  variable: '--font-martian',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jake Starkey — Systems Architect & CTO',
  description:
    'Systems architect and CEO & founder of Starkey Digital. 10+ years building and scaling high-performance systems, from architecture decisions down to the deployment pipeline.',
  keywords: [
    'Jake Starkey',
    'Systems Architect',
    'CTO',
    'Fractional CTO',
    'Starkey Digital',
    'Svelte',
    'SvelteKit',
    'ASP.NET Core',
    'Kubernetes',
    'GitOps',
    'North West UK',
  ],
}

export const viewport: Viewport = {
  themeColor: '#0b0b0c',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-lens="architect" className={`${archivo.variable} ${martian.variable}`}>
      <body>{children}</body>
    </html>
  )
}

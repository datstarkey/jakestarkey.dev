import type { Metadata, Viewport } from 'next'
import { Archivo, Martian_Mono } from 'next/font/google'
import { links, site } from '@/data/profile'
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
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: 'en_GB',
  },
  twitter: { card: 'summary_large_image' },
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

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  image: `${site.url}/jake-starkey.webp`,
  jobTitle: 'Systems Architect',
  worksFor: { '@type': 'Organization', name: 'Starkey Digital', url: links.starkeyDigital },
  address: { '@type': 'PostalAddress', addressRegion: 'North West', addressCountry: 'GB' },
  sameAs: [links.github],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-lens="architect" className={`${archivo.variable} ${martian.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from our own constants
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  )
}

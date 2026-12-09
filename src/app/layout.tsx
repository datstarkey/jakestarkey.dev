import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Spline_Sans_Mono } from 'next/font/google'
import { links, site } from '@/data/profile'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
  variable: '--font-bricolage',
  display: 'swap',
})

const splineMono = Spline_Sans_Mono({
  subsets: ['latin'],
  variable: '--font-spline-mono',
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
  themeColor: '#141312',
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
    <html
      lang="en"
      data-lens="architect"
      className={`${bricolage.variable} ${splineMono.variable}`}
    >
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

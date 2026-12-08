import { ArrowUpRight } from 'lucide-react'
import { links } from '@/data/profile'
import Dial from '../Dial/Dial'

export default function Hero() {
  return (
    <section id="top" className="lg:h-[240svh]">
      <div className="flex min-h-[100svh] flex-col pt-8 pb-16 lg:sticky lg:top-0 lg:h-svh lg:pt-12">
        <header className="flex items-center justify-between gap-6">
          <span className="etched boot">jakestarkey.dev</span>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="etched boot hover:text-ink"
          >
            GitHub
          </a>
        </header>

        <div className="grid flex-1 content-center items-center gap-16 py-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="relative w-fit">
              <h1 className="expanded etch font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-ink text-[clamp(3rem,7.2vw,6rem)]">
                Jake
                <br />
                Starkey
              </h1>
              <span className="etch-track" aria-hidden="true" />
            </div>
            <p
              className="boot mt-8 text-[clamp(1.0625rem,1.4vw,1.25rem)] font-medium text-ink"
              style={{ '--d': '260ms' } as React.CSSProperties}
            >
              Systems architect. CEO &amp; founder of Starkey Digital.
            </p>
            <p
              className="boot mt-3 max-w-[48ch] text-[1.0625rem] leading-[1.7] text-ink-2"
              style={{ '--d': '340ms' } as React.CSSProperties}
            >
              I care about the full picture: the architecture, the business, and the pipeline that
              ships it.
            </p>
            <div
              className="boot mt-10 flex flex-wrap gap-3"
              style={{ '--d': '440ms' } as React.CSSProperties}
            >
              <a
                href={links.starkeyDigital}
                target="_blank"
                rel="noopener noreferrer"
                className="key key-alu"
              >
                Starkey Digital
                <ArrowUpRight size={15} strokeWidth={2.25} aria-hidden="true" />
              </a>
              <a href={links.mailto} className="key">
                Email Jake
                <span className="lamp" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="boot lg:col-span-5" style={{ '--d': '200ms' } as React.CSSProperties}>
            <Dial />
          </div>
        </div>
      </div>
    </section>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { links } from '@/data/profile'
import Halftone from '../Halftone/Halftone'
import InkTabs from '../InkTabs/InkTabs'
import RegMark from '../RegMark/RegMark'

const NAV = [
  { href: '#profile', label: 'About' },
  { href: '#stack', label: 'Stack' },
  { href: '#contact', label: 'Contact' },
]

export default function Cover() {
  return (
    <section id="top" className="relative lg:min-h-svh">
      <RegMark className="top-2 left-2 z-10 sm:top-3 sm:left-3" />
      <RegMark className="top-2 right-2 z-10 sm:top-3 sm:right-3" />
      <RegMark className="bottom-2 left-2 z-10 sm:bottom-3 sm:left-3" />
      <RegMark className="right-2 bottom-2 z-10 sm:right-3 sm:bottom-3" />

      <div className="grid lg:min-h-svh lg:grid-cols-12">
        <div className="relative h-[46svh] max-h-[34rem] max-lg:[mask-image:linear-gradient(to_bottom,transparent,#000_22%)] lg:col-span-5 lg:h-auto lg:max-h-none">
          <Halftone
            src="/jake-starkey.webp"
            label="Portrait of Jake Starkey, printed as a halftone"
          />
        </div>

        <div className="flex flex-col px-5 pt-8 pb-16 sm:px-10 lg:col-span-7 lg:pt-10 lg:pr-14 lg:pb-12 lg:pl-[clamp(2rem,4vw,4rem)]">
          <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 max-lg:-order-1 max-lg:absolute max-lg:inset-x-0 max-lg:top-0 max-lg:px-10 max-lg:pt-8">
            <span className="font-semibold text-[0.9375rem] tracking-[-0.01em]">
              jakestarkey.dev
            </span>
            <nav aria-label="Sections">
              <ul className="flex items-center gap-5 text-[0.9375rem] text-paper-2">
                {NAV.map((n) => (
                  <li key={n.href} className="max-sm:hidden">
                    <a href={n.href} className="hover:text-paper hover:underline">
                      {n.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-paper hover:underline"
                  >
                    GitHub
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>
          </header>

          <div className="flex flex-1 flex-col justify-center pt-2 lg:pt-16">
            <h1
              className="display overprint text-[clamp(3.25rem,6.6vw,6rem)] lg:-ml-[18%]"
              data-text={'Hi, I\u2019m Jake\nStarkey.'}
            >
              Hi, I’m Jake
              <br />
              Starkey.
            </h1>
            <p className="mt-6 max-w-[40ch] text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-snug font-medium">
              Systems architect. CEO &amp; founder of Starkey Digital.
            </p>
            <p className="mt-2 max-w-[46ch] text-[1.0625rem] leading-relaxed text-paper-2">
              I care about the full picture: the architecture, the business, and the pipeline that
              ships it.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={links.starkeyDigital}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-paper"
              >
                Starkey Digital
                <ArrowUpRight size={18} strokeWidth={2.25} aria-hidden="true" />
              </a>
              <a href={links.mailto} className="btn btn-line">
                Email Jake
              </a>
            </div>

            <div className="mt-12 border-rule border-t pt-6 lg:mt-14">
              <InkTabs />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

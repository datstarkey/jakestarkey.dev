import { ArrowUpRight } from 'lucide-react'
import { links } from '@/data/profile'
import RegMark from '../RegMark/RegMark'

const OUTPUTS = [
  { label: 'Email', value: links.email, href: links.mailto, external: false },
  { label: 'Company', value: 'starkeydigital.com', href: links.starkeyDigital, external: true },
  { label: 'Code', value: 'github.com/datstarkey', href: links.github, external: true },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="flood relative text-stock selection:bg-stock selection:text-ink"
    >
      <RegMark className="top-2 left-2 text-stock/70 sm:top-3 sm:left-3" />
      <RegMark className="top-2 right-2 text-stock/70 sm:top-3 sm:right-3" />
      <RegMark className="bottom-2 left-2 text-stock/70 sm:bottom-3 sm:left-3" />
      <RegMark className="right-2 bottom-2 text-stock/70 sm:right-3 sm:bottom-3" />
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 lg:px-14 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="display text-[clamp(3.25rem,8vw,6rem)] lg:col-span-7">Let&apos;s talk.</h2>
          <p className="max-w-[40ch] text-[1.125rem] leading-[1.65] font-medium lg:col-span-5 lg:pb-2">
            For CTO-level conversations, including fractional CTO work, email me directly. For
            company work, head to Starkey Digital.
          </p>
        </div>

        <ul className="mt-14 border-stock/25 border-b lg:mt-20">
          {OUTPUTS.map(({ label, value, href, external }) => (
            <li key={label} className="border-stock/25 border-t">
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-1 py-6 focus-visible:outline-stock sm:grid-cols-[8rem_1fr_auto] lg:py-8"
              >
                <span className="font-medium text-[0.9375rem] opacity-75">{label}</span>
                <span className="headline col-start-1 row-start-2 [overflow-wrap:anywhere] text-[clamp(1.375rem,3vw,2.5rem)] sm:col-start-auto sm:row-start-auto">
                  {value.includes('@') ? (
                    <>
                      {value.split('@')[0]}@
                      <wbr />
                      {value.split('@')[1]}
                    </>
                  ) : (
                    value
                  )}
                </span>
                <ArrowUpRight
                  size={28}
                  strokeWidth={2}
                  className="col-start-2 row-span-2 row-start-1 transition-transform duration-300 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1 sm:col-start-auto sm:row-span-1 sm:row-start-auto"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { links } from '@/data/profile'

const OUTPUTS = [
  { label: 'Email', value: links.email, href: links.mailto, external: false },
  { label: 'Company', value: 'starkeydigital.com', href: links.starkeyDigital, external: true },
  { label: 'Code', value: 'github.com/datstarkey', href: links.github, external: true },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-36">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2 className="expanded font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-ink text-[clamp(3rem,7.2vw,6rem)] lg:col-span-7">
          Let&apos;s talk.
        </h2>
        <p className="max-w-[40ch] text-[1.0625rem] leading-[1.75] text-ink-2 lg:col-span-5 lg:pb-2">
          For CTO-level conversations, including fractional CTO work, email me directly. For company
          work, head to Starkey Digital.
        </p>
      </div>

      <ul className="mt-14 lg:mt-20">
        {OUTPUTS.map(({ label, value, href, external }) => (
          <li key={label}>
            <div className="groove" />
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 py-7 sm:grid-cols-[auto_8rem_1fr_auto] lg:py-9"
            >
              <span
                className="lamp group-hover:bg-lamp group-focus-visible:bg-lamp"
                aria-hidden="true"
              />
              <span className="etched col-start-2 sm:col-start-auto">{label}</span>
              <span className="expanded col-span-2 col-start-2 row-start-2 [overflow-wrap:anywhere] font-semibold text-ink text-[clamp(1.125rem,2.6vw,2rem)] tracking-[-0.01em] sm:col-span-1 sm:col-start-auto sm:row-start-auto">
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
                size={22}
                className="col-start-3 row-start-1 text-label transition-transform duration-300 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink sm:col-start-auto sm:row-start-auto"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
        <li aria-hidden="true">
          <div className="groove" />
        </li>
      </ul>
    </section>
  )
}

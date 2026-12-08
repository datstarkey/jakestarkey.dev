import { ArrowUpRight } from 'lucide-react'
import { links } from '@/data/profile'

const OUTPUTS = [
  { label: 'Email', value: links.email, href: links.mailto, external: false },
  { label: 'Company', value: 'starkeydigital.com', href: links.starkeyDigital, external: true },
  { label: 'Code', value: 'github.com/datstarkey', href: links.github, external: true },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="grid items-center gap-14 py-24 lg:grid-cols-12 lg:gap-10 lg:py-36"
    >
      <div className="lg:col-span-6">
        <h2 className="expanded font-extrabold uppercase leading-[0.92] tracking-[-0.02em] text-ink text-[clamp(2.75rem,6vw,5rem)]">
          Let&apos;s talk.
        </h2>
        <p className="mt-8 max-w-[46ch] text-[1.0625rem] leading-[1.75] text-ink-2">
          For CTO-level conversations, including fractional CTO work, email me directly. For company
          work, head to Starkey Digital.
        </p>
      </div>

      <ul className="recess grid overflow-hidden rounded-xl lg:col-span-6">
        {OUTPUTS.map(({ label, value, href, external }, i) => (
          <li
            key={label}
            className={
              i ? 'border-black border-t shadow-[inset_0_1px_0_rgb(255_255_255/0.035)]' : ''
            }
          >
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-6 transition-colors duration-200 hover:bg-white/[0.02] sm:px-8"
            >
              <span
                className="lamp group-hover:bg-lamp group-focus-visible:bg-lamp"
                aria-hidden="true"
              />
              <span className="grid gap-1.5 sm:grid-cols-[6rem_1fr] sm:items-center sm:gap-4">
                <span className="etched">{label}</span>
                <span className="break-all font-mono text-[0.875rem] text-ink transition-colors group-hover:text-white">
                  {value}
                </span>
              </span>
              <ArrowUpRight
                size={16}
                className="text-label transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

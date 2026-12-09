import { channelLenses, preferred } from '@/data/profile'
import { skills } from '@/data/skills'

export default function Systems() {
  return (
    <section id="stack" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 lg:px-14 lg:py-32">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2 className="headline max-w-[14ch] text-balance text-[clamp(2.25rem,4.4vw,4rem)] lg:col-span-7">
          The stack, end to end.
        </h2>
        <div className="grid gap-3 text-[1rem] leading-relaxed text-paper-2 lg:col-span-5">
          <p>Pick a lens at the top and its ink prints the columns it draws on.</p>
          <p className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-ink" aria-hidden="true" />
            What I reach for first
          </p>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 xl:grid-cols-6">
        {skills.map((category) => (
          <div key={category.id} data-lenses={channelLenses[category.id]}>
            <span aria-hidden="true" className="lens-rule block h-1 rounded-full" />
            <h3 className="lens-text mt-4 font-semibold text-[1.0625rem] leading-snug">
              {category.title}
            </h3>
            <ul className="mt-4 grid gap-2">
              {category.items.map((item) => {
                const first = preferred.has(item)
                return (
                  <li
                    key={item}
                    className={`flex items-center gap-2.5 text-[0.9375rem] leading-snug ${first ? 'lens-first font-medium' : 'lens-item'}`}
                  >
                    {first && (
                      <span className="lens-dot size-2 shrink-0 rounded-full" aria-hidden="true" />
                    )}
                    {item}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

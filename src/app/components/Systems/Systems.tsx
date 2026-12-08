import { channelLenses, preferred } from '@/data/profile'
import { skills } from '@/data/skills'

export default function Systems() {
  return (
    <section id="systems" className="py-24 lg:py-32">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2 className="expanded text-balance font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-ink text-[clamp(2.25rem,5vw,4.25rem)] lg:col-span-7">
          The stack,
          <br />
          end to end.
        </h2>
        <div className="grid gap-3 text-[0.9375rem] leading-relaxed text-ink-2 lg:col-span-5">
          <p>Turn the dial to light the channels each lens draws on.</p>
          <p className="flex items-center gap-2.5">
            <span className="size-1.5 rounded-full bg-alu" aria-hidden="true" />
            What I reach for first
          </p>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {skills.map((category) => (
          <div
            key={category.id}
            data-lenses={channelLenses[category.id]}
            className="border-black border-l pb-8 shadow-[inset_1px_0_0_rgb(255_255_255/0.035)] [&:nth-child(2n+1)]:border-l-0 [&:nth-child(2n+1)]:shadow-none md:[&:nth-child(2n+1)]:border-l md:[&:nth-child(2n+1)]:shadow-[inset_1px_0_0_rgb(255_255_255/0.035)] md:[&:nth-child(3n+1)]:border-l-0 md:[&:nth-child(3n+1)]:shadow-none xl:[&:nth-child(3n+1)]:border-l xl:[&:nth-child(3n+1)]:shadow-[inset_1px_0_0_rgb(255_255_255/0.035)] xl:first:border-l-0 xl:first:shadow-none"
          >
            <div className="plate mx-2 flex min-h-16 items-center gap-3 rounded-md px-3.5 py-3">
              <span className="lamp shrink-0" aria-hidden="true" />
              <h3 className="etched lens-mark leading-snug">{category.title}</h3>
            </div>
            <ul className="mt-5 grid gap-2.5 px-5">
              {category.items.map((item) => {
                const lit = preferred.has(item)
                return (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[0.9375rem] leading-snug"
                  >
                    <span
                      className={`size-1.5 shrink-0 rounded-full ${lit ? 'bg-alu' : 'bg-edge'}`}
                      aria-hidden="true"
                    />
                    <span className={lit ? 'text-ink' : 'text-label'}>{item}</span>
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

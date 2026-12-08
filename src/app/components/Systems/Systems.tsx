import { preferred } from '@/data/profile'
import { skills } from '@/data/skills'

export default function Systems() {
  return (
    <section id="systems" className="py-24 lg:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="expanded max-w-[18ch] text-balance font-bold leading-[1.05] tracking-[-0.02em] text-ink text-[clamp(2rem,4vw,3.25rem)]">
          The stack, end to end.
        </h2>
        <p className="flex items-center gap-2.5 text-sm text-ink-2">
          <span className="size-1.5 rounded-full bg-alu" aria-hidden="true" />
          Reach for first
        </p>
      </div>

      <div className="recess mt-12 grid grid-cols-2 overflow-hidden rounded-xl md:grid-cols-3 xl:grid-cols-6">
        {skills.map((category) => (
          <div
            key={category.id}
            className="border-black border-t border-l px-5 pt-6 pb-7 shadow-[inset_1px_1px_0_rgb(255_255_255/0.035)]"
          >
            <h3 className="etched mb-5 min-h-9 leading-relaxed">{category.title}</h3>
            <ul className="grid gap-2">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[0.9375rem] leading-snug text-ink-2"
                >
                  <span
                    className={`size-1.5 shrink-0 rounded-full ${preferred.has(item) ? 'bg-alu' : 'bg-groove'}`}
                    aria-hidden="true"
                  />
                  <span className={preferred.has(item) ? 'text-ink' : undefined}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

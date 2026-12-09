'use client'

import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import { lenses } from '@/data/profile'

const INKS: Record<string, string> = {
  architect: 'bg-aqua',
  cto: 'bg-sunflower',
  operator: 'bg-coral',
}

export default function InkTabs() {
  const [index, setIndex] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    document.documentElement.dataset.lens = lenses[index].id
  }, [index])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = lenses.length - 1
    const moves: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    if (!(e.key in moves)) return
    e.preventDefault()
    setIndex(moves[e.key])
    tabs.current[moves[e.key]]?.focus()
  }

  const lens = lenses[index]

  return (
    <div>
      <div
        role="tablist"
        aria-label="Read Jake as"
        className="grid w-full max-w-[30rem] grid-cols-3 border-[1.5px] border-rule"
        onKeyDown={onKeyDown}
      >
        {lenses.map((l, i) => {
          const on = i === index
          return (
            <button
              key={l.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`ink-${l.id}`}
              aria-selected={on}
              aria-controls="ink-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`group relative flex min-h-12 items-center gap-2 border-rule px-3 font-semibold text-[0.9375rem] transition-colors duration-150 not-first:border-l-[1.5px] sm:gap-2.5 sm:px-4 ${
                on ? 'flood text-stock' : 'text-paper-2 hover:text-paper'
              }`}
            >
              <span
                aria-hidden="true"
                className={`grid size-3.5 shrink-0 place-items-center border-[1.5px] ${on ? 'border-stock bg-stock' : 'border-paper-3'}`}
              >
                {!on && (
                  <span
                    className={`size-full scale-0 transition-transform duration-200 ease-out-expo group-hover:scale-100 group-focus-visible:scale-100 ${INKS[l.id]}`}
                  />
                )}
              </span>
              {l.label}
            </button>
          )
        })}
      </div>

      <div
        id="ink-panel"
        role="tabpanel"
        aria-labelledby={`ink-${lens.id}`}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: APG tabs pattern focuses a panel that holds no focusable content
        tabIndex={0}
        className="mt-6 min-h-[11.5rem]"
      >
        <div key={lens.id} className="print-in">
          <p className="headline text-[clamp(1.5rem,2.3vw,2rem)] text-ink">{lens.headline}</p>
          <ul className="mt-4 grid gap-2 text-[1.0625rem] leading-relaxed text-paper-2">
            {lens.lines.map((line) => (
              <li key={line} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-ink"
                />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

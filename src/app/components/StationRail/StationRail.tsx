'use client'

import { useEffect, useState } from 'react'
import { stations } from '@/data/profile'

export default function StationRail() {
  const [active, setActive] = useState(stations[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const s of stations) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Sections" className="sticky top-10 hidden lg:block">
      <ul className="grid gap-5">
        {stations.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'location' : undefined}
              className={`etched flex items-center gap-3 transition-colors duration-200 hover:text-ink ${active === s.id ? 'text-ink!' : ''}`}
            >
              <span className="lamp" data-on={active === s.id} aria-hidden="true" />
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

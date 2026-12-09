import { spec } from '@/data/profile'

export default function Profile() {
  return (
    <section
      id="profile"
      className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 lg:px-14 lg:pt-36 lg:pb-16"
    >
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h2 className="headline max-w-[16ch] text-balance text-[clamp(2.25rem,4.4vw,4rem)]">
            The right tool, not the fashionable one.
          </h2>
          <div className="mt-10 grid max-w-[62ch] gap-5 text-[1.125rem] leading-[1.7] text-paper-2">
            <p>
              Systems architect with 10+ years of experience building and scaling high-performance
              systems, based in the North West, UK, and CEO &amp; founder of{' '}
              <span className="font-medium text-paper">Starkey Digital</span>.
            </p>
            <p>
              My preferred stack is{' '}
              <span className="font-medium text-paper">Svelte and SvelteKit</span> on the frontend
              and <span className="font-medium text-paper">ASP.NET Core</span> on the backend. I
              know Next.js, React and the wider Node.js ecosystem well too, and choose whatever the
              job actually needs.
            </p>
            <p>
              On the infrastructure side: Kubernetes, GitOps, Terraform and cloud-native tooling
              across AWS and Azure, tied together by CI/CD pipelines that make shipping boring in
              the best possible way.
            </p>
          </div>
        </div>

        <aside aria-labelledby="colophon" className="lg:col-span-4 lg:col-start-9 lg:pt-3">
          <h3 id="colophon" className="font-semibold text-[1.0625rem]">
            Colophon
          </h3>
          <dl className="mt-4 border-rule border-b">
            {spec.map(({ label, value, lenses }) => (
              <div
                key={label}
                data-lenses={lenses || undefined}
                className="relative grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-3"
              >
                <span
                  aria-hidden="true"
                  className="lens-rule absolute inset-x-0 top-0 h-px bg-rule"
                />
                <dt className="text-[0.9375rem] text-paper-3">{label}</dt>
                <dd className="font-mono text-[0.875rem] leading-snug text-paper">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}

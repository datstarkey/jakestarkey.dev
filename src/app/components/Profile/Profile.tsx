import { spec } from '@/data/profile'
import Fastener from '../Fastener/Fastener'

export default function Profile() {
  return (
    <section id="profile" className="grid gap-14 py-24 lg:grid-cols-12 lg:gap-10 lg:py-32">
      <div className="lg:col-span-7">
        <h2 className="expanded max-w-[16ch] text-balance font-bold leading-[1.05] tracking-[-0.02em] text-ink text-[clamp(2rem,4vw,3.25rem)]">
          Architecture down to the pipeline.
        </h2>
        <div className="mt-8 grid max-w-[62ch] gap-5 text-[1.0625rem] leading-[1.75] text-ink-2">
          <p>
            Systems architect with 10+ years of experience building and scaling high-performance
            systems, based in the North West, UK. CEO &amp; founder of{' '}
            <span className="font-medium text-ink">Starkey Digital</span>. I care about the full
            picture, from architecture decisions down to the deployment pipeline.
          </p>
          <p>
            My preferred stack is <span className="font-medium text-ink">Svelte and SvelteKit</span>{' '}
            on the frontend and <span className="font-medium text-ink">ASP.NET Core</span> on the
            backend: lean, fast and production-ready. I know Next.js, React and the wider Node.js
            ecosystem well too, and pick the right tool for the job rather than the fashionable one.
          </p>
          <p>
            On the infrastructure side: Kubernetes, GitOps, Terraform and cloud-native tooling
            across AWS and Azure, tied together by CI/CD pipelines that make shipping boring in the
            best possible way.
          </p>
        </div>
      </div>

      <div className="lg:col-span-5 lg:pt-3">
        <div className="plate relative rounded-xl px-7 pt-7 pb-6">
          <Fastener className="top-3 left-3" />
          <Fastener className="top-3 right-3" />
          <Fastener className="bottom-3 left-3" />
          <Fastener className="bottom-3 right-3" />
          <p className="etched px-3 pb-4 text-center">Specification</p>
          <dl className="px-3">
            {spec.map(({ label, value }) => (
              <div
                key={label}
                className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-t border-black py-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
              >
                <dt className="etched">{label}</dt>
                <dd className="font-mono text-[0.8125rem] leading-snug text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

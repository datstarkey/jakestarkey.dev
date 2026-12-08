import Image from 'next/image'
import { spec } from '@/data/profile'
import Fastener from '../Fastener/Fastener'

export default function Profile() {
  return (
    <section id="profile" className="py-24 lg:py-32">
      <h2 className="expanded max-w-[18ch] text-balance font-bold leading-[1.05] tracking-[-0.02em] text-ink text-[clamp(2rem,3.6vw,3.25rem)]">
        The right tool, not the fashionable one.
      </h2>

      <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
        <div className="order-2 lg:order-1 lg:col-span-6 xl:col-span-5">
          <div className="plate relative rounded-xl px-5 pt-7 pb-6 sm:px-8">
            <Fastener className="top-3 left-3" />
            <Fastener className="top-3 right-3" />
            <Fastener className="bottom-3 left-3" />
            <Fastener className="bottom-3 right-3" />
            <p className="etched pb-4 text-center">Specification</p>
            <dl>
              {spec.map(({ label, value, lenses }) => (
                <div
                  key={label}
                  data-lenses={lenses || undefined}
                  className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-black border-t py-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
                >
                  <dt className="etched lens-mark">{label}</dt>
                  <dd className="font-mono text-[0.8125rem] leading-snug text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="order-1 grid max-w-[62ch] content-start gap-5 text-[1.0625rem] leading-[1.75] text-ink-2 lg:order-2 lg:col-span-6 lg:col-start-7 xl:col-start-7">
          <div className="recess mb-5 w-full max-w-[16rem] rounded-xl p-1.5">
            <Image
              src="/jake-starkey.webp"
              alt="Jake Starkey"
              width={800}
              height={1000}
              sizes="16rem"
              unoptimized
              className="block h-auto w-full rounded-lg"
            />
          </div>
          <p>
            Systems architect with 10+ years of experience building and scaling high-performance
            systems, based in the North West, UK, and CEO &amp; founder of{' '}
            <span className="font-medium text-ink">Starkey Digital</span>.
          </p>
          <p>
            My preferred stack is <span className="font-medium text-ink">Svelte and SvelteKit</span>{' '}
            on the frontend and <span className="font-medium text-ink">ASP.NET Core</span> on the
            backend. I know Next.js, React and the wider Node.js ecosystem well too, and choose
            whatever the job actually needs.
          </p>
          <p>
            On the infrastructure side: Kubernetes, GitOps, Terraform and cloud-native tooling
            across AWS and Azure, tied together by CI/CD pipelines that make shipping boring in the
            best possible way.
          </p>
        </div>
      </div>
    </section>
  )
}

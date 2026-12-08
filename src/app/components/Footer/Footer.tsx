import Fastener from '../Fastener/Fastener'

export default function Footer() {
  return (
    <footer className="relative">
      <div className="groove" />
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 sm:px-10 lg:px-14">
        <span className="etched">© {new Date().getFullYear()} Jake Starkey</span>
        <span className="etched">North West, UK</span>
        <span className="etched">Next.js · Cloudflare</span>
      </div>
      <Fastener className="bottom-3 left-3 hidden sm:block" />
      <Fastener className="bottom-3 right-3 hidden sm:block" />
    </footer>
  )
}

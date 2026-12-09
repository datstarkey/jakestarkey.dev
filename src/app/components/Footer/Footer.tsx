export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-8 text-[0.875rem] text-paper-3 sm:px-10 lg:px-14">
      <span>© {new Date().getFullYear()} Jake Starkey</span>
      <span>Printed in the North West, UK</span>
      <span>Next.js · Cloudflare</span>
    </footer>
  )
}

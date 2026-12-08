export default function Fastener({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`absolute size-3.5 ${className}`} aria-hidden="true">
      <circle cx="10" cy="10" r="9.5" fill="#050506" />
      <circle cx="10" cy="10" r="8" fill="#1c1c1f" />
      <circle cx="9" cy="8.5" r="5.5" fill="#2a2a2e" opacity="0.6" />
      <path d="M10 5.6 13.8 7.8v4.4L10 14.4 6.2 12.2V7.8Z" fill="#070708" />
    </svg>
  )
}

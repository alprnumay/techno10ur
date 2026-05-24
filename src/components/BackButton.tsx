import { ArrowLeft, House } from 'lucide-react'
import { Link } from 'react-router-dom'

const backButtonClass =
  'tap inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.055] px-3 pr-3.5 text-xs font-black text-slate-200 shadow-[0_10px_24px_rgba(2,6,23,0.18)] hover:border-cyan-300/25 hover:bg-white/[0.09]'

export function BackButton({
  label,
  to,
  onClick,
  className = '',
}: {
  label: string
  to?: string
  onClick?: () => void
  className?: string
}) {
  const content = (
    <>
      <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
      <span>{label}</span>
    </>
  )

  if (to) {
    return (
      <Link to={to} className={`${backButtonClass} ${className}`}>
        {content}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={`${backButtonClass} ${className}`}>
      {content}
    </button>
  )
}

export function ReturnToAppButton({ label, className = '' }: { label: string; className?: string }) {
  return (
    <Link
      to="/"
      className={`tap inline-flex min-h-10 items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-300/10 px-3.5 text-xs font-black text-cyan-100 shadow-[0_10px_28px_rgba(8,145,178,0.12)] hover:border-cyan-200/35 hover:bg-cyan-300/15 ${className}`}
    >
      <House size={15} strokeWidth={2.1} aria-hidden="true" />
      <span>{label}</span>
    </Link>
  )
}

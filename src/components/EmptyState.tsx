export function EmptyState({
  title,
  text,
  actionLabel,
  onAction,
}: {
  title: string
  text?: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <div className="rounded-[1.15rem] border border-white/10 bg-white/[0.055] p-4 text-center shadow-[0_12px_28px_rgba(0,0,0,0.2)]">
      <div className="mx-auto mb-2.5 grid h-10 w-10 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M10.5 18a7.5 7.5 0 1 1 5.31-2.2L21 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <p className="text-sm font-black text-white">{title}</p>
      {text ? <p className="mx-auto mt-1.5 max-w-xs text-sm leading-5 text-slate-400">{text}</p> : null}
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="tap mt-3 min-h-10 rounded-full bg-cyan-300 px-5 text-sm font-black text-slate-950 hover:bg-cyan-200"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  )
}

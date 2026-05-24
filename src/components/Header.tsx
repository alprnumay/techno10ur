import { Link } from 'react-router-dom'
import { LanguageSwitcher } from './LanguageSwitcher'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06101f]/88 backdrop-blur-2xl">
      <div className="phone-container flex items-center justify-between gap-2 py-2.5">
        <Link to="/" className="min-w-0">
          <p className="truncate text-base font-black leading-none tracking-[0.12em] text-white sm:text-lg">
            TECHNO10UR
          </p>
          <p className="mt-1 hidden text-[0.62rem] uppercase tracking-[0.22em] text-cyan-300 min-[360px]:block">
            Mobile • Gifts • Accessories
          </p>
        </Link>

        <LanguageSwitcher />
      </div>
    </header>
  )
}

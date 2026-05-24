import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { BackButton, ReturnToAppButton } from './BackButton'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

export function AdminLayout() {
  const { signOut } = useAuth()
  const { t } = useLanguage()
  const location = useLocation()
  const navigate = useNavigate()
  const showBack = location.pathname !== '/admin/dashboard'

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `tap min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-black transition ${
      isActive
        ? 'border-cyan-300 bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/15'
        : 'border-white/10 bg-white/[0.06] text-slate-200'
    }`

  return (
    <main className="app-container py-6 pb-24 sm:py-8">
      <div className="mb-6 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-4 shadow-[0_18px_50px_rgba(2,6,23,0.25)] sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {showBack ? (
            <BackButton label={t.product.back} onClick={() => navigate(-1)} className="mb-3" />
          ) : null}
          <Link to="/" className="text-sm text-cyan-200">
            TECHNO10UR
          </Link>
          <h1 className="mt-1 text-3xl font-black text-white">{t.sections.admin}</h1>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <ReturnToAppButton label={t.admin.returnToApp} />
          <button
            type="button"
            onClick={() => void signOut()}
            className="tap min-h-10 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-xs font-black text-white hover:bg-white/[0.08]"
          >
            {t.admin.signOut}
          </button>
        </div>
        </div>
      </div>
      <nav className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        <NavLink to="/admin/dashboard" className={linkClass}>
          {t.admin.dashboard}
        </NavLink>
        <NavLink to="/admin/products" className={linkClass}>
          {t.admin.products}
        </NavLink>
        <NavLink to="/admin/products/new" className={linkClass}>
          {t.admin.addProduct}
        </NavLink>
      </nav>
      <Outlet />
    </main>
  )
}

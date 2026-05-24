import { useEffect, useState, type ReactNode } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AdminLayout } from './components/AdminLayout'
import { CartDrawer } from './components/CartDrawer'
import { Header } from './components/Header'
import { LoadingSpinner } from './components/LoadingSpinner'
import { useAuth } from './context/AuthContext'
import { useCart } from './context/CartContext'
import { useLanguage } from './context/LanguageContext'
import { formatPrice, getPrice } from './lib/formatPrice'
import { openWhatsAppContact } from './lib/whatsapp'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import { AdminLoginPage } from './pages/AdminLoginPage'
import { AdminProductFormPage } from './pages/AdminProductFormPage'
import { AdminProductsPage } from './pages/AdminProductsPage'
import { HomePage } from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import { trackVisit } from './services/statsService'

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, isAdmin, loading, signOut } = useAuth()

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center px-4 text-center text-slate-200">
        <div>
          <LoadingSpinner label="Giriş kontrol ediliyor..." />
        </div>
      </div>
    )
  }
  if (user && !isAdmin) {
    return (
      <main className="mx-auto grid min-h-screen max-w-md place-items-center px-4 text-center">
        <div className="rounded-3xl border border-white/10 bg-white/[0.055] p-6">
          <p className="text-2xl font-black text-white">Erişim reddedildi</p>
          <p className="mt-2 text-sm text-slate-400">Bu hesap yönetici paneline erişemez.</p>
          <button
            type="button"
            onClick={() => void signOut()}
            className="tap mt-5 min-h-11 rounded-full bg-cyan-300 px-5 text-sm font-black text-slate-950"
          >
            Çıkış yap
          </button>
        </div>
      </main>
    )
  }
  if (!isAdmin) return <Navigate to="/admin/login" replace />

  return children
}

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="mt-6 border-t border-white/10 bg-slate-950/60 pb-20">
      <div className="phone-container flex items-center justify-between gap-3 py-4">
        <div>
          <p className="text-sm font-black tracking-[0.16em] text-white">TECHNO10UR</p>
          <p className="mt-1 text-xs text-slate-400">Manavgat / Antalya</p>
        </div>
        <button
          type="button"
          onClick={openWhatsAppContact}
          className="tap min-h-10 rounded-full bg-emerald-400 px-4 text-sm font-black text-slate-950"
        >
          WhatsApp
        </button>
      </div>
      <div className="phone-container flex items-center justify-between gap-3 pb-3">
        <p className="min-w-0 text-xs leading-5 text-slate-500">{t.footer}</p>
        <Link
          to="/admin"
          className="tap shrink-0 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[0.68rem] font-bold text-slate-500 hover:border-cyan-300/20 hover:text-slate-300"
        >
          {t.admin.entry}
        </Link>
      </div>
    </footer>
  )
}

function FloatingCartButton({ onClick }: { onClick: () => void }) {
  const { items, itemCount } = useCart()
  const { language, t } = useLanguage()
  const location = useLocation()
  const total = items.reduce((sum, item) => sum + getPrice(item.product, language) * item.quantity, 0)

  if (location.pathname.startsWith('/admin')) return null

  if (itemCount > 0) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="tap fixed bottom-[calc(0.85rem+env(safe-area-inset-bottom))] left-1/2 z-40 flex min-h-14 w-[calc(min(100vw,430px)-2rem)] -translate-x-1/2 items-center justify-between rounded-2xl border border-cyan-200/50 bg-cyan-300 px-4 font-black text-slate-950 shadow-2xl shadow-cyan-500/25"
      >
        <span>{itemCount} {t.cart.item} • {formatPrice(total, language)}</span>
        <span>{t.cart.view}</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="tap fixed bottom-[calc(0.85rem+env(safe-area-inset-bottom))] right-[calc((100vw-min(100vw,430px))/2+1rem)] z-40 grid h-14 w-14 place-items-center rounded-full border border-cyan-200/70 bg-cyan-300 font-black text-slate-950 shadow-2xl shadow-cyan-500/25"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 7.5h14l-1.4 7.1a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.6L5.9 4.8H3.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9.5 20h.01M17 20h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </button>
  )
}

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const { language } = useLanguage()
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  useEffect(() => {
    void trackVisit(language)
  }, [language])

  useEffect(() => {
    if (!cartOpen) return undefined

    const handlePopState = () => setCartOpen(false)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [cartOpen])

  const openCart = () => {
    if (!cartOpen) {
      window.history.pushState({ techno10urCart: true }, '')
      setCartOpen(true)
    }
  }

  const closeCart = () => {
    if (window.history.state?.techno10urCart) {
      window.history.back()
      return
    }
    setCartOpen(false)
  }

  return (
    <div className={isAdminRoute ? 'min-h-screen' : 'min-h-screen bg-slate-950 sm:bg-[#050914]'}>
      <div className={isAdminRoute ? 'min-h-screen' : 'phone-shell relative'}>
        {!isAdminRoute ? <Header /> : null}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="products/new" element={<AdminProductFormPage />} />
            <Route path="products/:id/edit" element={<AdminProductFormPage />} />
          </Route>
        </Routes>
        {!isAdminRoute ? <Footer /> : null}
        {!isAdminRoute ? <FloatingCartButton onClick={openCart} /> : null}
        {!isAdminRoute ? <CartDrawer open={cartOpen} onClose={closeCart} /> : null}
      </div>
    </div>
  )
}

export default App

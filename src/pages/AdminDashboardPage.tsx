import { useEffect, useState } from 'react'
import { deleteDemoProducts, seedDemoProducts } from '../services/seedService'
import { getDashboardStats, type DashboardStats } from '../services/statsService'

export function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const loadStats = async () => {
    try {
      setStats(await getDashboardStats())
    } catch (error) {
      console.warn('Admin dashboard data skipped:', error)
    }
  }

  useEffect(() => {
    void getDashboardStats().then(setStats).catch((error) => {
      console.warn('Admin dashboard data skipped:', error)
    })
  }, [])

  const handleSeed = async () => {
    setBusy(true)
    setMessage('')
    try {
      const result = await seedDemoProducts()
      setMessage(result.alreadyExists ? 'Demo ürünler zaten eklenmiş.' : `${result.added} demo ürün eklendi.`)
      await loadStats()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Demo ürünler eklenemedi.')
    } finally {
      setBusy(false)
    }
  }

  const handleDeleteDemo = async () => {
    setBusy(true)
    setMessage('')
    try {
      const count = await deleteDemoProducts()
      setMessage(count > 0 ? `${count} demo ürün silindi.` : 'Silinecek demo ürün bulunamadı.')
      await loadStats()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Demo ürünler silinemedi.')
    } finally {
      setBusy(false)
    }
  }

  const cards = [
    ['Toplam ürün', stats?.totalProducts ?? 0],
    ['Halka açık', stats?.activeProducts ?? 0],
    ['Stokta yok', stats?.outOfStockProducts ?? 0],
    ['Ziyaret', stats?.totalVisits ?? 0],
    ['WhatsApp', stats?.whatsappClicks ?? 0],
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-[1.25rem] border border-white/10 bg-white/[0.055] p-4 shadow-[0_14px_40px_rgba(2,6,23,0.22)]">
            <p className="text-xs font-bold text-slate-400">{label}</p>
            <p className="mt-2 text-2xl font-black text-white sm:text-3xl">{value}</p>
          </div>
        ))}
      </div>
      {stats?.hasWarning ? (
        <p className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-3 text-sm text-amber-100">
          İstatistik verileri şu anda okunamadı. Değerler 0 gösteriliyor.
        </p>
      ) : null}
      <section className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-5">
        <h2 className="text-xl font-black text-white">Demo ürünler</h2>
        <p className="mt-1 text-sm text-slate-400">
          Test için Firestore’a demo ürün ekleyebilir veya sadece demo ürünleri silebilirsiniz.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleSeed()}
            className="tap min-h-12 rounded-2xl bg-cyan-300 px-4 font-black text-slate-950 disabled:opacity-60"
          >
            10 Demo Ürün Ekle
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleDeleteDemo()}
            className="tap min-h-12 rounded-2xl border border-rose-300/30 bg-rose-400/10 px-4 font-black text-rose-100 disabled:opacity-60"
          >
            Demo Ürünleri Sil
          </button>
        </div>
        {message ? <p className="mt-3 rounded-2xl bg-slate-950/60 p-3 text-sm text-slate-200">{message}</p> : null}
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-5">
          <h2 className="mb-4 text-xl font-black text-white">Language distribution</h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-slate-950/60 p-4 text-center">
              <p className="text-slate-400">TR</p>
              <p className="text-2xl font-black text-white">{stats?.language_tr ?? 0}</p>
            </div>
            <div className="rounded-2xl bg-slate-950/60 p-4 text-center">
              <p className="text-slate-400">EN</p>
              <p className="text-2xl font-black text-white">{stats?.language_en ?? 0}</p>
            </div>
            <div className="rounded-2xl bg-slate-950/60 p-4 text-center">
              <p className="text-slate-400">DE</p>
              <p className="text-2xl font-black text-white">{stats?.language_de ?? 0}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

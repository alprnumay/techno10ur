import { useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { BackButton, ReturnToAppButton } from '../components/BackButton'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

export function AdminLoginPage() {
  const { signIn, isAdmin } = useAuth()
  const { t } = useLanguage()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (isAdmin) return <Navigate to="/admin/dashboard" replace state={{ from: location }} />

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
    } catch (signInError) {
      setError(signInError instanceof Error ? signInError.message : 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4">
      <form onSubmit={(event) => void handleSubmit(event)} className="glass w-full space-y-5 rounded-3xl p-6">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <ReturnToAppButton label={t.admin.returnToApp} />
            <BackButton to="/" label={t.product.back} />
          </div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">TECHNO10UR</p>
          <h1 className="mt-2 text-3xl font-black text-white">{t.admin.login}</h1>
        </div>
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t.admin.email}
          className="field"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder={t.admin.password}
          className="field"
        />
        {error ? <p className="text-sm font-semibold text-rose-300">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="tap w-full rounded-2xl bg-cyan-300 px-5 py-3 font-black text-slate-950 disabled:opacity-60"
        >
          {loading ? '...' : t.admin.signIn}
        </button>
      </form>
    </main>
  )
}

/* eslint-disable react-refresh/only-export-components */
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth'
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { adminEmail, auth } from '../lib/firebase'

type AuthContextValue = {
  user: User | null
  isAdmin: boolean
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(Boolean(auth))

  useEffect(() => {
    if (!auth) {
      return undefined
    }

    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setLoading(false)
    })
  }, [])

  const signIn = async (email: string, password: string) => {
    if (!auth) throw new Error('Firebase is not configured.')
    const credential = await signInWithEmailAndPassword(auth, email, password)
    if (adminEmail && credential.user.email !== adminEmail) {
      await firebaseSignOut(auth)
      throw new Error('This account is not allowed to access admin.')
    }
  }

  const signOut = async () => {
    if (auth) await firebaseSignOut(auth)
  }

  const value = useMemo(
    () => ({
      user,
      isAdmin: Boolean(user && (!adminEmail || user.email === adminEmail)),
      loading,
      signIn,
      signOut,
    }),
    [loading, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}

import {
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import type { Language } from '../types/product'

const todayKey = () => new Date().toISOString().slice(0, 10)

export type DashboardStats = {
  totalProducts: number
  activeProducts: number
  outOfStockProducts: number
  totalVisits: number
  todayVisits: number
  whatsappClicks: number
  language_tr: number
  language_en: number
  language_de: number
  hasWarning: boolean
}

const emptyStats: DashboardStats = {
  totalProducts: 0,
  activeProducts: 0,
  outOfStockProducts: 0,
  totalVisits: 0,
  todayVisits: 0,
  whatsappClicks: 0,
  language_tr: 0,
  language_en: 0,
  language_de: 0,
  hasWarning: false,
}

const mergeStats = async (documentId: string, values: Record<string, unknown>) => {
  if (!db) return
  try {
    await setDoc(doc(db, 'stats', documentId), { ...values, updatedAt: serverTimestamp() }, { merge: true })
  } catch (error) {
    console.warn('Stats tracking skipped:', error)
  }
}

export const trackVisit = async (language: Language) => {
  await Promise.all([
    mergeStats('global', {
      totalVisits: increment(1),
      [`language_${language}`]: increment(1),
    }),
    mergeStats(`daily_${todayKey()}`, { visits: increment(1) }),
  ])
}

export const trackWhatsAppClick = async (language: Language) => {
  await mergeStats('global', {
    whatsappClicks: increment(1),
    [`whatsapp_${language}`]: increment(1),
  })
}

export const trackProductView = async (productId: string) => {
  if (!productId || productId.startsWith('sample-')) return
  await mergeStats('global', {
    productViews: increment(1),
    [`productViews_${productId}`]: increment(1),
  })
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  if (!db) return emptyStats

  try {
    const [globalDoc, dailyDoc, productSnapshot] = await Promise.all([
      getDoc(doc(db, 'stats', 'global')),
      getDoc(doc(db, 'stats', `daily_${todayKey()}`)),
      getDocs(collection(db, 'products')),
    ])

    const global = globalDoc.data() || {}
    const daily = dailyDoc.data() || {}
    const products = productSnapshot.docs.map((productDoc) => productDoc.data())

    return {
      totalProducts: products.length,
      activeProducts: products.filter((product) => product.active === true).length,
      outOfStockProducts: products.filter((product) => product.inStock === false).length,
      totalVisits: Number(global.totalVisits || 0),
      todayVisits: Number(daily.visits || 0),
      whatsappClicks: Number(global.whatsappClicks || 0),
      language_tr: Number(global.language_tr || 0),
      language_en: Number(global.language_en || 0),
      language_de: Number(global.language_de || 0),
      hasWarning: false,
    }
  } catch (error) {
    console.warn('Stats dashboard data skipped:', error)
    return {
      ...emptyStats,
      hasWarning: true,
    }
  }
}

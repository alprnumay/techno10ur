import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import { trackProductView } from './statsService'
import type { Product, ProductFormInput } from '../types/product'

const productsCollection = 'products'

const mapProduct = (id: string, data: Record<string, unknown>): Product => ({
  id,
  category: data.category as Product['category'],
  imageUrl: String(data.imageUrl || ''),
  imagePublicId: String(data.imagePublicId || ''),
  name_tr: String(data.name_tr || ''),
  name_en: String(data.name_en || ''),
  name_de: String(data.name_de || ''),
  description_tr: String(data.description_tr || ''),
  description_en: String(data.description_en || ''),
  description_de: String(data.description_de || ''),
  price_try: Number(data.price_try || 0),
  price_eur: Number(data.price_eur || 0),
  active: Boolean(data.active),
  inStock: Boolean(data.inStock),
  createdAt: (data.createdAt as Product['createdAt']) || null,
  updatedAt: (data.updatedAt as Product['updatedAt']) || null,
  viewCount: Number(data.viewCount || 0),
  isDemo: Boolean(data.isDemo),
})

export const getPublicProducts = async () => {
  if (!db) return []

  try {
    const snapshot = await getDocs(
      query(collection(db, productsCollection), where('active', '==', true)),
    )
    return snapshot.docs.map((productDoc) => mapProduct(productDoc.id, productDoc.data()))
  } catch (error) {
    console.warn('Product loading skipped:', error)
    return []
  }
}

export const getAdminProducts = async () => {
  if (!db) return []

  try {
    const snapshot = await getDocs(query(collection(db, productsCollection), orderBy('createdAt', 'desc')))
    return snapshot.docs.map((productDoc) => mapProduct(productDoc.id, productDoc.data()))
  } catch (error) {
    console.warn('Admin product loading skipped:', error)
    return []
  }
}

export const getProduct = async (id: string) => {
  if (!db) return null

  const productDoc = await getDoc(doc(db, productsCollection, id))
  return productDoc.exists() ? mapProduct(productDoc.id, productDoc.data()) : null
}

export const createProduct = async (product: ProductFormInput) => {
  if (!db) throw new Error('Firebase is not configured.')

  await addDoc(collection(db, productsCollection), {
    ...product,
    viewCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export const updateProduct = async (id: string, product: ProductFormInput) => {
  if (!db) throw new Error('Firebase is not configured.')

  await updateDoc(doc(db, productsCollection, id), {
    ...product,
    updatedAt: serverTimestamp(),
  })
}

export const deleteProduct = async (id: string) => {
  if (!db) throw new Error('Firebase is not configured.')

  await deleteDoc(doc(db, productsCollection, id))
}

export const incrementProductView = async (id: string) => {
  await trackProductView(id)
}

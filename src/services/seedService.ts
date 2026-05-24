import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore'
import { demoProducts } from '../data/demoProducts'
import { db } from '../lib/firebase'

const productsCollection = 'products'

export const seedDemoProducts = async () => {
  if (!db) throw new Error('Firebase is not configured.')
  const firestore = db

  const existing = await getDocs(
    query(collection(firestore, productsCollection), where('isDemo', '==', true)),
  )
  if (!existing.empty) return { added: 0, alreadyExists: true }

  await Promise.all(
    demoProducts.map((product) =>
      addDoc(collection(firestore, productsCollection), {
        ...product,
        viewCount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }),
    ),
  )

  return { added: demoProducts.length, alreadyExists: false }
}

export const deleteDemoProducts = async () => {
  if (!db) throw new Error('Firebase is not configured.')
  const firestore = db

  const snapshot = await getDocs(
    query(collection(firestore, productsCollection), where('isDemo', '==', true)),
  )
  if (snapshot.empty) return 0

  const batch = writeBatch(firestore)
  snapshot.docs.forEach((productDoc) => batch.delete(productDoc.ref))
  await batch.commit()

  return snapshot.size
}

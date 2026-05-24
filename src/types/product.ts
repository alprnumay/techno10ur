import type { Timestamp } from 'firebase/firestore'

export type Language = 'tr' | 'en' | 'de'

export type CategoryKey =
  | 'phone_cases'
  | 'electronics'
  | 'sunglasses'
  | 'perfumes'
  | 'speakers'
  | 'headphones'

export type Product = {
  id: string
  category: CategoryKey
  imageUrl: string
  imagePublicId: string
  name_tr: string
  name_en: string
  name_de: string
  description_tr: string
  description_en: string
  description_de: string
  price_try: number
  price_eur: number
  active: boolean
  inStock: boolean
  createdAt?: Timestamp | Date | null
  updatedAt?: Timestamp | Date | null
  viewCount: number
  isDemo?: boolean
}

export type ProductFormInput = Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'> & {
  viewCount?: number
}

export type CartItem = {
  product: Product
  quantity: number
}

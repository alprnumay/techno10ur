import type { CategoryKey } from '../types/product'

export type CategoryCardKey = CategoryKey | 'all'

export type CategoryCardData = {
  key: CategoryCardKey
  image: string
  localImagePath: string
  title_tr: string
  title_en: string
  title_de: string
}

export const categoryCards: CategoryCardData[] = [
  {
    key: 'all',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/category-images/all-products.webp',
    title_tr: 'Tüm Ürünler',
    title_en: 'All Products',
    title_de: 'Alle Produkte',
  },
  {
    key: 'phone_cases',
    image: 'https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/category-images/phone-cases.webp',
    title_tr: 'Kılıflar',
    title_en: 'Phone Cases',
    title_de: 'Handyhüllen',
  },
  {
    key: 'electronics',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/category-images/electronics.webp',
    title_tr: 'Elektronik',
    title_en: 'Electronics',
    title_de: 'Elektronik',
  },
  {
    key: 'sunglasses',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/category-images/sunglasses.webp',
    title_tr: 'Gözlükler',
    title_en: 'Sunglasses',
    title_de: 'Sonnenbrillen',
  },
  {
    key: 'perfumes',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/category-images/perfumes.webp',
    title_tr: 'Parfümler',
    title_en: 'Perfumes',
    title_de: 'Parfüms',
  },
  {
    key: 'speakers',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/category-images/speakers.webp',
    title_tr: 'Müzik Kutuları',
    title_en: 'Speakers',
    title_de: 'Lautsprecher',
  },
  {
    key: 'headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    localImagePath: '/category-images/headphones.webp',
    title_tr: 'Kulaklıklar',
    title_en: 'Headphones',
    title_de: 'Kopfhörer',
  },
]

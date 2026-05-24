import type { Language, Product } from '../types/product'

export const getPrice = (product: Product, language: Language) =>
  language === 'tr' ? product.price_try : product.price_eur

export const formatPrice = (value: number, language: Language) => {
  if (language === 'tr') {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      maximumFractionDigits: 0,
    })
      .format(value)
      .replace('₺', 'TL')
  }

  return new Intl.NumberFormat(language === 'de' ? 'de-DE' : 'en-GB', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value)
}

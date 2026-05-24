import { dictionary } from './i18n'
import { formatPrice, getPrice } from './formatPrice'
import type { CartItem, Language } from '../types/product'

const sellerPhone = import.meta.env.VITE_WHATSAPP_NUMBER || ''

const getName = (item: CartItem, language: Language) => item.product[`name_${language}`]

export const buildWhatsAppMessage = (items: CartItem[], language: Language) => {
  const t = dictionary[language].whatsapp
  const lines = items.map((item, index) => {
    const lineTotal = getPrice(item.product, language) * item.quantity
    return `${index + 1}) ${getName(item, language)} - ${item.quantity} ${t.pcs} - ${formatPrice(lineTotal, language)}`
  })

  const total = items.reduce(
    (sum, item) => sum + getPrice(item.product, language) * item.quantity,
    0,
  )

  return [
    t.intro,
    '',
    t.products,
    ...lines,
    '',
    `${t.total} ${formatPrice(total, language)}`,
    '',
    t.name,
    t.note,
  ].join('\n')
}

export const openWhatsAppOrder = (items: CartItem[], language: Language) => {
  const message = encodeURIComponent(buildWhatsAppMessage(items, language))
  const target = sellerPhone.replace(/[^\d]/g, '')
  const url = `https://wa.me/${target}?text=${message}`
  window.open(url, '_blank', 'noopener,noreferrer')
}

export const openWhatsAppContact = () => {
  const target = sellerPhone.replace(/[^\d]/g, '')
  window.open(`https://wa.me/${target}`, '_blank', 'noopener,noreferrer')
}

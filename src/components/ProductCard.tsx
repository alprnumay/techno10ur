import { useEffect, useRef } from 'react'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'
import { getCloudinaryProductCardUrl } from '../lib/cloudinary'
import { formatPrice, getPrice } from '../lib/formatPrice'
import { incrementProductView } from '../services/productService'
import type { Product } from '../types/product'

export function ProductCard({ product }: { product: Product }) {
  const { language, t } = useLanguage()
  const { addItem } = useCart()
  const cardRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = cardRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void incrementProductView(product.id)
          observer.disconnect()
        }
      },
      { threshold: 0.6 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [product.id])

  const name = product[`name_${language}`]
  const description = product[`description_${language}`]

  return (
    <article
      ref={cardRef}
      className="tap group overflow-hidden rounded-[1.1rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.9),rgba(15,23,42,0.72))] p-2 shadow-[0_12px_34px_rgba(0,0,0,0.24)] backdrop-blur-xl hover:border-cyan-300/30"
    >
      <div className="relative aspect-square overflow-hidden rounded-[0.95rem] bg-slate-950">
        <img
          src={getCloudinaryProductCardUrl(product.imageUrl)}
          alt={name}
          width="500"
          height="500"
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 max-w-[84%] rounded-full border border-white/10 bg-slate-950/78 px-2 py-0.5 text-[0.58rem] font-black text-cyan-100 backdrop-blur">
          {t.categories[product.category]}
        </span>
      </div>
      <div className="space-y-2.5 px-1 pb-2 pt-3">
        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <span
              className={`rounded-full px-2 py-0.5 text-[0.58rem] font-black ${
                product.inStock ? 'bg-emerald-400/10 text-emerald-300' : 'bg-rose-400/10 text-rose-300'
              }`}
            >
              {product.inStock ? t.product.inStock : t.product.outOfStock}
            </span>
          </div>
          <h3 className="line-clamp-1 text-[0.86rem] font-black leading-5 text-white">{name}</h3>
          <p className="mt-1 line-clamp-2 min-h-9 text-xs leading-[1.15rem] text-slate-400">
            {description}
          </p>
        </div>
        <div className="grid gap-2">
          <p className="text-[0.98rem] font-black tracking-tight text-white">
            {formatPrice(getPrice(product, language), language)}
          </p>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addItem(product)}
            className="tap min-h-10 w-full rounded-xl bg-cyan-300 px-3 text-xs font-black text-slate-950 shadow-lg shadow-cyan-400/15 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none"
          >
            {product.inStock ? t.product.add : t.product.unavailable}
          </button>
        </div>
      </div>
    </article>
  )
}

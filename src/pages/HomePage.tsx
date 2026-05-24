import { Link } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { useLanguage } from '../context/LanguageContext'
import { categoryCards, type CategoryCardData } from '../data/categoryCards'
import { getCloudinaryProductCardUrl } from '../lib/cloudinary'
import { formatPrice, getPrice } from '../lib/formatPrice'
import { openWhatsAppContact } from '../lib/whatsapp'
import { getPublicProducts } from '../services/productService'
import type { Language, Product } from '../types/product'
import { useEffect, useState } from 'react'

export function HomePage() {
  const { language, t } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    void getPublicProducts().then((items) => setProducts(items.slice(0, 4)))
  }, [])

  return (
    <main className="pb-20">
      <section className="phone-container pt-3">
        <div className="relative overflow-hidden rounded-[1.65rem] border border-white/10 bg-[#081426] p-5 shadow-[0_22px_60px_rgba(0,0,0,0.34)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(34,211,238,0.24),transparent_11rem),radial-gradient(circle_at_88%_18%,rgba(37,99,235,0.18),transparent_9rem),linear-gradient(145deg,rgba(37,99,235,0.12),transparent_52%)]" />
          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-cyan-300/20" />
          <div className="absolute bottom-4 right-5 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-cyan-200">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 15h2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="relative pr-14">
            <p className="text-[0.68rem] font-black uppercase tracking-[0.32em] text-cyan-300">Manavgat</p>
            <h1 className="mt-2 text-[2.35rem] font-black leading-none tracking-[0.1em] text-white">
              TECHNO10UR
            </h1>
            <p className="mt-2 text-sm font-bold text-cyan-100">{t.hero.tagline}</p>
          </div>
        </div>
      </section>

      <section className="phone-container py-4">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-base font-black text-white">{t.sections.categories}</h2>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {categoryCards.map((category) => (
            <CategoryCard
              key={category.key}
              category={category}
              language={language}
            />
          ))}
        </div>
      </section>

      <section className="phone-container pb-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-base font-black text-white">{t.sections.latest}</h2>
          <Link to="/products" className="tap rounded-full px-2 py-1 text-xs font-black text-cyan-200 hover:bg-white/5">
            {t.hero.viewProducts}
          </Link>
        </div>
        {products.length > 0 ? (
          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
            {products.map((product) => (
              <MiniProduct key={product.id} product={product} language={language} />
            ))}
          </div>
        ) : (
          <EmptyState
            title={t.product.noProductsSoon}
            text={t.product.whatsappInfo}
            actionLabel={t.hero.whatsapp}
            onAction={openWhatsAppContact}
          />
        )}
      </section>
    </main>
  )
}

function CategoryCard({ category, language }: { category: CategoryCardData; language: Language }) {
  const title = category[`title_${language}`]
  const to = category.key === 'all' ? '/products' : `/products?category=${category.key}`

  return (
    <Link
      to={to}
      className="tap group relative min-h-[8.4rem] overflow-hidden rounded-[22px] border border-white/10 bg-slate-950 text-white shadow-[0_16px_38px_rgba(0,0,0,0.28)] hover:border-cyan-300/55 hover:shadow-[0_18px_42px_rgba(8,145,178,0.18)]"
    >
      <img
        src={category.image}
        alt={title}
        width="450"
        height="340"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-[linear-gradient(35deg,rgba(0,0,0,0.78),rgba(2,6,23,0.52)_46%,rgba(0,0,0,0.12))]" />
      <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-cyan-950/35 to-transparent" />
      <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-black/25 text-sm font-black text-white/90 backdrop-blur transition group-hover:bg-cyan-300/20">
        →
      </span>
      <span className="absolute left-3 right-10 top-3">
        <span className="block text-[1.05rem] font-black leading-5 tracking-tight text-white drop-shadow">
          {title}
        </span>
      </span>
      <span className="absolute bottom-3 left-3 h-1 w-10 rounded-full bg-cyan-300/70 shadow-[0_0_14px_rgba(34,211,238,0.42)]" />
    </Link>
  )
}

function MiniProduct({ product, language }: { product: Product; language: 'tr' | 'en' | 'de' }) {
  const name = product[`name_${language}`]

  return (
    <Link
      to="/products"
      className="tap w-[9.5rem] shrink-0 overflow-hidden rounded-[1.15rem] border border-white/10 bg-white/[0.055] p-2 shadow-[0_12px_30px_rgba(0,0,0,0.2)] hover:border-cyan-300/40"
    >
      <div className="aspect-square overflow-hidden rounded-[0.95rem] bg-slate-950">
        <img
          src={getCloudinaryProductCardUrl(product.imageUrl)}
          alt={name}
          width="500"
          height="500"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="px-1 pb-1 pt-2">
        <p className="line-clamp-1 text-sm font-black text-white">{name}</p>
        <p className="mt-1 text-sm font-black text-cyan-200">{formatPrice(getPrice(product, language), language)}</p>
      </div>
    </Link>
  )
}

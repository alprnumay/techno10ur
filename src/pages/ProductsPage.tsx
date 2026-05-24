import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BackButton } from '../components/BackButton'
import { EmptyState } from '../components/EmptyState'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'
import { getCloudinaryProductCardUrl } from '../lib/cloudinary'
import { formatPrice, getPrice } from '../lib/formatPrice'
import { categories } from '../lib/i18n'
import { openWhatsAppContact } from '../lib/whatsapp'
import { getPublicProducts } from '../services/productService'
import type { CategoryKey, Product } from '../types/product'

export function ProductsPage() {
  const { language, t } = useLanguage()
  const { isAdmin } = useAuth()
  const { addItem } = useCart()
  const [searchParams] = useSearchParams()
  const initialCategory = (searchParams.get('category') as CategoryKey | null) || 'all'
  const [category, setCategory] = useState<CategoryKey | 'all'>(initialCategory)
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    void getPublicProducts()
      .then(setProducts)
      .finally(() => setLoading(false))
  }, [])

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category
      const localizedText = `${product[`name_${language}`]} ${product[`description_${language}`]}`.toLowerCase()
      return matchesCategory && (!term || localizedText.includes(term))
    })
  }, [category, language, products, search])

  return (
    <main className="phone-container py-3 pb-24">
      <div className="mb-3 flex items-center gap-3">
        <BackButton to="/" label={t.product.back} className="shrink-0" />
        <div>
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-cyan-300">TECHNO10UR</p>
          <h1 className="text-lg font-black tracking-tight text-white">{t.sections.products}</h1>
        </div>
      </div>

      <div className="sticky top-[57px] z-30 -mx-4 mb-4 min-w-0 space-y-2.5 border-y border-white/10 bg-[#06101f]/95 px-4 py-2.5 shadow-[0_14px_30px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <div className="relative">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          >
            <path
              d="M10.5 18a7.5 7.5 0 1 1 5.31-2.2L21 21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t.product.search}
            className="field min-h-[2.7rem] rounded-2xl border-white/10 bg-white/[0.085] pl-10 text-[0.95rem] shadow-inner shadow-white/5"
          />
        </div>
        <CategoryRail value={category} onChange={setCategory} labels={t.categories} allLabel={t.product.allProducts} />
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : products.length === 0 ? (
        <EmptyState
          title={isAdmin ? t.product.noProductsAdmin : t.product.noProductsSoon}
          text={isAdmin ? t.product.noProductsAdminText : t.product.whatsappInfo}
          actionLabel={isAdmin ? t.admin.addProduct : t.hero.whatsapp}
          onAction={() => {
            if (isAdmin) window.location.href = '/admin/products/new'
            else openWhatsAppContact()
          }}
        />
      ) : filteredProducts.length === 0 ? (
        <EmptyState
          title={t.product.noProducts}
          text={t.product.emptyText}
          actionLabel={t.product.resetFilters}
          onAction={() => {
            setSearch('')
            setCategory('all')
          }}
        />
      ) : (
        <div className="space-y-3">
          {filteredProducts.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              language={language}
              categoryLabel={t.categories[product.category]}
              stockLabel={product.inStock ? t.product.inStock : t.product.outOfStock}
              buttonLabel={product.inStock ? t.product.add : t.product.unavailable}
              onAdd={() => addItem(product)}
            />
          ))}
        </div>
      )}
    </main>
  )
}

function CategoryRail({
  value,
  onChange,
  labels,
  allLabel,
}: {
  value: CategoryKey | 'all'
  onChange: (category: CategoryKey | 'all') => void
  labels: Record<CategoryKey, string>
  allLabel: string
}) {
  const railRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    railRef.current
      ?.querySelector<HTMLButtonElement>('[data-active="true"]')
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [value])

  return (
    <div className="relative w-full min-w-0 overflow-hidden">
      <div
        ref={railRef}
        className="no-scrollbar flex w-full touch-pan-x snap-x gap-1.5 overflow-x-auto scroll-smooth whitespace-nowrap pb-0.5 [-webkit-overflow-scrolling:touch]"
      >
      <button
        type="button"
        onClick={() => onChange('all')}
        data-active={value === 'all'}
        className={`tap min-h-8 shrink-0 snap-start rounded-full border px-3 text-[0.72rem] font-black ${
          value === 'all'
            ? 'border-cyan-300 bg-cyan-300 text-slate-950'
            : 'border-white/10 bg-white/[0.06] text-slate-300 hover:bg-white/[0.1]'
        }`}
      >
        {allLabel}
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          data-active={value === category}
          className={`tap min-h-8 shrink-0 snap-start rounded-full border px-3 text-[0.72rem] font-black ${
            value === category
              ? 'border-cyan-300 bg-cyan-300 text-slate-950'
              : 'border-white/10 bg-white/[0.06] text-slate-300 hover:bg-white/[0.1]'
          }`}
        >
          {labels[category]}
        </button>
      ))}
      </div>
    </div>
  )
}

function ProductRow({
  product,
  language,
  categoryLabel,
  stockLabel,
  buttonLabel,
  onAdd,
}: {
  product: Product
  language: 'tr' | 'en' | 'de'
  categoryLabel: string
  stockLabel: string
  buttonLabel: string
  onAdd: () => void
}) {
  const name = product[`name_${language}`]
  const description = product[`description_${language}`]

  return (
    <article className="tap overflow-hidden rounded-[1.35rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.035))] p-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.24)] hover:border-cyan-300/35">
      <div className="grid grid-cols-[6.8rem_1fr] gap-3">
        <div className="relative aspect-square overflow-hidden rounded-[1.05rem] bg-slate-950">
          <img
            src={getCloudinaryProductCardUrl(product.imageUrl)}
            alt={name}
            width="500"
            height="500"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <span className="absolute left-2 top-2 rounded-full bg-slate-950/75 px-2 py-0.5 text-[0.58rem] font-black text-cyan-100 backdrop-blur">
            {categoryLabel}
          </span>
        </div>
        <div className="min-w-0 py-1 pr-1">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className={`rounded-full px-2 py-0.5 text-[0.6rem] font-black ${product.inStock ? 'bg-emerald-400/10 text-emerald-300' : 'bg-rose-400/10 text-rose-300'}`}>
              {stockLabel}
            </span>
          </div>
          <h2 className="line-clamp-1 text-base font-black leading-5 text-white">{name}</h2>
          <p className="mt-1 line-clamp-2 min-h-9 text-xs leading-[1.1rem] text-slate-400">{description}</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-base font-black text-white">{formatPrice(getPrice(product, language), language)}</p>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={onAdd}
              className="tap min-h-9 rounded-xl bg-cyan-300 px-3 text-[0.72rem] font-black text-slate-950 hover:bg-cyan-200 disabled:bg-slate-800 disabled:text-slate-500"
            >
              {buttonLabel}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

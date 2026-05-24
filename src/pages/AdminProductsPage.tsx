import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCloudinaryProductCardUrl } from '../lib/cloudinary'
import { formatPrice } from '../lib/formatPrice'
import { dictionary } from '../lib/i18n'
import { deleteProduct, getAdminProducts } from '../services/productService'
import type { Product } from '../types/product'

export function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [message, setMessage] = useState('')

  const loadProducts = async () => {
    const nextProducts = await getAdminProducts()
    setProducts(nextProducts)
  }

  useEffect(() => {
    void getAdminProducts().then(setProducts)
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product?')) return
    await deleteProduct(id)
    setMessage('Product deleted.')
    await loadProducts()
  }

  return (
    <section className="space-y-4">
      {message ? <p className="rounded-2xl bg-emerald-400/10 p-3 text-emerald-200">{message}</p> : null}
      <div className="grid gap-3 lg:grid-cols-2">
        {products.length === 0 ? (
          <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.055] p-5 text-center">
            <p className="font-black text-white">Henüz ürün eklenmedi.</p>
            <p className="mt-1 text-sm text-slate-400">Ürün ekle sekmesinden ilk ürünü oluşturabilirsiniz.</p>
          </div>
        ) : products.map((product) => (
          <article
            key={product.id}
            className="rounded-[1.35rem] border border-white/10 bg-white/[0.055] p-3 shadow-[0_14px_40px_rgba(2,6,23,0.22)]"
          >
            <div className="flex gap-3">
              <img
                src={getCloudinaryProductCardUrl(product.imageUrl)}
                alt={product.name_en || product.name_tr}
                width="72"
                height="72"
                loading="lazy"
                className="h-20 w-20 shrink-0 rounded-2xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-base font-black text-white">
                  {product.name_tr || product.name_en}
                </h2>
                <p className="mt-1 text-xs font-bold text-cyan-200">
                  {dictionary.tr.categories[product.category]}
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-full bg-slate-950/70 px-2.5 py-1 text-slate-200">
                    {formatPrice(product.price_try, 'tr')}
                  </span>
                  <span className="rounded-full bg-slate-950/70 px-2.5 py-1 text-slate-200">
                    {formatPrice(product.price_eur, 'en')}
                  </span>
                  <span className={`rounded-full px-2.5 py-1 ${product.active ? 'bg-emerald-400/10 text-emerald-300' : 'bg-rose-400/10 text-rose-300'}`}>
                    {product.active ? 'Active' : 'Inactive'}
                  </span>
                  <span className={`rounded-full px-2.5 py-1 ${product.inStock ? 'bg-cyan-300/10 text-cyan-200' : 'bg-amber-400/10 text-amber-200'}`}>
                    {product.inStock ? 'In stock' : 'Out of stock'}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                to={`/admin/products/${product.id}/edit`}
                className="tap min-h-11 rounded-full bg-cyan-300 px-4 py-2 text-center text-sm font-black text-slate-950"
              >
                Edit
              </Link>
              <button
                type="button"
                onClick={() => void handleDelete(product.id)}
                className="tap min-h-11 rounded-full bg-rose-400 px-4 text-sm font-black text-slate-950"
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

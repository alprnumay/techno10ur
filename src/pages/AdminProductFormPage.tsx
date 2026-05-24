import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ImageUploader } from '../components/ImageUploader'
import { useLanguage } from '../context/LanguageContext'
import { categories, dictionary } from '../lib/i18n'
import { createProduct, getProduct, updateProduct } from '../services/productService'
import type { ProductFormInput } from '../types/product'

const emptyProduct: ProductFormInput = {
  category: 'phone_cases',
  imageUrl: '',
  imagePublicId: '',
  name_tr: '',
  name_en: '',
  name_de: '',
  description_tr: '',
  description_en: '',
  description_de: '',
  price_try: 0,
  price_eur: 0,
  active: true,
  inStock: true,
}

export function AdminProductFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [form, setForm] = useState<ProductFormInput>(emptyProduct)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!id) return
    void getProduct(id).then((product) => {
      if (product) {
        setForm({
          category: product.category,
          imageUrl: product.imageUrl,
          imagePublicId: product.imagePublicId,
          name_tr: product.name_tr,
          name_en: product.name_en,
          name_de: product.name_de,
          description_tr: product.description_tr,
          description_en: product.description_en,
          description_de: product.description_de,
          price_try: product.price_try,
          price_eur: product.price_eur,
          active: product.active,
          inStock: product.inStock,
          viewCount: product.viewCount,
        })
      }
    })
  }, [id])

  const updateField = (name: keyof ProductFormInput, value: string | number | boolean) => {
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setMessage('')

    if (!form.imageUrl) {
      setError('Lütfen ürün görseli yükleyin veya manuel görsel URL’si girin.')
      return
    }

    setSaving(true)
    try {
      if (id) {
        await updateProduct(id, form)
        setMessage('Product updated successfully.')
      } else {
        await createProduct(form)
        setMessage('Product created successfully.')
      }
      navigate('/admin/products')
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Product could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={(event) => void handleSubmit(event)} className="space-y-5">
      {message ? <p className="rounded-2xl bg-emerald-400/10 p-3 text-emerald-200">{message}</p> : null}
      {error ? <p className="rounded-2xl bg-rose-400/10 p-3 text-rose-200">{error}</p> : null}

      <section className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-4 shadow-[0_14px_40px_rgba(2,6,23,0.22)] sm:p-5">
        <h2 className="mb-1 text-xl font-black text-white">1. {t.admin.productImage}</h2>
        <p className="mb-4 text-sm text-slate-400">{t.admin.imageHelp}</p>
        <ImageUploader
          imageUrl={form.imageUrl}
          onUploaded={(image) => setForm((current) => ({ ...current, ...image }))}
          onManualUrl={(imageUrl) =>
            setForm((current) => ({ ...current, imageUrl, imagePublicId: current.imagePublicId || '' }))
          }
        />
      </section>

      <section className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-4 shadow-[0_14px_40px_rgba(2,6,23,0.22)] sm:p-5">
        <h2 className="mb-1 text-xl font-black text-white">2. {t.admin.categoryStatus}</h2>
        <p className="mb-4 text-sm text-slate-400">{t.admin.category}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm font-semibold text-slate-300">
            {t.admin.category}
            <select
              value={form.category}
              onChange={(event) => updateField('category', event.target.value)}
              className="field"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {dictionary.tr.categories[category]}
                </option>
              ))}
            </select>
          </label>
          <Toggle checked={form.active} label={t.admin.public} onChange={(checked) => updateField('active', checked)} />
          <Toggle checked={form.inStock} label={t.admin.inStock} onChange={(checked) => updateField('inStock', checked)} />
        </div>
      </section>

      <InfoSection
        title={`3. ${t.admin.turkishContent}`}
        namePlaceholder={t.admin.productName}
        descriptionPlaceholder={t.admin.productDescription}
        nameValue={form.name_tr}
        descriptionValue={form.description_tr}
        onName={(value) => updateField('name_tr', value)}
        onDescription={(value) => updateField('description_tr', value)}
      />
      <InfoSection
        title={`4. ${t.admin.englishContent}`}
        namePlaceholder={t.admin.productName}
        descriptionPlaceholder={t.admin.productDescription}
        nameValue={form.name_en}
        descriptionValue={form.description_en}
        onName={(value) => updateField('name_en', value)}
        onDescription={(value) => updateField('description_en', value)}
      />
      <InfoSection
        title={`5. ${t.admin.germanContent}`}
        namePlaceholder={t.admin.productName}
        descriptionPlaceholder={t.admin.productDescription}
        nameValue={form.name_de}
        descriptionValue={form.description_de}
        onName={(value) => updateField('name_de', value)}
        onDescription={(value) => updateField('description_de', value)}
      />

      <section className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-4 shadow-[0_14px_40px_rgba(2,6,23,0.22)] sm:p-5">
        <h2 className="mb-4 text-xl font-black text-white">6. {t.admin.prices}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm font-semibold text-slate-300">
            {t.admin.tryPrice}
            <input
              type="number"
              min="0"
              required
              value={form.price_try}
              onChange={(event) => updateField('price_try', Number(event.target.value))}
              className="field"
            />
          </label>
          <label className="space-y-2 text-sm font-semibold text-slate-300">
            {t.admin.eurPrice}
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={form.price_eur}
              onChange={(event) => updateField('price_eur', Number(event.target.value))}
              className="field"
            />
          </label>
        </div>
      </section>

      <button
        type="submit"
        disabled={saving}
        className="tap sticky bottom-4 z-10 min-h-14 w-full rounded-2xl bg-cyan-300 px-8 py-4 font-black text-slate-950 shadow-2xl shadow-cyan-500/20 disabled:opacity-60 sm:w-auto"
      >
        {saving ? 'Kaydediliyor...' : t.admin.saveProduct}
      </button>
    </form>
  )
}

function InfoSection({
  title,
  nameValue,
  descriptionValue,
  onName,
  onDescription,
  namePlaceholder,
  descriptionPlaceholder,
}: {
  title: string
  nameValue: string
  descriptionValue: string
  onName: (value: string) => void
  onDescription: (value: string) => void
  namePlaceholder: string
  descriptionPlaceholder: string
}) {
  return (
    <section className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-4 shadow-[0_14px_40px_rgba(2,6,23,0.22)] sm:p-5">
      <h2 className="mb-4 text-xl font-black text-white">{title}</h2>
      <div className="grid gap-4">
        <input
          required
          value={nameValue}
          onChange={(event) => onName(event.target.value)}
          placeholder={namePlaceholder}
          className="field"
        />
        <textarea
          required
          value={descriptionValue}
          onChange={(event) => onDescription(event.target.value)}
          placeholder={descriptionPlaceholder}
          rows={3}
          className="field"
        />
      </div>
    </section>
  )
}

function Toggle({
  checked,
  label,
  onChange,
}: {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="tap flex min-h-14 items-center justify-between rounded-2xl bg-slate-950/60 p-4 text-left text-white"
      aria-pressed={checked}
    >
      <span className="font-bold">{label}</span>
      <span className={`flex h-7 w-12 items-center rounded-full p-1 transition ${checked ? 'bg-cyan-300' : 'bg-slate-700'}`}>
        <span className={`h-5 w-5 rounded-full bg-white shadow transition ${checked ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  )
}

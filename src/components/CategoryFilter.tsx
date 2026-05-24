import { categories } from '../lib/i18n'
import { useLanguage } from '../context/LanguageContext'
import type { CategoryKey } from '../types/product'

export function CategoryFilter({
  value,
  onChange,
}: {
  value: CategoryKey | 'all'
  onChange: (category: CategoryKey | 'all') => void
}) {
  const { t } = useLanguage()

  return (
    <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1">
      <button
        type="button"
        onClick={() => onChange('all')}
        className={`tap min-h-8 shrink-0 rounded-full border px-3 text-[0.72rem] font-black transition ${
          value === 'all'
            ? 'border-cyan-300 bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/15'
            : 'border-white/10 bg-white/[0.06] text-slate-200'
        }`}
      >
        {t.product.all}
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          className={`tap min-h-8 shrink-0 rounded-full border px-3 text-[0.72rem] font-black transition ${
            value === category
              ? 'border-cyan-300 bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/15'
              : 'border-white/10 bg-white/[0.06] text-slate-200'
          }`}
        >
          {t.categories[category]}
        </button>
      ))}
    </div>
  )
}

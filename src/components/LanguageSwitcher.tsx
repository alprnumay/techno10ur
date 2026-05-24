import { languages } from '../lib/i18n'
import { useLanguage } from '../context/LanguageContext'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      className="flex rounded-full border border-white/10 bg-white/[0.06] p-1 shadow-inner shadow-white/5"
      aria-label="Language"
    >
      {languages.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => setLanguage(item.code)}
          className={`min-h-9 rounded-full px-3 text-xs font-black tracking-wide transition sm:min-h-10 sm:px-3.5 sm:text-sm ${
            language === item.code
              ? 'bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/20'
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
          aria-pressed={language === item.code}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

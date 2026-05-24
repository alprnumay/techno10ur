import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'
import { formatPrice, getPrice } from '../lib/formatPrice'
import { openWhatsAppOrder } from '../lib/whatsapp'
import { trackWhatsAppClick } from '../services/statsService'

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, increase, decrease, removeItem, clearCart, itemCount } = useCart()
  const { language, t } = useLanguage()
  const total = items.reduce((sum, item) => sum + getPrice(item.product, language) * item.quantity, 0)

  const handleOrder = () => {
    void trackWhatsAppClick(language)
    openWhatsAppOrder(items, language)
  }

  return (
    <div
      className={`fixed inset-0 z-50 transition ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Close cart"
        onClick={onClose}
        className={`absolute inset-0 bg-slate-950/70 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        className={`absolute bottom-0 left-1/2 flex h-[88svh] w-[min(100vw,430px)] -translate-x-1/2 flex-col rounded-t-[1.75rem] border border-white/10 bg-slate-950 shadow-2xl transition-transform duration-300 ${
          open ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="border-b border-white/10 p-4 sm:p-5">
          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/20 sm:hidden" />
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-white">{t.cart.title}</h2>
              <p className="text-sm text-slate-400">{itemCount} · {t.cart.label}</p>
            </div>
          <button
            type="button"
            onClick={onClose}
            className="tap grid h-11 w-11 place-items-center rounded-full bg-slate-800 text-xl text-white"
            aria-label="Sepeti kapat"
          >
            ×
          </button>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 text-center">
              <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                🛒
              </div>
              <p className="font-black text-white">{t.cart.empty}</p>
              <p className="mt-1 text-sm text-slate-400">{t.product.whatsappInfo}</p>
            </div>
          ) : (
            items.map((item) => {
              const name = item.product[`name_${language}`]
              return (
                <div key={item.product.id} className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                  <div className="flex justify-between gap-3">
                    <div>
                      <p className="font-bold text-white">{name}</p>
                      <p className="text-sm text-slate-400">
                        {formatPrice(getPrice(item.product, language), language)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id)}
                      className="tap text-sm font-bold text-rose-300"
                    >
                      {t.cart.clear}
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="text-sm font-bold text-cyan-200">
                      {formatPrice(getPrice(item.product, language) * item.quantity, language)}
                    </p>
                    <div className="flex items-center gap-3">
                    <button type="button" onClick={() => decrease(item.product.id)} className="tap h-11 w-11 rounded-full bg-slate-800 text-white">
                      -
                    </button>
                    <span className="font-bold text-white">{item.quantity}</span>
                    <button type="button" onClick={() => increase(item.product.id)} className="tap h-11 w-11 rounded-full bg-slate-800 text-white">
                      +
                    </button>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        <div className="sticky bottom-0 border-t border-white/10 bg-slate-950/95 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur sm:p-5">
          <div className="mb-4 flex items-center justify-between text-lg font-black text-white">
            <span>{t.cart.total}</span>
            <span>{formatPrice(total, language)}</span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={handleOrder}
            className="tap w-full rounded-2xl bg-emerald-400 px-5 py-4 font-black text-slate-950 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
          >
            {t.cart.order}
          </button>
          {items.length > 0 ? (
            <button type="button" onClick={clearCart} className="mt-3 w-full text-sm text-slate-400">
              {t.cart.clear}
            </button>
          ) : null}
        </div>
      </aside>
    </div>
  )
}

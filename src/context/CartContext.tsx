/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { CartItem, Product } from '../types/product'

type CartContextValue = {
  items: CartItem[]
  addItem: (product: Product) => void
  increase: (productId: string) => void
  decrease: (productId: string) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  itemCount: number
}

const CartContext = createContext<CartContextValue | null>(null)

const storageKey = 'techno10ur-cart'

const loadCart = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(storageKey)
    return stored ? (JSON.parse(stored) as CartItem[]) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart)

  const updateCart = useCallback((nextItems: CartItem[]) => {
    setItems(nextItems)
    localStorage.setItem(storageKey, JSON.stringify(nextItems))
  }, [])

  const addItem = useCallback(
    (product: Product) => {
      const existing = items.find((item) => item.product.id === product.id)
      const nextItems = existing
        ? items.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...items, { product, quantity: 1 }]
      updateCart(nextItems)
    },
    [items, updateCart],
  )

  const increase = useCallback(
    (productId: string) => {
      updateCart(
        items.map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      )
    },
    [items, updateCart],
  )

  const decrease = useCallback(
    (productId: string) => {
      updateCart(
        items
          .map((item) =>
            item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
          )
          .filter((item) => item.quantity > 0),
      )
    },
    [items, updateCart],
  )

  const removeItem = useCallback(
    (productId: string) => {
      updateCart(items.filter((item) => item.product.id !== productId))
    },
    [items, updateCart],
  )

  const clearCart = useCallback(() => updateCart([]), [updateCart])

  const value = useMemo(
    () => ({
      items,
      addItem,
      increase,
      decrease,
      removeItem,
      clearCart,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    [addItem, clearCart, decrease, increase, items, removeItem],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}

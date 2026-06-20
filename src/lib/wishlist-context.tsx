"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import { Product } from "./types"

interface WishlistContextType {
  items: Product[]
  addItem: (product: Product) => void
  removeItem: (productId: number) => void
  isWishlisted: (productId: number) => boolean
}

const WishlistContext = createContext<WishlistContextType | null>(null)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([])

  const addItem = (product: Product) => {
    setItems((prev) => {
      if (prev.some((i) => i.id === product.id)) return prev
      return [...prev, product]
    })
  }

  const removeItem = (productId: number) => {
    setItems((prev) => prev.filter((i) => i.id !== productId))
  }

  const isWishlisted = (productId: number) => {
    return items.some((i) => i.id === productId)
  }

  return (
    <WishlistContext.Provider value={{ items, addItem, removeItem, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) throw new Error("useWishlist must be used within WishlistProvider")
  return context
}

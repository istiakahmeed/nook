"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useCart } from "@/lib/cart-context"

export default function CartPage() {
  const { state, removeItem, updateQuantity, totalPrice } = useCart()

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <p className="text-xs tracking-[0.2em] uppercase text-warm-sand mb-3">Your Selection</p>
        <h1 className="font-heading text-4xl md:text-5xl">Shopping Cart</h1>
      </motion.div>

      {state.items.length === 0 ? (
        <div className="text-center py-20">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d4b896" strokeWidth="1" className="mx-auto mb-4">
            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
          </svg>
          <p className="text-charcoal/40 text-sm tracking-wider uppercase mb-6">Your cart is empty</p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-charcoal text-warm-white text-sm tracking-widest uppercase hover:bg-charcoal/90 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {state.items.map((item) => (
              <motion.div
                key={item.product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex gap-6 pb-6 border-b border-border-light"
              >
                <div className="w-24 h-28 rounded-sm flex-shrink-0 overflow-hidden relative bg-border-light">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/shop/${item.product.slug}`}
                    className="font-heading text-base hover:opacity-60 transition-opacity"
                  >
                    {item.product.name}
                  </Link>
                  {item.selectedFinish && (
                    <p className="text-xs text-charcoal/40 mt-0.5">Finish: {item.selectedFinish}</p>
                  )}
                  <p className="text-sm mt-2">${item.product.price.toLocaleString()}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center border border-border-light rounded">
                      <button
                        onClick={() => {
                          if (item.quantity <= 1) removeItem(item.product.id)
                          else updateQuantity(item.product.id, item.quantity - 1)
                        }}
                        className="w-8 h-8 flex items-center justify-center text-xs hover:bg-border-light transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-xs hover:bg-border-light transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-xs tracking-wider uppercase text-charcoal/40 hover:text-charcoal transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <p className="font-heading text-base flex-shrink-0">
                  ${(item.product.price * item.quantity).toLocaleString()}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 border border-border-light rounded-sm p-6">
              <h2 className="font-heading text-lg mb-6">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-charcoal/60">Subtotal</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal/60">Shipping</span>
                  <span className="text-charcoal/40 text-xs">Calculated at checkout</span>
                </div>
                <div className="border-t border-border-light pt-3 flex justify-between font-heading text-base">
                  <span>Total</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="block w-full mt-6 py-3 bg-charcoal text-warm-white text-sm tracking-widest uppercase text-center hover:bg-charcoal/90 transition-colors"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/shop"
                className="block w-full mt-3 py-3 text-sm tracking-widest uppercase text-center border border-border-light text-charcoal/50 hover:text-charcoal hover:border-charcoal/30 transition-all"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

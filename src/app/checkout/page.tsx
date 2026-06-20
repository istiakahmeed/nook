"use client"

import { motion } from "framer-motion"
import { useCart } from "@/lib/cart-context"
import Link from "next/link"

export default function CheckoutPage() {
  const { totalPrice } = useCart()

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <p className="text-xs tracking-widest uppercase text-warm-sand mb-2">Secure Checkout</p>
        <h1 className="font-heading text-4xl md:text-5xl">Checkout</h1>
      </motion.div>

      <div className="grid md:grid-cols-5 gap-10">
        <div className="md:col-span-3 space-y-8">
          {/* Contact */}
          <section>
            <h2 className="font-heading text-lg mb-4">Contact</h2>
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30 transition-colors"
            />
          </section>

          {/* Shipping */}
          <section>
            <h2 className="font-heading text-lg mb-4">Shipping</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First name"
                  className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
                />
                <input
                  type="text"
                  placeholder="Last name"
                  className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
                />
              </div>
              <input
                type="text"
                placeholder="Address"
                className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
              />
              <input
                type="text"
                placeholder="Apartment, suite, etc. (optional)"
                className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
              />
              <div className="grid grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="City"
                  className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
                />
                <input
                  type="text"
                  placeholder="State"
                  className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
                />
                <input
                  type="text"
                  placeholder="ZIP code"
                  className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
                />
              </div>
            </div>
          </section>

          {/* Payment */}
          <section>
            <h2 className="font-heading text-lg mb-4">Payment</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Card number"
                className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="MM / YY"
                  className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className="w-full px-4 py-3 border border-border-light bg-transparent text-sm focus:outline-none focus:border-charcoal/30"
                />
              </div>
            </div>
          </section>
        </div>

        <div className="md:col-span-2">
          <div className="sticky top-28 border border-border-light rounded-sm p-6">
            <h2 className="font-heading text-lg mb-6">Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-charcoal/60">Subtotal</span>
                <span>${totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal/60">Shipping</span>
                <span className="text-charcoal/40">Calculated</span>
              </div>
              <div className="border-t border-border-light pt-3 flex justify-between font-heading text-base">
                <span>Total</span>
                <span>${totalPrice.toLocaleString()}</span>
              </div>
            </div>
            <button className="w-full mt-6 py-3 bg-charcoal text-warm-white text-sm tracking-widest uppercase hover:bg-charcoal/90 transition-colors">
              Place Order
            </button>
            <p className="text-[10px] text-charcoal/40 text-center mt-3 tracking-wider">
              Secure checkout powered by Nook
            </p>
            <Link
              href="/cart"
              className="block w-full mt-2 py-2 text-xs tracking-widest uppercase text-center text-charcoal/50 hover:text-charcoal transition-colors"
            >
              Back to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

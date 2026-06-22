"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useCart } from "@/lib/cart-context"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/rooms/living-room", label: "Room Inspiration" },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { totalItems, toggleCart } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    const init = () => setScrolled(window.scrollY > 20)
    init()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isHome = pathname === "/"

  const text = scrolled || !isHome ? "text-charcoal" : "text-white"
  const textMuted = scrolled || !isHome ? "text-charcoal/50 hover:text-charcoal/80" : "text-white/50 hover:text-white/80"
  const textActive = scrolled || !isHome ? "text-charcoal" : "text-white"
  const line = scrolled || !isHome ? "bg-charcoal" : "bg-white"
  const hamburger = scrolled || !isHome ? "bg-charcoal" : "bg-white"
  const badge = scrolled || !isHome ? "bg-charcoal text-warm-white" : "bg-white text-charcoal"

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? "bg-warm-white/95 backdrop-blur-lg shadow-[0_1px_0_rgba(43,43,43,0.06)]"
          : "bg-black/5 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="relative z-10">
          <span className={`font-heading text-2xl tracking-wide transition-colors duration-500 ${text}`}>
            Nook
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm tracking-[0.15em] uppercase transition-colors duration-300 ${
                  isActive ? textActive : textMuted
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className={`absolute -bottom-1 left-0 right-0 h-px transition-colors duration-500 ${line}`}
                  />
                )}
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-5">
          <Link
            href="/wishlist"
            className={`hidden md:block text-sm tracking-[0.15em] uppercase transition-colors duration-300 ${
              pathname === "/wishlist" ? textActive : textMuted
            }`}
          >
            Wishlist
          </Link>
          <button
            onClick={toggleCart}
            className={`relative text-sm tracking-[0.15em] uppercase transition-colors duration-300 ${textMuted}`}
          >
            Cart
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`absolute -top-2 -right-4 w-4.5 h-4.5 text-[9px] rounded-full flex items-center justify-center font-medium transition-colors duration-500 ${badge}`}
              >
                {totalItems}
              </motion.span>
            )}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative w-6 h-5 flex flex-col justify-center gap-0"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 2.5 } : { rotate: 0, y: 0 }}
              className={`block w-full h-px transition-colors duration-500 ${hamburger} origin-center`}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, x: -6 } : { opacity: 1, x: 0 }}
              className={`block w-full h-px transition-colors duration-500 ${hamburger} my-1.5`}
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -2.5 } : { rotate: 0, y: 0 }}
              className={`block w-full h-px transition-colors duration-500 ${hamburger} origin-center`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.77, 0, 0.18, 1] }}
            className={`overflow-hidden border-t transition-colors duration-500 ${
              scrolled || !isHome ? "border-border-light" : "border-white/10"
            }`}
            style={{
              backgroundColor: scrolled || !isHome ? "rgba(253,250,245,0.98)" : "rgba(43,43,43,0.98)",
            }}
          >
            <div className="px-6 py-8 flex flex-col gap-5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`text-sm tracking-[0.15em] uppercase transition-colors ${
                      isActive ? textActive : textMuted
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <Link
                href="/wishlist"
                onClick={() => setMobileOpen(false)}
                className={`text-sm tracking-[0.15em] uppercase transition-colors ${textMuted}`}
              >
                Wishlist
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

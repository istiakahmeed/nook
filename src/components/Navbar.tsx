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
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-warm-white/95 backdrop-blur-lg shadow-[0_1px_0_rgba(43,43,43,0.06)]"
          : "bg-warm-white/90 backdrop-blur-md"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="relative z-10">
          <span className="font-heading text-2xl tracking-wide text-charcoal">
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
                  isActive ? "text-charcoal" : "text-charcoal/50 hover:text-charcoal/80"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-charcoal"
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
              pathname === "/wishlist" ? "text-charcoal" : "text-charcoal/50 hover:text-charcoal/80"
            }`}
          >
            Wishlist
          </Link>
          <button
            onClick={toggleCart}
            className="relative text-sm tracking-[0.15em] uppercase text-charcoal/50 hover:text-charcoal/80 transition-colors duration-300"
          >
            Cart
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-4 w-4.5 h-4.5 bg-charcoal text-warm-white text-[9px] rounded-full flex items-center justify-center font-medium"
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
              className="block w-full h-px bg-charcoal origin-center"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, x: -6 } : { opacity: 1, x: 0 }}
              className="block w-full h-px bg-charcoal my-1.5"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -2.5 } : { rotate: 0, y: 0 }}
              className="block w-full h-px bg-charcoal origin-center"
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
            className="overflow-hidden border-t border-border-light"
            style={{ backgroundColor: "rgba(253,250,245,0.98)" }}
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
                      isActive ? "text-charcoal" : "text-charcoal/50 hover:text-charcoal/80"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <Link
                href="/wishlist"
                onClick={() => setMobileOpen(false)}
                className={`text-sm tracking-[0.15em] uppercase transition-colors ${
                  pathname === "/wishlist" ? "text-charcoal" : "text-charcoal/50 hover:text-charcoal/80"
                }`}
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

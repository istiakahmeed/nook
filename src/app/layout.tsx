import type { Metadata } from "next"
import { Libre_Baskerville, Karla } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/lib/cart-context"
import { WishlistProvider } from "@/lib/wishlist-context"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import CartSlideover from "@/components/CartSlideover"
import PageTransition from "@/components/PageTransition"

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
})

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Nook — Premium Home Décor & Furniture",
  description: "Discover our curated collection of Japandi-inspired furniture and home décor. Quiet luxury for every room.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${libreBaskerville.variable} ${karla.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-warm-white text-charcoal font-body">
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <main className="flex-1 pt-20">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <CartSlideover />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  )
}

export interface Dimensions {
  w: number
  h: number
  d: number
}

export interface Product {
  id: number
  slug: string
  name: string
  tagline: string
  description: string
  price: number
  compareAtPrice?: number
  images: string[]
  dimensions: Dimensions
  material: string
  finishes: string[]
  roomType: string[]
  color: string
  weight: number
  assemblyRequired: boolean
  category: string
  featured: boolean
  newArrival: boolean
  inStock: boolean
}

export interface RoomScene {
  id: string
  name: string
  roomType: string
  image: string
  hotspots: Hotspot[]
}

export interface Hotspot {
  x: number
  y: number
  productId: number
  label?: string
}

export interface CartItem {
  product: Product
  quantity: number
  selectedFinish?: string
}

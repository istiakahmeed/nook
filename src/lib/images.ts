const UNSPLASH_BASE = "https://images.unsplash.com/"

const images = {
  // Hero & Room scenes
  hero: `${UNSPLASH_BASE}photo-1724026502211-ff953e813194?w=1920&q=85`,
  roomLiving: `${UNSPLASH_BASE}photo-1773578639782-2046b150ce28?w=1920&q=85`,
  roomBedroom: `${UNSPLASH_BASE}photo-1774427666971-59249b21cbbc?w=1920&q=85`,
  roomDining: `${UNSPLASH_BASE}photo-1768609239321-1cfe14893e80?w=1920&q=85`,
  roomStudy: `${UNSPLASH_BASE}photo-1753800558596-9ad08a31413c?w=1920&q=85`,
  materialDetail: `${UNSPLASH_BASE}photo-1759310707187-44c0ccb09a97?w=800&q=85`,

  // Product images (categorized for variety)
  sofa: [
    `${UNSPLASH_BASE}photo-1724004546109-2d68f5873500?w=600&q=80`,
    `${UNSPLASH_BASE}photo-1776482128012-a47f853abd57?w=600&q=80`,
    `${UNSPLASH_BASE}photo-1724026502211-ff953e813194?w=600&q=80`,
  ],
  table: [
    `${UNSPLASH_BASE}photo-1722603037473-22866cddade7?w=600&q=80`,
    `${UNSPLASH_BASE}photo-1759264244746-140bbbc54e1b?w=600&q=80`,
  ],
  lamp: [
    `${UNSPLASH_BASE}photo-1750045662227-0ee2789268d9?w=600&q=80`,
    `${UNSPLASH_BASE}photo-1759264244746-140bbbc54e1b?w=600&q=80`,
  ],
  shelving: [
    `${UNSPLASH_BASE}photo-1753800558596-9ad08a31413c?w=600&q=80`,
  ],
  bed: [
    `${UNSPLASH_BASE}photo-1774427666971-59249b21cbbc?w=600&q=80`,
  ],
  chair: [
    `${UNSPLASH_BASE}photo-1750045662227-0ee2789268d9?w=600&q=80`,
    `${UNSPLASH_BASE}photo-1722603037473-22866cddade7?w=600&q=80`,
  ],
  vase: [
    `${UNSPLASH_BASE}photo-1759310707187-44c0ccb09a97?w=600&q=80`,
  ],
  rug: [
    `${UNSPLASH_BASE}photo-1724004546109-2d68f5873500?w=600&q=80`,
  ],
  pendant: [
    `${UNSPLASH_BASE}photo-1750045662227-0ee2789268d9?w=600&q=80`,
  ],
  desk: [
    `${UNSPLASH_BASE}photo-1722603037473-22866cddade7?w=600&q=80`,
  ],
  cabinet: [
    `${UNSPLASH_BASE}photo-1753800558596-9ad08a31413c?w=600&q=80`,
  ],
  wallShelf: [
    `${UNSPLASH_BASE}photo-1753800558596-9ad08a31413c?w=600&q=80`,
  ],
  sideboard: [
    `${UNSPLASH_BASE}photo-1768609239321-1cfe14893e80?w=600&q=80`,
  ],
  bookshelf: [
    `${UNSPLASH_BASE}photo-1753800558596-9ad08a31413c?w=600&q=80`,
  ],
  stool: [
    `${UNSPLASH_BASE}photo-1722603037473-22866cddade7?w=600&q=80`,
  ],
  mirror: [
    `${UNSPLASH_BASE}photo-1774427666971-59249b21cbbc?w=600&q=80`,
  ],
  planter: [
    `${UNSPLASH_BASE}photo-1759310707187-44c0ccb09a97?w=600&q=80`,
  ],
  wallArt: [
    `${UNSPLASH_BASE}photo-1776482128012-a47f853abd57?w=600&q=80`,
  ],
  barStool: [
    `${UNSPLASH_BASE}photo-1722603037473-22866cddade7?w=600&q=80`,
  ],
  serveBoard: [
    `${UNSPLASH_BASE}photo-1768609239321-1cfe14893e80?w=600&q=80`,
  ],
  teaSet: [
    `${UNSPLASH_BASE}photo-1759310707187-44c0ccb09a97?w=600&q=80`,
  ],
  screen: [
    `${UNSPLASH_BASE}photo-1753800558596-9ad08a31413c?w=600&q=80`,
  ],
  bench: [
    `${UNSPLASH_BASE}photo-1776482128012-a47f853abd57?w=600&q=80`,
  ],
  sofabed: [
    `${UNSPLASH_BASE}photo-1724004546109-2d68f5873500?w=600&q=80`,
  ],
}

const productImageMap: Record<number, string[]> = {
  1: images.sofa,
  2: images.table,
  3: images.lamp,
  4: images.shelving,
  5: images.bed,
  6: images.table,
  7: images.chair,
  8: images.vase,
  9: images.rug,
  10: images.pendant,
  11: images.desk,
  12: images.cabinet,
  13: images.wallShelf,
  14: images.sideboard,
  15: images.bookshelf,
  16: images.stool,
  17: images.mirror,
  18: images.planter,
  19: images.sofabed,
  20: images.wallArt,
  21: images.barStool,
  22: images.serveBoard,
  23: images.teaSet,
  24: images.screen,
  25: images.bench,
}

export function getProductImages(id: number): string[] {
  return productImageMap[id] || [images.sofa[0], images.sofa[1]]
}

export function getHeroImage(): string {
  return images.hero
}

export function getRoomSceneImage(roomType: string): string {
  const map: Record<string, string> = {
    "Living Room": images.roomLiving,
    "Bedroom": images.roomBedroom,
    "Dining Room": images.roomDining,
    "Study": images.roomStudy,
  }
  return map[roomType] || images.roomLiving
}

export function getMaterialImage(): string {
  return images.materialDetail
}

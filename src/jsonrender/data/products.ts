export type ProductStatus = 'published' | 'draft'

export type Product = {
  name: string
  sku: string
  category: 'アパレル' | '家電' | '食品' | '雑貨'
  price: number
  stock: number
  status: ProductStatus
  updatedAt: string // ISO date
}

export const productsSeed: Product[] = [
  {
    name: 'コットンTシャツ',
    sku: 'TSH-001',
    category: 'アパレル',
    price: 2480,
    stock: 42,
    status: 'published',
    updatedAt: '2026-03-07',
  },
  {
    name: 'ワイヤレスイヤホン',
    sku: 'ELC-210',
    category: '家電',
    price: 6980,
    stock: 9,
    status: 'published',
    updatedAt: '2026-03-06',
  },
  {
    name: 'ドリップコーヒー',
    sku: 'FOD-044',
    category: '食品',
    price: 980,
    stock: 0,
    status: 'draft',
    updatedAt: '2026-03-01',
  },
  {
    name: 'エコバッグ',
    sku: 'GDS-008',
    category: '雑貨',
    price: 1280,
    stock: 4,
    status: 'published',
    updatedAt: '2026-03-05',
  },
  {
    name: 'スニーカー',
    sku: 'SHO-777',
    category: 'アパレル',
    price: 8980,
    stock: 12,
    status: 'draft',
    updatedAt: '2026-02-22',
  },
  {
    name: 'ミニ加湿器',
    sku: 'ELC-112',
    category: '家電',
    price: 4980,
    stock: 2,
    status: 'published',
    updatedAt: '2026-03-08',
  },
  {
    name: 'レトルトカレー（辛口）',
    sku: 'FOD-301',
    category: '食品',
    price: 320,
    stock: 18,
    status: 'published',
    updatedAt: '2026-03-02',
  },
  {
    name: 'ステンレスボトル',
    sku: 'GDS-130',
    category: '雑貨',
    price: 2380,
    stock: 0,
    status: 'published',
    updatedAt: '2026-02-28',
  },
]

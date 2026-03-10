import type { Product } from './data/products'

type Filters = {
  q: string
  category: 'すべて' | Product['category']
  sort: '更新日(新しい順)' | '在庫(少ない順)' | '価格(安い順)'
  onlyLowStock: boolean
}

type Tab = 'all' | 'published' | 'draft' | 'out_of_stock'

function formatJPY(value: number) {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(value)
}

function matchesQuery(p: Product, qRaw: string) {
  const q = qRaw.trim().toLowerCase()
  if (!q) return true
  return (
    p.name.toLowerCase().includes(q) ||
    p.sku.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  )
}

function numStock(p: Product) {
  const n = Number((p as unknown as { stock?: unknown }).stock)
  return Number.isFinite(n) ? n : 0
}

function numPrice(p: Product) {
  const n = Number((p as unknown as { price?: unknown }).price)
  return Number.isFinite(n) ? n : 0
}

function byTab(p: Product, tab: Tab) {
  if (tab === 'all') return true
  if (tab === 'out_of_stock') return numStock(p) === 0
  return p.status === tab
}

function applyFilters(products: Product[], filters: Filters, tab: Tab) {
  const filtered = products
    .filter((p) => byTab(p, tab))
    .filter((p) => matchesQuery(p, filters.q))
    .filter((p) => (filters.category === 'すべて' ? true : p.category === filters.category))
    .filter((p) => (filters.onlyLowStock ? numStock(p) > 0 && numStock(p) < 10 : true))

  const sorted = [...filtered]
  switch (filters.sort) {
    case '在庫(少ない順)':
      sorted.sort((a, b) => numStock(a) - numStock(b))
      break
    case '価格(安い順)':
      sorted.sort((a, b) => numPrice(a) - numPrice(b))
      break
    case '更新日(新しい順)':
    default:
      sorted.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0))
      break
  }

  return sorted
}

function statusLabel(p: Product) {
  return p.status === 'published' ? '● 公開' : '○ 下書き'
}

function formatDateYMD(iso: string) {
  // ISO文字列想定。Homeの「最近更新」で短く表示する用途。
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export const uiFunctions: Record<string, (args: Record<string, unknown>) => unknown> = {
  kpi: (args) => {
    const { products = [], kind = 'total' } = args as {
      products?: Product[]
      kind?: 'total' | 'oos' | 'low' | 'published' | 'unpublished'
    }

    switch (kind) {
      case 'oos':
        return String(products.filter((p) => numStock(p) === 0).length)
      case 'low':
        return String(products.filter((p) => numStock(p) > 0 && numStock(p) < 10).length)
      case 'published':
        return String(products.filter((p) => p.status === 'published').length)
      case 'unpublished':
        return String(products.filter((p) => p.status !== 'published').length)
      case 'total':
      default:
        return String(products.length)
    }
  },

  tableRows: (args) => {
    const { products = [], filters, tab = 'all', page = 1, pageSize = 6 } = args as {
      products?: Product[]
      filters?: Filters
      tab?: Tab
      page?: number
      pageSize?: number
    }

    const safeFilters: Filters =
      filters ??
      ({
        q: '',
        category: 'すべて',
        sort: '更新日(新しい順)',
        onlyLowStock: false,
      } satisfies Filters)

    const safePage = Math.max(1, Number(page ?? 1))
    const safePageSize = Math.max(1, Number(pageSize ?? 6))

    const filtered = applyFilters(products, safeFilters, tab)
    const start = (safePage - 1) * safePageSize
    const slice = filtered.slice(start, start + safePageSize)

    return slice.map((p) => {
      const stock = numStock(p)
      const alertText = stock === 0 ? '⚠ 在庫切れ' : stock < 10 ? '△ 低在庫' : ''
      return [
        p.name,
        p.sku,
        p.category,
        formatJPY(numPrice(p)),
        String(stock),
        alertText,
        statusLabel(p),
      ]
    })
  },

  totalPages: (args) => {
    const { products = [], filters, tab = 'all', pageSize = 6 } = args as {
      products?: Product[]
      filters?: Filters
      tab?: Tab
      pageSize?: number
    }

    const safeFilters: Filters =
      filters ??
      ({
        q: '',
        category: 'すべて',
        sort: '更新日(新しい順)',
        onlyLowStock: false,
      } satisfies Filters)

    const safePageSize = Math.max(1, Number(pageSize ?? 6))
    const filtered = applyFilters(products, safeFilters, tab)
    return Math.max(1, Math.ceil(filtered.length / safePageSize))
  },

  activeFilterSummary: (args) => {
    const { filters } = args as { filters?: Filters }

    const parts: string[] = []

    const q = filters?.q?.trim()
    if (q) parts.push(`検索: "${q}"`)

    const category = filters?.category ?? 'すべて'
    if (category !== 'すべて') parts.push(`カテゴリ: ${category}`)

    const sort = filters?.sort ?? '更新日(新しい順)'
    if (sort !== '更新日(新しい順)') parts.push(sort)

    if (filters?.onlyLowStock) parts.push('低在庫のみ')

    return parts.length ? parts.join(' / ') : 'フィルタ: なし'
  },

  analyticsPercent: (args) => {
    const { products = [], kind } = args as {
      products?: Product[]
      kind?: 'publishedRate' | 'draftRate' | 'oosRate' | 'lowRate'
    }

    const total = products.length
    if (!total) return '—'

    const count = (() => {
      switch (kind) {
        case 'publishedRate':
          return products.filter((p) => p.status === 'published').length
        case 'draftRate':
          return products.filter((p) => p.status !== 'published').length
        case 'oosRate':
          return products.filter((p) => numStock(p) === 0).length
        case 'lowRate':
          return products.filter((p) => numStock(p) > 0 && numStock(p) < 10).length
        default:
          return 0
      }
    })()

    return `${Math.round((count / total) * 100)}%`
  },

  categorySummaryRows: (args) => {
    const { products = [] } = args as { products?: Product[] }

    const map = new Map<string, { total: number; published: number; draft: number; oos: number; low: number }>()

    for (const p of products) {
      const key = p.category
      const cur = map.get(key) ?? { total: 0, published: 0, draft: 0, oos: 0, low: 0 }
      const stock = numStock(p)
      cur.total += 1
      if (p.status === 'published') cur.published += 1
      else cur.draft += 1
      if (stock === 0) cur.oos += 1
      else if (stock < 10) cur.low += 1
      map.set(key, cur)
    }

    return [...map.entries()]
      .sort((a, b) => b[1].total - a[1].total)
      .map(([category, v]) => [category, String(v.total), String(v.published), String(v.draft), String(v.oos), String(v.low)])
  },

  recentRows: (args) => {
    const { products = [] } = args as { products?: Product[] }

    const sorted = [...products].sort((a, b) =>
      a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0,
    )

    return sorted.slice(0, 5).map((p) => [p.name, p.sku, statusLabel(p), formatDateYMD(p.updatedAt)])
  },
}

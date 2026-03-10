import { JSONUIProvider } from '@json-render/react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import { productsSeed } from './jsonrender/data/products'
import { uiFunctions } from './jsonrender/functions'
import { registry } from './jsonrender/registry'
import { AnalyticsRoute } from './routes/Analytics'
import { DashboardRoute } from './routes/Dashboard'
import { HomeRoute } from './routes/Home'
import { OverviewRoute } from './routes/Overview'
import { ProductsRoute } from './routes/Products'
import { SettingsRoute } from './routes/Settings'
import { ShellRoute } from './routes/Shell'

function App() {
  return (
    <JSONUIProvider
      registry={registry}
      functions={uiFunctions}
      initialState={{
        data: {
          products: productsSeed,
          pageSize: 6,
        },
        ui: {
          tab: 'all',
          page: 1,
          addDialogOpen: false,
        },
        filters: {
          q: '',
          category: 'すべて',
          sort: '更新日(新しい順)',
          onlyLowStock: false,
        },
        forms: {
          add: {
            name: '',
            sku: '',
            category: 'アパレル',
            price: '',
            stock: '',
          },
          addResult: { valid: true, errors: {} },
        },
        settings: {
          account: {
            displayName: 'Demo Admin',
            email: 'demo@example.com',
          },
          notifications: {
            email: true,
            lowStockOnly: true,
          },
          org: {
            storeName: 'Demo Store',
            timezone: 'Asia/Tokyo',
          },
          billing: {
            plan: 'Free',
          },
        },
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route element={<ShellRoute />}>
            {/* New IA */}
            <Route path="/home" element={<HomeRoute />} />
            <Route path="/products" element={<ProductsRoute />} />
            <Route path="/analytics" element={<AnalyticsRoute />} />
            <Route path="/settings" element={<SettingsRoute />} />

            {/* Legacy / convenience */}
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/overview" element={<Navigate to="/home" replace />} />
            <Route path="/dashboard" element={<Navigate to="/products" replace />} />
            <Route path="/products/dashboard" element={<Navigate to="/products" replace />} />

            {/* Keep old routes during transition (can remove later) */}
            <Route path="/__old/overview" element={<OverviewRoute />} />
            <Route path="/__old/dashboard" element={<DashboardRoute />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </JSONUIProvider>
  )
}

export default App

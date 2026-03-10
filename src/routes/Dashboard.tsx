import { Renderer } from '@json-render/react'

import { registry } from '../jsonrender/registry'
import { productDashboardSpec } from '../jsonrender/specs/productDashboard'

export function DashboardRoute() {
  return <Renderer spec={productDashboardSpec} registry={registry} />
}

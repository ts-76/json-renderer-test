import { Renderer } from '@json-render/react'

import { registry } from '../jsonrender/registry'
import { productsSpec } from '../jsonrender/specs/products'

export function ProductsRoute() {
  return <Renderer spec={productsSpec} registry={registry} />
}

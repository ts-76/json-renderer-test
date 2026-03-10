import { Renderer } from '@json-render/react'

import { registry } from '../jsonrender/registry'
import { overviewSpec } from '../jsonrender/specs/overview'

export function OverviewRoute() {
  return <Renderer spec={overviewSpec} registry={registry} />
}

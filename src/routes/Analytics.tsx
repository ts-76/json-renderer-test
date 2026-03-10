import { Renderer } from '@json-render/react'

import { registry } from '../jsonrender/registry'
import { analyticsSpec } from '../jsonrender/specs/analytics'

export function AnalyticsRoute() {
  return <Renderer spec={analyticsSpec} registry={registry} />
}

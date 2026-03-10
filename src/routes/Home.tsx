import { Renderer } from '@json-render/react'

import { registry } from '../jsonrender/registry'
import { homeSpec } from '../jsonrender/specs/home'

export function HomeRoute() {
  return <Renderer spec={homeSpec} registry={registry} />
}

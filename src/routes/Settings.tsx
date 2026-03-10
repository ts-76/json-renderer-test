import { Renderer } from '@json-render/react'

import { registry } from '../jsonrender/registry'
import { settingsSpec } from '../jsonrender/specs/settings'

export function SettingsRoute() {
  return <Renderer spec={settingsSpec} registry={registry} />
}

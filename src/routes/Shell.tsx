import { Renderer } from '@json-render/react'

import { registry } from '../jsonrender/registry'
import { appShellSpec } from '../jsonrender/specs/appShell'

export function ShellRoute() {
  return <Renderer spec={appShellSpec} registry={registry} />
}

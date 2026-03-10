import type { BaseComponentProps } from '@json-render/react'

export function Box(
  props: BaseComponentProps<{ className?: string }>,
) {
  const { className } = props.props
  return <div className={className}>{props.children}</div>
}

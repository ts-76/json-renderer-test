import type { BaseComponentProps } from '@json-render/react'
import { NavLink, Outlet } from 'react-router-dom'

export function RouterNavLink(
  props: BaseComponentProps<{
    to: string
    label: string
    end?: boolean | null
    variant?: 'nav' | 'button'
    tone?: 'primary' | 'secondary'
    className?: string
  }>,
) {
  const {
    to,
    label,
    end,
    variant = 'nav',
    tone = 'primary',
    className,
  } = props.props

  return (
    <NavLink
      to={to}
      end={Boolean(end)}
      className={({ isActive }) => {
        if (variant === 'button') {
          const toneClass =
            tone === 'secondary'
              ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              : 'bg-primary text-primary-foreground hover:bg-primary/90'

          return [
            // Slightly larger tap target than default button; closer to sidebar nav height.
            'inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            'ring-offset-background',
            toneClass,
            isActive ? 'shadow-sm ring-1 ring-ring/25' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')
        }

        return [
          // Make the whole row clickable (sidebar usability)
          'flex h-11 w-full items-center justify-start rounded-md px-3 text-sm font-medium transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'ring-offset-background',
          isActive
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
          className,
        ]
          .filter(Boolean)
          .join(' ')
      }}
    >
      {label}
    </NavLink>
  )
}

export function RouterOutlet() {
  return <Outlet />
}

import { defineCatalog } from '@json-render/core'
import { schema } from '@json-render/react/schema'
import { shadcnComponentDefinitions } from '@json-render/shadcn/catalog'
import { z } from 'zod'

// Catalog: UI schema + component prop definitions (React-free)
export const catalog = defineCatalog(schema, {
  components: {
    Card: shadcnComponentDefinitions.Card,
    Stack: shadcnComponentDefinitions.Stack,
    Grid: shadcnComponentDefinitions.Grid,
    Separator: shadcnComponentDefinitions.Separator,

    Heading: shadcnComponentDefinitions.Heading,
    Text: shadcnComponentDefinitions.Text,
    Badge: shadcnComponentDefinitions.Badge,

    Button: shadcnComponentDefinitions.Button,
    Input: shadcnComponentDefinitions.Input,
    Select: shadcnComponentDefinitions.Select,
    Checkbox: shadcnComponentDefinitions.Checkbox,

    Tabs: shadcnComponentDefinitions.Tabs,
    Dialog: shadcnComponentDefinitions.Dialog,

    Table: shadcnComponentDefinitions.Table,
    Pagination: shadcnComponentDefinitions.Pagination,

    // Router glue (kept minimal; layout is JSON-driven)
    Box: {
      props: z.object({
        className: z.string().optional(),
      }),
      slots: ['default'],
    },
    RouterNavLink: {
      props: z.object({
        to: z.string(),
        label: z.string(),
        end: z.boolean().nullable(),
        variant: z.enum(['nav', 'button']).optional(),
        tone: z.enum(['primary', 'secondary']).optional(),
        className: z.string().optional(),
      }),
      description: 'react-router NavLink wrapper for JSON-driven navigation',
    },
    RouterOutlet: {
      props: z.object({}),
      description: 'react-router Outlet wrapper for JSON-driven layouts',
    },
  },
  actions: {},
})

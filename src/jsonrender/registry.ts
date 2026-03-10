import { defineRegistry } from '@json-render/react'
import { shadcnComponents } from '@json-render/shadcn'

import { catalog } from './catalog'
import { Box } from './components/box'
import { RouterNavLink, RouterOutlet } from './components/router'

export const { registry } = defineRegistry(catalog, {
  components: {
    Card: shadcnComponents.Card,
    Stack: shadcnComponents.Stack,
    Grid: shadcnComponents.Grid,
    Separator: shadcnComponents.Separator,

    Heading: shadcnComponents.Heading,
    Text: shadcnComponents.Text,
    Badge: shadcnComponents.Badge,

    Button: shadcnComponents.Button,
    Input: shadcnComponents.Input,
    Select: shadcnComponents.Select,
    Checkbox: shadcnComponents.Checkbox,

    Tabs: shadcnComponents.Tabs,
    Dialog: shadcnComponents.Dialog,

    Table: shadcnComponents.Table,
    Pagination: shadcnComponents.Pagination,

    Box,
    RouterNavLink,
    RouterOutlet,
  },
})

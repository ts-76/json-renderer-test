import type { FlatElement, Spec } from '@json-render/core'
import { flatToTree } from '@json-render/react'

const elements: FlatElement[] = [
  {
    key: 'root',
    parentKey: null,
    type: 'Box',
    props: {
      className: 'min-h-screen bg-background text-foreground flex',
    },
    children: [],
  },

  // Sidebar (md+)
  {
    key: 'sidebar',
    parentKey: 'root',
    type: 'Box',
    props: {
      className:
        'hidden md:flex w-60 shrink-0 flex-col border-r bg-card/30 backdrop-blur supports-[backdrop-filter]:bg-card/20',
    },
    children: [],
  },
  {
    key: 'sidebarInner',
    parentKey: 'sidebar',
    type: 'Box',
    props: { className: 'sticky top-0 flex h-screen flex-col p-4' },
    children: [],
  },
  {
    key: 'sidebarBrand',
    parentKey: 'sidebarInner',
    type: 'Box',
    props: { className: 'flex items-center gap-3 px-2 py-2' },
    children: [],
  },
  {
    key: 'sidebarBrandMark',
    parentKey: 'sidebarBrand',
    type: 'Box',
    props: { className: 'h-9 w-9 rounded-xl bg-primary/10 ring-1 ring-border' },
    children: [],
  },
  {
    key: 'sidebarBrandText',
    parentKey: 'sidebarBrand',
    type: 'Box',
    props: { className: 'leading-tight' },
    children: [],
  },
  {
    key: 'sidebarBrandTitle',
    parentKey: 'sidebarBrandText',
    type: 'Heading',
    props: { text: 'Merch Console', level: 'h4' },
    children: [],
  },
  {
    key: 'sidebarBrandSubtitle',
    parentKey: 'sidebarBrandText',
    type: 'Text',
    props: { text: '在庫・公開・価格', variant: 'muted' },
    children: [],
  },

  {
    key: 'sidebarNavSpacer',
    parentKey: 'sidebarInner',
    type: 'Box',
    props: { className: 'h-3' },
    children: [],
  },
  {
    key: 'sidebarNav',
    parentKey: 'sidebarInner',
    type: 'Stack',
    props: { direction: 'column', gap: 2 },
    children: [],
  },
  {
    key: 'navHome',
    parentKey: 'sidebarNav',
    type: 'RouterNavLink',
    props: { to: '/home', label: 'ホーム', end: true },
    children: [],
  },
  {
    key: 'navProducts',
    parentKey: 'sidebarNav',
    type: 'RouterNavLink',
    props: { to: '/products', label: '商品' },
    children: [],
  },
  {
    key: 'navAnalytics',
    parentKey: 'sidebarNav',
    type: 'RouterNavLink',
    props: { to: '/analytics', label: '分析' },
    children: [],
  },
  {
    key: 'navSettings',
    parentKey: 'sidebarNav',
    type: 'RouterNavLink',
    props: { to: '/settings', label: '設定' },
    children: [],
  },

  {
    key: 'sidebarFooter',
    parentKey: 'sidebarInner',
    type: 'Box',
    props: { className: 'mt-auto px-2 py-3 text-xs text-muted-foreground' },
    children: [],
  },
  {
    key: 'sidebarFooterText',
    parentKey: 'sidebarFooter',
    type: 'Text',
    props: { text: 'Demo workspace' },
    children: [],
  },

  // Main column
  {
    key: 'mainCol',
    parentKey: 'root',
    type: 'Box',
    props: { className: 'flex min-w-0 flex-1 flex-col' },
    children: [],
  },

  // Top header
  {
    key: 'header',
    parentKey: 'mainCol',
    type: 'Box',
    props: {
      className:
        'sticky top-0 z-10 border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60',
    },
    children: [],
  },
  {
    key: 'headerInner',
    parentKey: 'header',
    type: 'Box',
    props: {
      className:
        'mx-auto flex w-full max-w-screen-2xl items-center justify-between gap-3 px-3 py-2 sm:px-4 sm:py-3',
    },
    children: [],
  },

  // Mobile nav (sm)
  {
    key: 'mobileNav',
    parentKey: 'headerInner',
    type: 'Box',
    props: {
      className: 'flex max-w-full items-center gap-2 overflow-x-auto md:hidden',
    },
    children: [],
  },
  {
    key: 'mNavHome',
    parentKey: 'mobileNav',
    type: 'RouterNavLink',
    props: {
      to: '/home',
      label: 'ホーム',
      end: true,
      variant: 'button',
      tone: 'secondary',
      className: 'shrink-0',
    },
    children: [],
  },
  {
    key: 'mNavProducts',
    parentKey: 'mobileNav',
    type: 'RouterNavLink',
    props: {
      to: '/products',
      label: '商品',
      variant: 'button',
      tone: 'secondary',
      className: 'shrink-0',
    },
    children: [],
  },
  {
    key: 'mNavAnalytics',
    parentKey: 'mobileNav',
    type: 'RouterNavLink',
    props: {
      to: '/analytics',
      label: '分析',
      variant: 'button',
      tone: 'secondary',
      className: 'shrink-0',
    },
    children: [],
  },
  {
    key: 'mNavSettings',
    parentKey: 'mobileNav',
    type: 'RouterNavLink',
    props: {
      to: '/settings',
      label: '設定',
      variant: 'button',
      tone: 'secondary',
      className: 'shrink-0',
    },
    children: [],
  },

  {
    key: 'headerRight',
    parentKey: 'headerInner',
    type: 'Box',
    props: { className: 'flex items-center gap-2' },
    children: [],
  },
  {
    key: 'accountBadge',
    parentKey: 'headerRight',
    type: 'Badge',
    props: { variant: 'secondary', text: 'demo@example.com' },
    children: [],
  },

  // Content
  {
    key: 'main',
    parentKey: 'mainCol',
    type: 'Box',
    props: { className: 'mx-auto w-full max-w-screen-2xl px-3 py-6 sm:px-4 sm:py-8' },
    children: [],
  },
  {
    key: 'outlet',
    parentKey: 'main',
    type: 'RouterOutlet',
    props: {},
    children: [],
  },
]

export const appShellSpec: Spec = flatToTree(elements)

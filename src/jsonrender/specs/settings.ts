import type { FlatElement, Spec } from '@json-render/core'
import { flatToTree } from '@json-render/react'

const elements: FlatElement[] = [
  {
    key: 'root',
    parentKey: null,
    type: 'Stack',
    props: { direction: 'column', gap: 16 },
    children: [],
  },
  {
    key: 'header',
    parentKey: 'root',
    type: 'Card',
    props: { title: '設定', description: 'アカウント・通知・組織・請求（デモ）' },
    children: [],
  },
  {
    key: 'headerText',
    parentKey: 'header',
    type: 'Text',
    props: {
      variant: 'muted',
      text: '状態はローカルのUI stateに保存されます（永続化や権限管理は未実装）。',
    },
    children: [],
  },

  {
    key: 'grid',
    parentKey: 'root',
    type: 'Box',
    props: { className: 'grid gap-3 md:grid-cols-2 lg:grid-cols-4 w-full' },
    children: [],
  },

  // Account
  {
    key: 'account',
    parentKey: 'grid',
    type: 'Card',
    props: { title: 'アカウント', description: '表示名・メールアドレス' },
    children: [],
  },
  {
    key: 'accountStack',
    parentKey: 'account',
    type: 'Stack',
    props: { direction: 'column', gap: 12 },
    children: [],
  },
  {
    key: 'displayName',
    parentKey: 'accountStack',
    type: 'Input',
    props: {
      label: '表示名',
      name: 'displayName',
      placeholder: '例: Demo Admin',
      value: { $bindState: '/settings/account/displayName' },
    },
    children: [],
  },
  {
    key: 'email',
    parentKey: 'accountStack',
    type: 'Input',
    props: {
      label: 'メール',
      name: 'email',
      placeholder: 'demo@example.com',
      value: { $bindState: '/settings/account/email' },
    },
    children: [],
  },

  // Notifications
  {
    key: 'notify',
    parentKey: 'grid',
    type: 'Card',
    props: { title: '通知', description: '在庫アラートの通知設定' },
    children: [],
  },
  {
    key: 'notifyStack',
    parentKey: 'notify',
    type: 'Stack',
    props: { direction: 'column', gap: 12 },
    children: [],
  },
  {
    key: 'notifyEmail',
    parentKey: 'notifyStack',
    type: 'Switch',
    props: {
      label: 'メール通知',
      name: 'notifyEmail',
      checked: { $bindState: '/settings/notifications/email' },
    },
    children: [],
  },
  {
    key: 'notifyLowOnly',
    parentKey: 'notifyStack',
    type: 'Switch',
    props: {
      label: '低在庫のみ通知',
      name: 'notifyLowOnly',
      checked: { $bindState: '/settings/notifications/lowStockOnly' },
    },
    children: [],
  },
  {
    key: 'notifyHint',
    parentKey: 'notifyStack',
    type: 'Text',
    props: { variant: 'muted', text: '※ 実際の送信処理は未実装です。' },
    children: [],
  },

  // Org
  {
    key: 'org',
    parentKey: 'grid',
    type: 'Card',
    props: { title: '組織', description: '店舗名・タイムゾーン' },
    children: [],
  },
  {
    key: 'orgStack',
    parentKey: 'org',
    type: 'Stack',
    props: { direction: 'column', gap: 12 },
    children: [],
  },
  {
    key: 'storeName',
    parentKey: 'orgStack',
    type: 'Input',
    props: {
      label: '店舗名',
      name: 'storeName',
      placeholder: '例: Demo Store',
      value: { $bindState: '/settings/org/storeName' },
    },
    children: [],
  },
  {
    key: 'timezone',
    parentKey: 'orgStack',
    type: 'Select',
    props: {
      label: 'タイムゾーン',
      name: 'timezone',
      options: ['Asia/Tokyo', 'UTC', 'America/Los_Angeles'],
      value: { $bindState: '/settings/org/timezone' },
    },
    children: [],
  },

  // Billing
  {
    key: 'billing',
    parentKey: 'grid',
    type: 'Card',
    props: { title: '請求', description: 'プラン・支払い方法（デモ）' },
    children: [],
  },
  {
    key: 'billingStack',
    parentKey: 'billing',
    type: 'Stack',
    props: { direction: 'column', gap: 12 },
    children: [],
  },
  {
    key: 'plan',
    parentKey: 'billingStack',
    type: 'Select',
    props: {
      label: 'プラン',
      name: 'plan',
      options: ['Free', 'Pro', 'Enterprise'],
      value: { $bindState: '/settings/billing/plan' },
    },
    children: [],
  },
  {
    key: 'billingText',
    parentKey: 'billingStack',
    type: 'Text',
    props: { variant: 'muted', text: 'カード情報の登録や請求書は未実装です。' },
    children: [],
  },

  // About
  {
    key: 'about',
    parentKey: 'root',
    type: 'Card',
    props: { title: 'About', description: 'このデモについて' },
    children: [],
  },
  {
    key: 'aboutText',
    parentKey: 'about',
    type: 'Text',
    props: {
      variant: 'muted',
      text: 'UIはJSON specからレンダリングされています。設定画面は「SaaSの背骨」として薄く実装しています。',
    },
    children: [],
  },
]

export const settingsSpec: Spec = flatToTree(elements)

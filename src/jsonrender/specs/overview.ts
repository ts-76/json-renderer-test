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
    key: 'hero',
    parentKey: 'root',
    type: 'Card',
    props: {
      title: 'JSON Render デモ',
      description: '状態とUIをJSONでつなぐ（ルーティング/フィルタ/ページング）',
    },
    children: [],
  },
  {
    key: 'heroText',
    parentKey: 'hero',
    type: 'Text',
    props: {
      variant: 'lead',
      text: '左のナビから「Dashboard」を開くと、検索/フィルタ/タブ/ページングが同一のstateで連動します。',
    },
    children: [],
  },

  {
    key: 'quickLinks',
    parentKey: 'root',
    type: 'Card',
    props: {
      title: 'クイックリンク',
      description: 'よく使う画面へすぐ移動',
    },
    children: [],
  },
  {
    key: 'linksRow',
    parentKey: 'quickLinks',
    type: 'Stack',
    props: { direction: 'row', gap: 8, justify: 'start', align: 'center' },
    children: [],
  },
  {
    key: 'linkDashboard',
    parentKey: 'linksRow',
    type: 'RouterNavLink',
    props: {
      to: '/dashboard',
      label: 'Dashboard を開く',
      variant: 'button',
      tone: 'secondary',
      className: 'w-full sm:w-auto',
    },
    children: [],
  },

  {
    key: 'stateCard',
    parentKey: 'root',
    type: 'Card',
    props: { title: '現在のフィルタ', description: 'computed functionで要約文字列を生成' },
    children: [],
  },
  {
    key: 'badge',
    parentKey: 'stateCard',
    type: 'Badge',
    props: {
      variant: 'secondary',
      text: {
        $computed: 'activeFilterSummary',
        args: { filters: { $state: '/filters' } },
      },
    },
    children: [],
  },

  {
    key: 'ctaRow',
    parentKey: 'root',
    type: 'Stack',
    props: { direction: 'row', gap: 8, justify: 'end', align: 'center' },
    children: [],
  },
  {
    key: 'reset',
    parentKey: 'ctaRow',
    type: 'Button',
    props: { label: 'フィルタを初期化', variant: 'secondary' },
    on: {
      press: {
        action: 'setState',
        params: {
          statePath: '/filters',
          value: {
            q: '',
            category: 'すべて',
            sort: '更新日(新しい順)',
            onlyLowStock: false,
          },
        },
      },
    },
    children: [],
  },
]

export const overviewSpec: Spec = flatToTree(elements)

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
    props: { title: '分析', description: '公開・在庫の状態をざっくり把握します（デモ）' },
    children: [],
  },
  {
    key: 'headerLead',
    parentKey: 'header',
    type: 'Text',
    props: {
      variant: 'muted',
      text: 'チャートは未実装ですが、率とカテゴリ別の内訳で「どこが詰まっているか」を見られる形にしています。',
    },
    children: [],
  },

  {
    key: 'kpiGrid',
    parentKey: 'root',
    type: 'Box',
    props: { className: 'grid gap-3 grid-cols-2 lg:grid-cols-4 w-full' },
    children: [],
  },

  {
    key: 'kpiPublished',
    parentKey: 'kpiGrid',
    type: 'Card',
    props: { title: '公開率' },
    children: [],
  },
  {
    key: 'kpiPublishedValue',
    parentKey: 'kpiPublished',
    type: 'Heading',
    props: {
      level: 'h2',
      text: {
        $computed: 'analyticsPercent',
        args: { products: { $state: '/data/products' }, kind: 'publishedRate' },
      },
    },
    children: [],
  },
  {
    key: 'kpiPublishedSub',
    parentKey: 'kpiPublished',
    type: 'Text',
    props: { variant: 'muted', text: '公開中 / 総数' },
    children: [],
  },

  {
    key: 'kpiDraft',
    parentKey: 'kpiGrid',
    type: 'Card',
    props: { title: '下書き率' },
    children: [],
  },
  {
    key: 'kpiDraftValue',
    parentKey: 'kpiDraft',
    type: 'Heading',
    props: {
      level: 'h2',
      text: {
        $computed: 'analyticsPercent',
        args: { products: { $state: '/data/products' }, kind: 'draftRate' },
      },
    },
    children: [],
  },
  {
    key: 'kpiDraftSub',
    parentKey: 'kpiDraft',
    type: 'Text',
    props: { variant: 'muted', text: '未公開の割合' },
    children: [],
  },

  {
    key: 'kpiOos',
    parentKey: 'kpiGrid',
    type: 'Card',
    props: { title: '在庫切れ率' },
    children: [],
  },
  {
    key: 'kpiOosValue',
    parentKey: 'kpiOos',
    type: 'Heading',
    props: {
      level: 'h2',
      text: {
        $computed: 'analyticsPercent',
        args: { products: { $state: '/data/products' }, kind: 'oosRate' },
      },
    },
    children: [],
  },
  {
    key: 'kpiOosSub',
    parentKey: 'kpiOos',
    type: 'Text',
    props: { variant: 'muted', text: 'stock=0 の割合' },
    children: [],
  },

  {
    key: 'kpiLow',
    parentKey: 'kpiGrid',
    type: 'Card',
    props: { title: '低在庫率' },
    children: [],
  },
  {
    key: 'kpiLowValue',
    parentKey: 'kpiLow',
    type: 'Heading',
    props: {
      level: 'h2',
      text: {
        $computed: 'analyticsPercent',
        args: { products: { $state: '/data/products' }, kind: 'lowRate' },
      },
    },
    children: [],
  },
  {
    key: 'kpiLowSub',
    parentKey: 'kpiLow',
    type: 'Text',
    props: { variant: 'muted', text: '1–9 の割合' },
    children: [],
  },

  {
    key: 'byCategory',
    parentKey: 'root',
    type: 'Card',
    props: { title: 'カテゴリ別サマリー', description: 'カテゴリごとの公開/在庫の偏りを確認' },
    children: [],
  },
  {
    key: 'byCategoryTable',
    parentKey: 'byCategory',
    type: 'Table',
    props: {
      columns: ['カテゴリ', '合計', '公開', '下書き', '在庫切れ', '低在庫'],
      rows: {
        $computed: 'categorySummaryRows',
        args: { products: { $state: '/data/products' } },
      },
    },
    children: [],
  },
]

export const analyticsSpec: Spec = flatToTree(elements)

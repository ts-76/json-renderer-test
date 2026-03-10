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

  // Hero
  {
    key: 'heroWrap',
    parentKey: 'root',
    type: 'Box',
    props: {
      className:
        'relative overflow-hidden w-full  rounded-xl border bg-card/60 p-5 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-card/40 sm:p-6',
    },
    children: [],
  },
  {
    key: 'heroGlow',
    parentKey: 'heroWrap',
    type: 'Box',
    props: {
      className:
        'pointer-events-none absolute -top-24 right-[-80px] h-64 w-64 rounded-full bg-primary/15 blur-3xl',
    },
    children: [],
  },
  {
    key: 'hero',
    parentKey: 'heroWrap',
    type: 'Card',
    props: {
      title: 'ホーム',
      description: '今日の確認事項と最近の更新',
    },
    children: [],
  },
  {
    key: 'heroRow',
    parentKey: 'hero',
    type: 'Box',
    props: {
      className:
        'flex flex-col gap-4 md:flex-row md:items-center md:justify-between',
    },
    children: [],
  },
  {
    key: 'heroLeadWrap',
    parentKey: 'heroRow',
    type: 'Box',
    props: { className: 'max-w-2xl' },
    children: [],
  },
  {
    key: 'heroLead',
    parentKey: 'heroLeadWrap',
    type: 'Text',
    props: {
      variant: 'lead',
      text: '在庫アラートと下書きを確認して、必要なら補充や公開を進めましょう。',
    },
    children: [],
  },
  {
    key: 'heroNote',
    parentKey: 'heroLeadWrap',
    type: 'Text',
    props: {
      variant: 'muted',
      text: 'まずは「商品」を開いて在庫切れ・低在庫を優先的に確認するのがおすすめです。',
    },
    children: [],
  },
  {
    key: 'heroCtas',
    parentKey: 'heroRow',
    type: 'Box',
    props: {
      className:
        'flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:justify-end',
    },
    children: [],
  },
  {
    key: 'ctaProducts',
    parentKey: 'heroCtas',
    type: 'RouterNavLink',
    props: {
      to: '/products',
      label: '商品を開く',
      variant: 'button',
      tone: 'primary',
      className: 'w-full sm:w-auto',
    },
    children: [],
  },
  {
    key: 'ctaSettings',
    parentKey: 'heroCtas',
    type: 'RouterNavLink',
    props: {
      to: '/settings',
      label: '設定',
      variant: 'button',
      tone: 'secondary',
      className: 'w-full sm:w-auto',
    },
    children: [],
  },

  // KPIs
  {
    key: 'kpiGrid',
    parentKey: 'root',
    type: 'Box',
    props: { className: 'grid gap-3 grid-cols-2 lg:grid-cols-4 w-full' },
    children: [],
  },

  {
    key: 'kpiOosWrap',
    parentKey: 'kpiGrid',
    type: 'Box',
    props: { className: 'rounded-xl border bg-card/50 p-4 hover:bg-card/70' },
    children: [],
  },
  {
    key: 'kpiOos',
    parentKey: 'kpiOosWrap',
    type: 'Card',
    props: { title: '在庫切れ', description: '売り切れ防止' },
    children: [],
  },
  {
    key: 'kpiOosValue',
    parentKey: 'kpiOos',
    type: 'Heading',
    props: {
      level: 'h2',
      text: { $computed: 'kpi', args: { products: { $state: '/data/products' }, kind: 'oos' } },
    },
    children: [],
  },

  {
    key: 'kpiLowWrap',
    parentKey: 'kpiGrid',
    type: 'Box',
    props: { className: 'rounded-xl border bg-card/50 p-4 hover:bg-card/70' },
    children: [],
  },
  {
    key: 'kpiLow',
    parentKey: 'kpiLowWrap',
    type: 'Card',
    props: { title: '低在庫', description: '10未満' },
    children: [],
  },
  {
    key: 'kpiLowValue',
    parentKey: 'kpiLow',
    type: 'Heading',
    props: {
      level: 'h2',
      text: { $computed: 'kpi', args: { products: { $state: '/data/products' }, kind: 'low' } },
    },
    children: [],
  },

  {
    key: 'kpiDraftWrap',
    parentKey: 'kpiGrid',
    type: 'Box',
    props: { className: 'rounded-xl border bg-card/50 p-4 hover:bg-card/70' },
    children: [],
  },
  {
    key: 'kpiDraft',
    parentKey: 'kpiDraftWrap',
    type: 'Card',
    props: { title: '下書き', description: '公開待ち' },
    children: [],
  },
  {
    key: 'kpiDraftValue',
    parentKey: 'kpiDraft',
    type: 'Heading',
    props: {
      level: 'h2',
      text: {
        $computed: 'kpi',
        args: { products: { $state: '/data/products' }, kind: 'unpublished' },
      },
    },
    children: [],
  },

  {
    key: 'kpiTotalWrap',
    parentKey: 'kpiGrid',
    type: 'Box',
    props: { className: 'rounded-xl border bg-card/50 p-4 hover:bg-card/70' },
    children: [],
  },
  {
    key: 'kpiTotal',
    parentKey: 'kpiTotalWrap',
    type: 'Card',
    props: { title: '総商品数', description: '登録済み' },
    children: [],
  },
  {
    key: 'kpiTotalValue',
    parentKey: 'kpiTotal',
    type: 'Heading',
    props: {
      level: 'h2',
      text: { $computed: 'kpi', args: { products: { $state: '/data/products' }, kind: 'total' } },
    },
    children: [],
  },

  // Recent
  {
    key: 'recent',
    parentKey: 'root',
    type: 'Card',
    props: { title: '最近更新された商品', description: '直近の更新（最大5件）' },
    children: [],
  },
  {
    key: 'recentTable',
    parentKey: 'recent',
    type: 'Table',
    props: {
      caption: '最近の更新',
      columns: ['商品', 'SKU', '状態', '最終更新'],
      rows: {
        $computed: 'recentRows',
        args: { products: { $state: '/data/products' } },
      },
    },
    children: [],
  },
]

export const homeSpec: Spec = flatToTree(elements)

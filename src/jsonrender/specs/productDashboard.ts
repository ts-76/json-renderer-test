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

  // Header + KPIs
  {
    key: 'headerCard',
    parentKey: 'root',
    type: 'Card',
    props: {
      title: '商品管理ダッシュボード',
      description: '在庫・価格・公開状態の管理',
    },
    children: [],
  },
  {
    key: 'kpiGrid',
    parentKey: 'headerCard',
    type: 'Box',
    props: { className: 'grid gap-3 grid-cols-2 lg:grid-cols-4' },
    children: [],
  },

  {
    key: 'kpiTotal',
    parentKey: 'kpiGrid',
    type: 'Card',
    props: { title: '総商品数' },
    children: [],
  },
  {
    key: 'kpiTotalValue',
    parentKey: 'kpiTotal',
    type: 'Heading',
    props: {
      level: 'h2',
      text: {
        $computed: 'kpi',
        args: { products: { $state: '/data/products' }, kind: 'total' },
      },
    },
    children: [],
  },
  {
    key: 'kpiTotalSub',
    parentKey: 'kpiTotal',
    type: 'Text',
    props: { variant: 'muted', text: '公開/下書き 合計' },
    children: [],
  },

  {
    key: 'kpiOos',
    parentKey: 'kpiGrid',
    type: 'Card',
    props: { title: '在庫切れ' },
    children: [],
  },
  {
    key: 'kpiOosValue',
    parentKey: 'kpiOos',
    type: 'Heading',
    props: {
      level: 'h2',
      text: {
        $computed: 'kpi',
        args: { products: { $state: '/data/products' }, kind: 'oos' },
      },
    },
    children: [],
  },
  {
    key: 'kpiOosSub',
    parentKey: 'kpiOos',
    type: 'Text',
    props: { variant: 'muted', text: 'すぐ補充' },
    children: [],
  },

  {
    key: 'kpiLow',
    parentKey: 'kpiGrid',
    type: 'Card',
    props: { title: '低在庫' },
    children: [],
  },
  {
    key: 'kpiLowValue',
    parentKey: 'kpiLow',
    type: 'Heading',
    props: {
      level: 'h2',
      text: {
        $computed: 'kpi',
        args: { products: { $state: '/data/products' }, kind: 'low' },
      },
    },
    children: [],
  },
  {
    key: 'kpiLowSub',
    parentKey: 'kpiLow',
    type: 'Text',
    props: { variant: 'muted', text: '10未満' },
    children: [],
  },

  {
    key: 'kpiPub',
    parentKey: 'kpiGrid',
    type: 'Card',
    props: { title: '公開中' },
    children: [],
  },
  {
    key: 'kpiPubValue',
    parentKey: 'kpiPub',
    type: 'Heading',
    props: {
      level: 'h2',
      text: {
        $computed: 'kpi',
        args: { products: { $state: '/data/products' }, kind: 'published' },
      },
    },
    children: [],
  },
  {
    key: 'kpiPubSub',
    parentKey: 'kpiPub',
    type: 'Stack',
    props: { direction: 'row', gap: 8, align: 'center' },
    children: [],
  },
  {
    key: 'kpiPubSubLabel',
    parentKey: 'kpiPubSub',
    type: 'Text',
    props: { variant: 'muted', text: '下書き' },
    children: [],
  },
  {
    key: 'kpiPubSubValue',
    parentKey: 'kpiPubSub',
    type: 'Text',
    props: {
      variant: 'muted',
      text: {
        $computed: 'kpi',
        args: { products: { $state: '/data/products' }, kind: 'unpublished' },
      },
    },
    children: [],
  },

  // Main list
  {
    key: 'listCard',
    parentKey: 'root',
    type: 'Card',
    props: {
      title: '商品一覧',
      description: '検索・フィルタ・追加・編集',
    },
    children: [],
  },
  {
    key: 'listStack',
    parentKey: 'listCard',
    type: 'Stack',
    props: { direction: 'column', gap: 12 },
    watch: {
      '/filters': {
        action: 'setState',
        params: { statePath: '/ui/page', value: 1 },
      },
      '/ui/tab': {
        action: 'setState',
        params: { statePath: '/ui/page', value: 1 },
      },
    },
    children: [],
  },

  {
    key: 'tabs',
    parentKey: 'listStack',
    type: 'Tabs',
    props: {
      defaultValue: 'all',
      value: { $bindState: '/ui/tab' },
      tabs: [
        { value: 'all', label: 'すべて' },
        { value: 'published', label: '公開中' },
        { value: 'draft', label: '下書き' },
        { value: 'out_of_stock', label: '在庫切れ' },
      ],
    },
    children: [],
  },

  {
    key: 'controlsWrap',
    parentKey: 'listStack',
    type: 'Box',
    props: {
      // 2行固定: 上段=入力群 / 下段=トグル+要約+アクション
      className: 'grid gap-3',
    },
    children: [],
  },
  {
    key: 'controlsTop',
    parentKey: 'controlsWrap',
    type: 'Box',
    props: { className: 'grid gap-3 md:grid-cols-3' },
    children: [],
  },
  {
    key: 'qInput',
    parentKey: 'controlsTop',
    type: 'Input',
    props: {
      label: '検索',
      name: 'q',
      placeholder: '商品名 / SKU',
      value: { $bindState: '/filters/q' },
    },
    children: [],
  },
  {
    key: 'categorySelect',
    parentKey: 'controlsTop',
    type: 'Select',
    props: {
      label: 'カテゴリ',
      name: 'category',
      options: ['すべて', 'アパレル', '家電', '食品', '雑貨'],
      value: { $bindState: '/filters/category' },
    },
    children: [],
  },
  {
    key: 'sortSelect',
    parentKey: 'controlsTop',
    type: 'Select',
    props: {
      label: '並び替え',
      name: 'sort',
      options: ['更新日(新しい順)', '在庫(少ない順)', '価格(安い順)'],
      value: { $bindState: '/filters/sort' },
    },
    children: [],
  },
  {
    key: 'controlsBottom',
    parentKey: 'controlsWrap',
    type: 'Box',
    props: {
      className:
        'flex flex-col gap-2 md:flex-row md:items-center md:justify-between',
    },
    children: [],
  },
  {
    key: 'controlsBottomLeft',
    parentKey: 'controlsBottom',
    type: 'Box',
    props: { className: 'shrink-0' },
    children: [],
  },
  {
    key: 'onlyLowStock',
    parentKey: 'controlsBottomLeft',
    type: 'Checkbox',
    props: {
      label: '低在庫のみ',
      name: 'onlyLowStock',
      checked: { $bindState: '/filters/onlyLowStock' },
      validateOn: 'change',
    },
    children: [],
  },
  {
    key: 'controlsBottomCenter',
    parentKey: 'controlsBottom',
    type: 'Box',
    props: { className: 'min-w-0 flex-1 md:px-2' },
    children: [],
  },
  {
    key: 'filtersBadgeWrap',
    parentKey: 'controlsBottomCenter',
    type: 'Box',
    props: { className: 'max-w-full overflow-x-auto' },
    children: [],
  },
  {
    key: 'filtersBadge',
    parentKey: 'filtersBadgeWrap',
    type: 'Badge',
    props: {
      variant: 'outline',
      text: {
        $computed: 'activeFilterSummary',
        args: { filters: { $state: '/filters' } },
      },
    },
    children: [],
  },
  {
    key: 'controlsBottomRight',
    parentKey: 'controlsBottom',
    type: 'Box',
    props: {
      className: 'shrink-0 flex flex-row flex-wrap items-center justify-end gap-2',
    },
    children: [],
  },
  {
    key: 'resetBtn',
    parentKey: 'controlsBottomRight',
    type: 'Button',
    props: { label: 'フィルタ解除', variant: 'secondary' },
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
  {
    key: 'addBtn',
    parentKey: 'controlsBottomRight',
    type: 'Button',
    props: { label: '商品を追加', variant: 'primary' },
    on: {
      press: {
        action: 'setState',
        params: {
          statePath: '/ui/addDialogOpen',
          value: true,
        },
      },
    },
    children: [],
  },

  {
    key: 'sep',
    parentKey: 'listStack',
    type: 'Separator',
    props: { orientation: 'horizontal' },
    children: [],
  },

  {
    key: 'tableWrap',
    parentKey: 'listStack',
    type: 'Box',
    props: {
      className: 'w-full overflow-x-auto [&_table]:w-full',
    },
    children: [],
  },
  {
    key: 'table',
    parentKey: 'tableWrap',
    type: 'Table',
    props: {
      columns: ['商品', 'SKU', 'カテゴリ', '価格', '在庫', 'アラート', '状態'],
      rows: {
        $computed: 'tableRows',
        args: {
          products: { $state: '/data/products' },
          filters: { $state: '/filters' },
          tab: { $state: '/ui/tab' },
          page: { $state: '/ui/page' },
          pageSize: { $state: '/data/pageSize' },
        },
      },
    },
    children: [],
  },

  {
    key: 'pagerRow',
    parentKey: 'listStack',
    type: 'Stack',
    props: { direction: 'row', gap: 8, justify: 'end' },
    children: [],
  },
  {
    key: 'pager',
    parentKey: 'pagerRow',
    type: 'Pagination',
    props: {
      totalPages: {
        $computed: 'totalPages',
        args: {
          products: { $state: '/data/products' },
          filters: { $state: '/filters' },
          tab: { $state: '/ui/tab' },
          pageSize: { $state: '/data/pageSize' },
        },
      },
      page: { $bindState: '/ui/page' },
    },
    children: [],
  },

  // Add dialog
  {
    key: 'addDialog',
    parentKey: 'root',
    type: 'Dialog',
    props: {
      title: '商品を追加',
      description: '最小限の項目を入力して作成します',
      openPath: '/ui/addDialogOpen',
    },
    children: [],
  },
  {
    key: 'addForm',
    parentKey: 'addDialog',
    type: 'Stack',
    props: { direction: 'column', gap: 12 },
    children: [],
  },
  {
    key: 'addName',
    parentKey: 'addForm',
    type: 'Input',
    props: {
      label: '商品名',
      name: 'name',
      placeholder: '例: コットンTシャツ',
      value: { $bindState: '/forms/add/name' },
      checks: [{ type: 'required', message: '商品名は必須です' }],
    },
    children: [],
  },
  {
    key: 'addSku',
    parentKey: 'addForm',
    type: 'Input',
    props: {
      label: 'SKU',
      name: 'sku',
      placeholder: '例: TSH-001',
      value: { $bindState: '/forms/add/sku' },
      checks: [{ type: 'required', message: 'SKUは必須です' }],
    },
    children: [],
  },
  {
    key: 'addCategory',
    parentKey: 'addForm',
    type: 'Select',
    props: {
      label: 'カテゴリ',
      name: 'category',
      options: ['アパレル', '家電', '食品', '雑貨'],
      value: { $bindState: '/forms/add/category' },
    },
    children: [],
  },
  {
    key: 'addNumbers',
    parentKey: 'addForm',
    type: 'Grid',
    props: { columns: 2, gap: 12 },
    children: [],
  },
  {
    key: 'addPrice',
    parentKey: 'addNumbers',
    type: 'Input',
    props: {
      label: '価格',
      name: 'price',
      placeholder: '例: 2480',
      type: 'number',
      value: { $bindState: '/forms/add/price' },
      checks: [{ type: 'required', message: '価格は必須です' }],
    },
    children: [],
  },
  {
    key: 'addStock',
    parentKey: 'addNumbers',
    type: 'Input',
    props: {
      label: '在庫',
      name: 'stock',
      placeholder: '例: 42',
      type: 'number',
      value: { $bindState: '/forms/add/stock' },
      checks: [{ type: 'required', message: '在庫は必須です' }],
    },
    children: [],
  },
  {
    key: 'addActions',
    parentKey: 'addForm',
    type: 'Stack',
    props: { direction: 'row', gap: 8, justify: 'end' },
    children: [],
  },
  {
    key: 'addCancel',
    parentKey: 'addActions',
    type: 'Button',
    props: { label: 'キャンセル', variant: 'secondary' },
    on: {
      press: {
        action: 'setState',
        params: { statePath: '/ui/addDialogOpen', value: false },
      },
    },
    children: [],
  },
  {
    key: 'addSubmit',
    parentKey: 'addActions',
    type: 'Button',
    props: { label: '作成', variant: 'primary' },
    on: {
      press: [
        { action: 'validateForm', params: { statePath: '/forms/addResult' } },
        {
          action: 'pushState',
          params: {
            statePath: '/data/products',
            value: {
              name: { $state: '/forms/add/name' },
              sku: { $state: '/forms/add/sku' },
              category: { $state: '/forms/add/category' },
              price: { $state: '/forms/add/price' },
              stock: { $state: '/forms/add/stock' },
              status: 'draft',
              updatedAt: '2026-03-09',
            },
          },
        },
        { action: 'setState', params: { statePath: '/ui/addDialogOpen', value: false } },
        {
          action: 'setState',
          params: {
            statePath: '/forms/add',
            value: { name: '', sku: '', category: 'アパレル', price: '', stock: '' },
          },
        },
        { action: 'setState', params: { statePath: '/forms/addResult', value: null } },
        { action: 'setState', params: { statePath: '/ui/page', value: 1 } },
      ],
    },
    children: [],
  },
  {
    key: 'addResultText',
    parentKey: 'addForm',
    type: 'Text',
    props: {
      variant: 'caption',
      text: {
        $template: 'バリデーション結果: valid=${/forms/addResult/valid}',
      },
    },
    children: [],
  },
]

export const productDashboardSpec: Spec = flatToTree(elements)

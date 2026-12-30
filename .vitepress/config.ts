import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import MarkdownItPlantuml from 'markdown-it-plantuml'

const sidebar = [
  {
    text: '接入准备',
    items: [
      { text: '对接指南', link: '/docs/guide' },
      { text: '基础信息', link: '/docs/basic-data' }
    ]
  },
  {
    text: '业务接口',
    items: [
      { text: '进仓单对接文档 V2', link: '/docs/inbound-booking-v2' },
      { text: '出库 Loadplan', link: '/docs/load-plan' },
      { text: '日账单对接文档', link: '/docs/day-bill' }
    ]
  },
  {
    text: '报关接口',
    items: [
      { text: '入仓报关单接口文档', link: '/docs/inbound-customs' },
      { text: '出仓报关单接口文档', link: '/docs/outbound-customs' }
    ]
  }
]

const config = defineConfig({
  lang: 'zh-CN',
  base: '/openapi/',
  title: 'Leaderrun OpenAPI',
  titleTemplate: ':title · Leaderrun OpenAPI',
  description: '立航开放平台接口文档中心',
  cleanUrls: true,
  ignoreDeadLinks: true,
  lastUpdated: true,
  head: [
    [
      'link',
      {
        rel: 'icon',
        type: 'image/x-icon',
        href: 'https://logistics.leaderrun.com/static/logo/favicon.ico'
      }
    ],
    ['meta', { name: 'theme-color', content: '#6d28d9' }]
  ],
  themeConfig: {
    logo: '/logo.png',
    siteTitle:
      "<span class='site-title-main'>Leaderrun OpenAPI</span><span class='site-title-sub'>开放平台接口文档</span>",
    nav: [
      { text: '首页', link: '/' },
      { text: '对接指南', link: '/docs/guide' },
      { text: '接口目录', link: '/#api-catalog' },
      { text: '基础信息', link: '/docs/basic-data' }
    ],
    sidebar,
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    outlineTitle: '本页目录',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    skipToContentLabel: '跳到主要内容',
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    footer: {
      message: 'Copyright © 2005 - present 深圳市立航货运股份有限公司',
      copyright:
        '<a href="https://beian.miit.gov.cn/" target="_blank">粤ICP备11067407号-1 粤公网安备 44030802000646号</a>'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'full',
        timeStyle: 'medium'
      }
    },
    search: {
      provider: 'local',
      options: {
        detailedView: true,
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除搜索条件',
            backButtonTitle: '关闭搜索',
            noResultsText: '没有找到相关内容',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '上箭头',
              navigateDownKeyAriaLabel: '下箭头',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc'
            }
          }
        }
      }
    }
  },
  markdown: {
    config(md) {
      md.use(MarkdownItPlantuml)
      // 为表格增加滚动容器，避免字段说明较宽时撑破页面布局
      md.renderer.rules.table_open = () => '<div class="table-wrap"><table>\n'
      md.renderer.rules.table_close = () => '</table></div>\n'
    },
    math: true,
    image: {
      lazyLoading: true
    }
  },
  vite: {}
})

export default withMermaid({
  ...config,
  mermaid: {}
})

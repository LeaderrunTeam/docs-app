import type { Theme } from 'vitepress'
// 使用不带默认字体的主题入口，避免继续加载 VitePress 内置字体
import DefaultTheme from 'vitepress/theme-without-fonts'
import Layout from './Layout.vue'
import Tooltip from './components/Tooltip.vue'
import Download from './components/Download.vue'
import './style.css'
import './custom.css'

export default {
  ...DefaultTheme,
  Layout,
  enhanceApp(ctx) {
    DefaultTheme.enhanceApp(ctx)

    ctx.app.component('Tip', Tooltip)
    ctx.app.component('Download', Download)
  }
} satisfies Theme

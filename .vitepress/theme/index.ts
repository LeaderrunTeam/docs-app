import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import Tooltip from './components/Tooltip.vue'
import Download from './components/Download.vue'
import './style.css'

export default {
  ...DefaultTheme,
  Layout,
  enhanceApp(ctx) {
    DefaultTheme.enhanceApp(ctx)

    ctx.app.component('Tip', Tooltip)
    ctx.app.component('Download', Download)
  }
} satisfies Theme
